export type SimComponentType =
  | 'battery'
  | 'resistor'
  | 'capacitor'
  | 'diode'
  | 'led'
  | 'switch'
  | 'npn'
  | 'mosfet'
  | 'relay'
  | 'ground';

export interface SimComponent {
  id: string;
  type: SimComponentType;
  label: string;
  x: number;
  y: number;
  /** Primary value: V for battery, Ohms for resistor, uF for capacitor, Vf for diode/led */
  value: number;
  /** Switch closed state or gate/base control state */
  closed?: boolean;
  /** Pin terminal names: ['A', 'B'] or ['C', 'B', 'E'] / ['D', 'G', 'S'] */
  pins: string[];
}

export interface SimWire {
  id: string;
  fromComp: string;
  fromPin: string;
  toComp: string;
  toPin: string;
}

export interface ComponentResult {
  id: string;
  voltageDrop: number;
  currentMa: number;
  powerMw: number;
  status: 'normal' | 'open' | 'active' | 'warning' | 'burned';
  statusTextBn: string;
}

export interface SimulationResult {
  nodeVoltages: Record<string, number>;
  pinToNet: Record<string, number>;
  componentResults: Record<string, ComponentResult>;
  shortCircuit: boolean;
  openCircuit: boolean;
  totalSourceCurrentMa: number;
  diagnosticsBn: string[];
}

/**
 * Union-Find structure to merge electrically connected pins into circuit nets.
 */
class DisjointSet {
  private parent = new Map<string, string>();

  find(x: string): string {
    if (!this.parent.has(x)) this.parent.set(x, x);
    let curr = x;
    while (this.parent.get(curr) !== curr) {
      curr = this.parent.get(curr)!;
    }
    let node = x;
    while (node !== curr) {
      const next = this.parent.get(node)!;
      this.parent.set(node, curr);
      node = next;
    }
    return curr;
  }

  union(a: string, b: string) {
    const ra = this.find(a);
    const rb = this.find(b);
    if (ra !== rb) this.parent.set(ra, rb);
  }
}

function solveLinearSystem(A: number[][], b: number[]): number[] | null {
  const n = b.length;
  if (n === 0) return [];
  const M = A.map((row, i) => [...row, b[i]]);

  for (let col = 0; col < n; col++) {
    let pivotRow = col;
    let maxVal = Math.abs(M[col][col]);
    for (let r = col + 1; r < n; r++) {
      if (Math.abs(M[r][col]) > maxVal) {
        maxVal = Math.abs(M[r][col]);
        pivotRow = r;
      }
    }
    if (maxVal < 1e-12) return null;
    if (pivotRow !== col) {
      const tmp = M[col];
      M[col] = M[pivotRow];
      M[pivotRow] = tmp;
    }
    const pivot = M[col][col];
    for (let j = col; j <= n; j++) M[col][j] /= pivot;
    for (let r = 0; r < n; r++) {
      if (r !== col) {
        const factor = M[r][col];
        for (let j = col; j <= n; j++) M[r][j] -= factor * M[col][j];
      }
    }
  }
  return M.map((row) => row[n]);
}

/**
 * Modified Nodal Analysis (MNA) Iterative DC Solver for Basic Electronics Circuits.
 */
export function solveCircuit(
  components: SimComponent[],
  wires: SimWire[]
): SimulationResult {
  const dsu = new DisjointSet();
  const pinKey = (cId: string, pin: string) => `${cId}:${pin}`;

  for (const c of components) {
    for (const p of c.pins) {
      dsu.find(pinKey(c.id, p));
    }
  }

  for (const w of wires) {
    dsu.union(pinKey(w.fromComp, w.fromPin), pinKey(w.toComp, w.toPin));
  }

  // Identify reference ground net (0V)
  let groundRoot: string | null = null;
  const gndComp = components.find((c) => c.type === 'ground');
  if (gndComp) {
    groundRoot = dsu.find(pinKey(gndComp.id, gndComp.pins[0]));
  } else {
    const firstBattery = components.find((c) => c.type === 'battery');
    if (firstBattery) {
      groundRoot = dsu.find(pinKey(firstBattery.id, firstBattery.pins[1]));
    }
  }

  const rootToNet = new Map<string, number>();
  if (groundRoot) rootToNet.set(groundRoot, 0);

  let nextNet = 1;
  const pinToNet: Record<string, number> = {};
  for (const c of components) {
    for (const p of c.pins) {
      const k = pinKey(c.id, p);
      const r = dsu.find(k);
      if (!rootToNet.has(r)) {
        rootToNet.set(r, nextNet++);
      }
      pinToNet[k] = rootToNet.get(r)!;
    }
  }

  const numNodes = nextNet - 1; // excluding ground node 0
  const batteries = components.filter((c) => c.type === 'battery');

  // Iterative state for nonlinear devices (Diodes, LEDs, BJT, MOSFET, Relay)
  const conducting = new Map<string, boolean>();
  for (const c of components) {
    if (c.type === 'diode' || c.type === 'led') conducting.set(c.id, true);
    if (c.type === 'npn' || c.type === 'mosfet' || c.type === 'relay') conducting.set(c.id, false);
  }

  let nodeV: number[] = new Array(nextNet).fill(0);
  let batteryCurrents: number[] = new Array(batteries.length).fill(0);
  let shortCircuit = false;

  const MAX_ITER = 12;
  for (let iter = 0; iter < MAX_ITER; iter++) {
    const N = numNodes + batteries.length;
    const G: number[][] = Array.from({ length: N }, () => new Array(N).fill(0));
    const rhs: number[] = new Array(N).fill(0);

    // Tiny gmin to prevent singular matrices on floating nodes
    for (let i = 0; i < numNodes; i++) {
      G[i][i] += 1e-9;
    }

    const stampResistor = (n1: number, n2: number, rOhms: number) => {
      const g = 1 / Math.max(rOhms, 1e-4);
      if (n1 > 0) G[n1 - 1][n1 - 1] += g;
      if (n2 > 0) G[n2 - 1][n2 - 1] += g;
      if (n1 > 0 && n2 > 0) {
        G[n1 - 1][n2 - 1] -= g;
        G[n2 - 1][n1 - 1] -= g;
      }
    };

    const stampCurrentSource = (nFrom: number, nTo: number, amps: number) => {
      if (nFrom > 0) rhs[nFrom - 1] -= amps;
      if (nTo > 0) rhs[nTo - 1] += amps;
    };

    // Stamp components
    for (const c of components) {
      if (c.type === 'resistor') {
        const n1 = pinToNet[pinKey(c.id, c.pins[0])];
        const n2 = pinToNet[pinKey(c.id, c.pins[1])];
        stampResistor(n1, n2, Math.max(0.1, c.value));
      } else if (c.type === 'capacitor') {
        // In DC steady state, capacitor acts as high leakage resistance (~10MΩ)
        const n1 = pinToNet[pinKey(c.id, c.pins[0])];
        const n2 = pinToNet[pinKey(c.id, c.pins[1])];
        stampResistor(n1, n2, 1e7);
      } else if (c.type === 'switch') {
        const n1 = pinToNet[pinKey(c.id, c.pins[0])];
        const n2 = pinToNet[pinKey(c.id, c.pins[1])];
        stampResistor(n1, n2, c.closed ? 0.05 : 1e8);
      } else if (c.type === 'diode' || c.type === 'led') {
        const nA = pinToNet[pinKey(c.id, c.pins[0])];
        const nK = pinToNet[pinKey(c.id, c.pins[1])];
        const vf = c.value || (c.type === 'led' ? 2.0 : 0.7);
        if (conducting.get(c.id)) {
          const rOn = c.type === 'led' ? 12 : 2;
          stampResistor(nA, nK, rOn);
          // Norton equivalent of Vf voltage drop opposing forward flow
          stampCurrentSource(nK, nA, vf / rOn);
        } else {
          stampResistor(nA, nK, 1e7);
        }
      } else if (c.type === 'npn') {
        // Pins: ['C', 'B', 'E']
        const nC = pinToNet[pinKey(c.id, 'C')];
        const nB = pinToNet[pinKey(c.id, 'B')];
        const nE = pinToNet[pinKey(c.id, 'E')];
        const vBE = (nodeV[nB] || 0) - (nodeV[nE] || 0);
        if (vBE > 0.62 || conducting.get(c.id)) {
          // Base-emitter diode drop
          stampResistor(nB, nE, 100);
          stampCurrentSource(nE, nB, 0.7 / 100);
          // Collector-emitter saturated switch path
          stampResistor(nC, nE, conducting.get(c.id) ? 15 : 1e6);
        } else {
          stampResistor(nB, nE, 1e6);
          stampResistor(nC, nE, 1e7);
        }
      } else if (c.type === 'mosfet') {
        // Pins: ['D', 'G', 'S']
        const nD = pinToNet[pinKey(c.id, 'D')];
        const nG = pinToNet[pinKey(c.id, 'G')];
        const nS = pinToNet[pinKey(c.id, 'S')];
        stampResistor(nG, nS, 1e8); // High gate impedance
        stampResistor(nD, nS, conducting.get(c.id) ? 0.1 : 1e7);
      } else if (c.type === 'relay') {
        // Simplified 2-terminal coil resistance (e.g., 120Ω)
        const n1 = pinToNet[pinKey(c.id, c.pins[0])];
        const n2 = pinToNet[pinKey(c.id, c.pins[1])];
        stampResistor(n1, n2, Math.max(40, c.value || 120));
      }
    }

    // Stamp independent voltage sources (batteries with small 0.1Ω internal resistance for realism)
    batteries.forEach((bat, idx) => {
      const nPos = pinToNet[pinKey(bat.id, bat.pins[0])];
      const nNeg = pinToNet[pinKey(bat.id, bat.pins[1])];
      const row = numNodes + idx;
      if (nPos > 0) {
        G[nPos - 1][row] += 1;
        G[row][nPos - 1] += 1;
      }
      if (nNeg > 0) {
        G[nNeg - 1][row] -= 1;
        G[row][nNeg - 1] -= 1;
      }
      // Internal resistance 0.05Ω avoids singular matrix on direct shorts
      G[row][row] -= 0.05;
      rhs[row] = bat.value;
    });

    const sol = solveLinearSystem(G, rhs);
    if (!sol) {
      shortCircuit = true;
      break;
    }

    const nextV = new Array(nextNet).fill(0);
    for (let i = 0; i < numNodes; i++) nextV[i + 1] = sol[i];
    const nextBatI = batteries.map((_, idx) => -sol[numNodes + idx]);

    nodeV = nextV;
    batteryCurrents = nextBatI;

    // Update nonlinear device states
    let changed = false;
    for (const c of components) {
      if (c.type === 'diode' || c.type === 'led') {
        const nA = pinToNet[pinKey(c.id, c.pins[0])];
        const nK = pinToNet[pinKey(c.id, c.pins[1])];
        const vf = c.value || (c.type === 'led' ? 2.0 : 0.7);
        const vDrop = nodeV[nA] - nodeV[nK];
        const shouldConduct = vDrop >= vf - 0.05;
        if (shouldConduct !== conducting.get(c.id)) {
          conducting.set(c.id, shouldConduct);
          changed = true;
        }
      } else if (c.type === 'npn') {
        const nB = pinToNet[pinKey(c.id, 'B')];
        const nE = pinToNet[pinKey(c.id, 'E')];
        const shouldOn = nodeV[nB] - nodeV[nE] >= 0.65;
        if (shouldOn !== conducting.get(c.id)) {
          conducting.set(c.id, shouldOn);
          changed = true;
        }
      } else if (c.type === 'mosfet') {
        const nG = pinToNet[pinKey(c.id, 'G')];
        const nS = pinToNet[pinKey(c.id, 'S')];
        const shouldOn = nodeV[nG] - nodeV[nS] >= (c.value || 2.5);
        if (shouldOn !== conducting.get(c.id)) {
          conducting.set(c.id, shouldOn);
          changed = true;
        }
      }
    }
    if (!changed) break;
  }

  const totalSourceCurrentA = batteryCurrents.reduce((acc, i) => acc + Math.abs(i), 0);
  if (totalSourceCurrentA > 10) {
    shortCircuit = true;
  }

  const nodeVoltages: Record<string, number> = {};
  for (let i = 0; i < nodeV.length; i++) {
    nodeVoltages[`N${i}`] = Number(nodeV[i].toFixed(3));
  }

  const componentResults: Record<string, ComponentResult> = {};
  const diagnosticsBn: string[] = [];

  for (const c of components) {
    if (c.type === 'ground') {
      componentResults[c.id] = {
        id: c.id,
        voltageDrop: 0,
        currentMa: 0,
        powerMw: 0,
        status: 'normal',
        statusTextBn: '0.00V Reference',
      };
      continue;
    }

    if (c.type === 'battery') {
      const idx = batteries.findIndex((b) => b.id === c.id);
      const iMa = (batteryCurrents[idx] || 0) * 1000;
      const vDrop = nodeV[pinToNet[pinKey(c.id, c.pins[0])]] - nodeV[pinToNet[pinKey(c.id, c.pins[1])]];
      componentResults[c.id] = {
        id: c.id,
        voltageDrop: Number(vDrop.toFixed(2)),
        currentMa: Number(iMa.toFixed(2)),
        powerMw: Number(Math.abs(vDrop * iMa).toFixed(1)),
        status: Math.abs(iMa) > 10000 ? 'burned' : 'normal',
        statusTextBn: Math.abs(iMa) > 10000 ? 'শর্ট সার্কিট!' : `${vDrop.toFixed(2)}V / ${Math.abs(iMa).toFixed(1)}mA`,
      };
      continue;
    }

    if (c.type === 'npn') {
      const nC = pinToNet[pinKey(c.id, 'C')];
      const nB = pinToNet[pinKey(c.id, 'B')];
      const nE = pinToNet[pinKey(c.id, 'E')];
      const vCE = nodeV[nC] - nodeV[nE];
      const vBE = nodeV[nB] - nodeV[nE];
      const isOn = Boolean(conducting.get(c.id));
      const iC = isOn ? (vCE / 15) * 1000 : 0;
      componentResults[c.id] = {
        id: c.id,
        voltageDrop: Number(vCE.toFixed(2)),
        currentMa: Number(Math.abs(iC).toFixed(2)),
        powerMw: Number(Math.abs(vCE * iC).toFixed(1)),
        status: isOn ? 'active' : 'open',
        statusTextBn: isOn ? `SATURATION (ON, Vbe=${vBE.toFixed(2)}V)` : `CUTOFF (OFF, Vbe=${vBE.toFixed(2)}V)`,
      };
      continue;
    }

    if (c.type === 'mosfet') {
      const nD = pinToNet[pinKey(c.id, 'D')];
      const nG = pinToNet[pinKey(c.id, 'G')];
      const nS = pinToNet[pinKey(c.id, 'S')];
      const vDS = nodeV[nD] - nodeV[nS];
      const vGS = nodeV[nG] - nodeV[nS];
      const isOn = Boolean(conducting.get(c.id));
      const iD = isOn ? (vDS / 0.1) * 1000 : 0;
      componentResults[c.id] = {
        id: c.id,
        voltageDrop: Number(vDS.toFixed(2)),
        currentMa: Number(Math.abs(iD).toFixed(2)),
        powerMw: Number(Math.abs(vDS * iD).toFixed(1)),
        status: isOn ? 'active' : 'open',
        statusTextBn: isOn ? `ON (Vgs=${vGS.toFixed(2)}V)` : `OFF (Vgs=${vGS.toFixed(2)}V)`,
      };
      continue;
    }

    const n1 = pinToNet[pinKey(c.id, c.pins[0])];
    const n2 = pinToNet[pinKey(c.id, c.pins[1])];
    const vDrop = nodeV[n1] - nodeV[n2];
    let iMa = 0;
    let status: ComponentResult['status'] = 'normal';
    let statusTextBn = 'Normal';

    if (c.type === 'resistor') {
      iMa = (vDrop / Math.max(0.1, c.value)) * 1000;
      const pMw = Math.abs(vDrop * iMa);
      if (pMw > 250) {
        status = 'warning';
        statusTextBn = `অতিরিক্ত তাপ (${pMw.toFixed(0)}mW > 250mW 1/4W)`;
        diagnosticsBn.push(`${c.label} রেজিস্টরে ${pMw.toFixed(0)}mW তাপ উৎপন্ন হচ্ছে — অন্তত 1/2W বা 1W রেজিস্টর নিন।`);
      } else {
        statusTextBn = `${Math.abs(vDrop).toFixed(2)}V · ${Math.abs(iMa).toFixed(2)}mA`;
      }
    } else if (c.type === 'switch') {
      iMa = c.closed ? (vDrop / 0.05) * 1000 : 0;
      status = c.closed ? 'active' : 'open';
      statusTextBn = c.closed ? 'CLOSED (ON)' : 'OPEN (OFF)';
    } else if (c.type === 'capacitor') {
      statusTextBn = `Charged to ${Math.abs(vDrop).toFixed(2)}V (DC Steady)`;
    } else if (c.type === 'relay') {
      iMa = (vDrop / Math.max(40, c.value || 120)) * 1000;
      const energized = Math.abs(vDrop) >= 4.0;
      status = energized ? 'active' : 'open';
      statusTextBn = energized ? `ENERGIZED (${Math.abs(iMa).toFixed(1)}mA)` : 'DE-ENERGIZED';
    } else if (c.type === 'diode') {
      const on = Boolean(conducting.get(c.id));
      const vf = c.value || 0.7;
      iMa = on ? Math.max(0, (vDrop - vf) / 2) * 1000 : 0;
      status = on ? 'active' : 'open';
      statusTextBn = on ? `Forward Bias (${iMa.toFixed(1)}mA)` : 'Reverse Bias (Blocked)';
    } else if (c.type === 'led') {
      const on = Boolean(conducting.get(c.id));
      const vf = c.value || 2.0;
      iMa = on ? Math.max(0, (vDrop - vf) / 12) * 1000 : 0;
      if (iMa > 30) {
        status = 'burned';
        statusTextBn = `LED পুড়ে গেছে! (${iMa.toFixed(0)}mA > 25mA লিমিট)`;
        diagnosticsBn.push(`${c.label}-এ অতিরিক্ত কারেন্ট (${iMa.toFixed(0)}mA)! সিরিজে 220Ω–470Ω রেজিস্টর যুক্ত করুন।`);
      } else if (iMa >= 1) {
        status = 'active';
        statusTextBn = `GLOWING (${iMa.toFixed(1)}mA)`;
      } else {
        status = 'open';
        statusTextBn = 'OFF (পর্যাপ্ত ভোল্টেজ নেই বা উল্টো সংযোগ)';
      }
    }

    componentResults[c.id] = {
      id: c.id,
      voltageDrop: Number(vDrop.toFixed(2)),
      currentMa: Number(iMa.toFixed(2)),
      powerMw: Number(Math.abs(vDrop * iMa).toFixed(1)),
      status,
      statusTextBn,
    };
  }

  const openCircuit = batteries.length > 0 && totalSourceCurrentA < 1e-4 && !shortCircuit;

  if (shortCircuit) {
    diagnosticsBn.unshift('সতর্কতা (SHORT CIRCUIT DETECTED): সাপ্লাই থেকে বিপজ্জনক অতিরিক্ত কারেন্ট (>10A) প্রবাহিত হচ্ছে! লোড রেজিস্ট্যান্স চেক করুন।');
  } else if (openCircuit) {
    diagnosticsBn.unshift('OPEN CIRCUIT: সার্কিটে কারেন্ট প্রবাহিত হচ্ছে না। সুইচ বন্ধ আছে বা কোনো তার/গ্রাউন্ড অসংযুক্ত রয়েছে।');
  } else if (diagnosticsBn.length === 0) {
    diagnosticsBn.push('সার্কিট স্বাভাবিকভাবে ও নিরাপদ সীমার মধ্যে কাজ করছে।');
  }

  return {
    nodeVoltages,
    pinToNet,
    componentResults,
    shortCircuit,
    openCircuit,
    totalSourceCurrentMa: Number((totalSourceCurrentA * 1000).toFixed(2)),
    diagnosticsBn,
  };
}
