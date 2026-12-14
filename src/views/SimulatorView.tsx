import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Gauge,
  Plus,
  RotateCcw,
  Trash2,
  Zap,
} from 'lucide-react';
import {
  solveCircuit,
  type SimComponent,
  type SimComponentType,
  type SimWire,
} from '../lib/circuitSolver';
import { useAcademy } from '../context/AcademyContext';

interface LabPreset {
  id: string;
  name: string;
  nameBn: string;
  waveType: 'dc' | 'sine' | 'rectified' | 'rc' | 'pwm';
  components: SimComponent[];
  wires: SimWire[];
}

const LAB_PRESETS: LabPreset[] = [
  {
    id: 'led-resistor',
    name: 'LED + Current Limiting Resistor',
    nameBn: 'LED ও কারেন্ট লিমিটিং রেজিস্টর সার্কিট',
    waveType: 'dc',
    components: [
      { id: 'V1', type: 'battery', label: 'V1 (9V)', x: 85, y: 180, value: 9, pins: ['+', '-'] },
      { id: 'SW1', type: 'switch', label: 'SW1', x: 200, y: 95, value: 0, closed: true, pins: ['A', 'B'] },
      { id: 'R1', type: 'resistor', label: 'R1 (330Ω)', x: 350, y: 95, value: 330, pins: ['A', 'B'] },
      { id: 'D1', type: 'led', label: 'LED1 (Red)', x: 470, y: 180, value: 2.0, pins: ['A', 'K'] },
      { id: 'GND', type: 'ground', label: 'GND', x: 260, y: 295, value: 0, pins: ['G'] },
    ],
    wires: [
      { id: 'w1', fromComp: 'V1', fromPin: '+', toComp: 'SW1', toPin: 'A' },
      { id: 'w2', fromComp: 'SW1', fromPin: 'B', toComp: 'R1', toPin: 'A' },
      { id: 'w3', fromComp: 'R1', fromPin: 'B', toComp: 'D1', toPin: 'A' },
      { id: 'w4', fromComp: 'D1', fromPin: 'K', toComp: 'V1', toPin: '-' },
      { id: 'w5', fromComp: 'V1', fromPin: '-', toComp: 'GND', toPin: 'G' },
    ],
  },
  {
    id: 'voltage-divider',
    name: 'Resistive Voltage Divider',
    nameBn: 'ভোল্টেজ ডিভাইডার ল্যাব (12V → 4V)',
    waveType: 'dc',
    components: [
      { id: 'V1', type: 'battery', label: 'V1 (12V)', x: 95, y: 185, value: 12, pins: ['+', '-'] },
      { id: 'R1', type: 'resistor', label: 'R1 (2kΩ)', x: 300, y: 115, value: 2000, pins: ['A', 'B'] },
      { id: 'R2', type: 'resistor', label: 'R2 (1kΩ)', x: 300, y: 240, value: 1000, pins: ['A', 'B'] },
      { id: 'GND', type: 'ground', label: 'GND', x: 195, y: 315, value: 0, pins: ['G'] },
    ],
    wires: [
      { id: 'w1', fromComp: 'V1', fromPin: '+', toComp: 'R1', toPin: 'A' },
      { id: 'w2', fromComp: 'R1', fromPin: 'B', toComp: 'R2', toPin: 'A' },
      { id: 'w3', fromComp: 'R2', fromPin: 'B', toComp: 'V1', toPin: '-' },
      { id: 'w4', fromComp: 'V1', fromPin: '-', toComp: 'GND', toPin: 'G' },
    ],
  },
  {
    id: 'rc-charging',
    name: 'RC Charging & Waveform Lab',
    nameBn: 'RC ক্যাপাসিটর চার্জিং ও অসিলোস্কোপ ল্যাব',
    waveType: 'rc',
    components: [
      { id: 'V1', type: 'battery', label: 'V1 (10V)', x: 95, y: 180, value: 10, pins: ['+', '-'] },
      { id: 'R1', type: 'resistor', label: 'R1 (10kΩ)', x: 260, y: 105, value: 10000, pins: ['A', 'B'] },
      { id: 'C1', type: 'capacitor', label: 'C1 (100µF)', x: 430, y: 185, value: 100, pins: ['+', '-'] },
      { id: 'GND', type: 'ground', label: 'GND', x: 260, y: 300, value: 0, pins: ['G'] },
    ],
    wires: [
      { id: 'w1', fromComp: 'V1', fromPin: '+', toComp: 'R1', toPin: 'A' },
      { id: 'w2', fromComp: 'R1', fromPin: 'B', toComp: 'C1', toPin: '+' },
      { id: 'w3', fromComp: 'C1', fromPin: '-', toComp: 'V1', toPin: '-' },
      { id: 'w4', fromComp: 'V1', fromPin: '-', toComp: 'GND', toPin: 'G' },
    ],
  },
  {
    id: 'npn-switch',
    name: 'NPN Transistor Switch + Relay',
    nameBn: 'NPN ট্রানজিস্টর ও রিলে সুইচ সিমুলেশন',
    waveType: 'pwm',
    components: [
      { id: 'V1', type: 'battery', label: 'Vcc (12V)', x: 80, y: 185, value: 12, pins: ['+', '-'] },
      { id: 'SW1', type: 'switch', label: 'Control SW', x: 185, y: 205, value: 0, closed: true, pins: ['A', 'B'] },
      { id: 'RB', type: 'resistor', label: 'Rb (1kΩ)', x: 295, y: 205, value: 1000, pins: ['A', 'B'] },
      { id: 'K1', type: 'relay', label: 'Relay (120Ω)', x: 430, y: 95, value: 120, pins: ['A', 'B'] },
      { id: 'Q1', type: 'npn', label: 'Q1 (BC547)', x: 430, y: 215, value: 0.7, pins: ['C', 'B', 'E'] },
      { id: 'GND', type: 'ground', label: 'GND', x: 255, y: 315, value: 0, pins: ['G'] },
    ],
    wires: [
      { id: 'w1', fromComp: 'V1', fromPin: '+', toComp: 'K1', toPin: 'A' },
      { id: 'w2', fromComp: 'K1', fromPin: 'B', toComp: 'Q1', toPin: 'C' },
      { id: 'w3', fromComp: 'V1', fromPin: '+', toComp: 'SW1', toPin: 'A' },
      { id: 'w4', fromComp: 'SW1', fromPin: 'B', toComp: 'RB', toPin: 'A' },
      { id: 'w5', fromComp: 'RB', fromPin: 'B', toComp: 'Q1', toPin: 'B' },
      { id: 'w6', fromComp: 'Q1', fromPin: 'E', toComp: 'V1', toPin: '-' },
      { id: 'w7', fromComp: 'V1', fromPin: '-', toComp: 'GND', toPin: 'G' },
    ],
  },
  {
    id: 'mosfet-driver',
    name: 'N-Channel MOSFET Load Driver',
    nameBn: 'N-MOSFET পাওয়ার সুইচিং ল্যাব',
    waveType: 'pwm',
    components: [
      { id: 'V1', type: 'battery', label: 'Vdd (12V)', x: 80, y: 180, value: 12, pins: ['+', '-'] },
      { id: 'SW1', type: 'switch', label: 'Gate SW', x: 210, y: 205, value: 0, closed: true, pins: ['A', 'B'] },
      { id: 'RL', type: 'resistor', label: 'R_load (100Ω)', x: 420, y: 95, value: 100, pins: ['A', 'B'] },
      { id: 'M1', type: 'mosfet', label: 'IRLZ44N', x: 420, y: 215, value: 2.5, pins: ['D', 'G', 'S'] },
      { id: 'GND', type: 'ground', label: 'GND', x: 240, y: 315, value: 0, pins: ['G'] },
    ],
    wires: [
      { id: 'w1', fromComp: 'V1', fromPin: '+', toComp: 'RL', toPin: 'A' },
      { id: 'w2', fromComp: 'RL', fromPin: 'B', toComp: 'M1', toPin: 'D' },
      { id: 'w3', fromComp: 'V1', fromPin: '+', toComp: 'SW1', toPin: 'A' },
      { id: 'w4', fromComp: 'SW1', fromPin: 'B', toComp: 'M1', toPin: 'G' },
      { id: 'w5', fromComp: 'M1', fromPin: 'S', toComp: 'V1', toPin: '-' },
      { id: 'w6', fromComp: 'V1', fromPin: '-', toComp: 'GND', toPin: 'G' },
    ],
  },
  {
    id: 'short-demo',
    name: 'Short Circuit & LED Overcurrent Demo',
    nameBn: 'ওভারকারেন্ট ও শর্ট সার্কিট সতর্কতা ডেমো',
    waveType: 'sine',
    components: [
      { id: 'V1', type: 'battery', label: 'V1 (12V)', x: 105, y: 180, value: 12, pins: ['+', '-'] },
      { id: 'R1', type: 'resistor', label: 'R1 (10Ω Low!)', x: 295, y: 100, value: 10, pins: ['A', 'B'] },
      { id: 'D1', type: 'led', label: 'LED1 (No Limit!)', x: 455, y: 180, value: 2.0, pins: ['A', 'K'] },
      { id: 'GND', type: 'ground', label: 'GND', x: 280, y: 300, value: 0, pins: ['G'] },
    ],
    wires: [
      { id: 'w1', fromComp: 'V1', fromPin: '+', toComp: 'R1', toPin: 'A' },
      { id: 'w2', fromComp: 'R1', fromPin: 'B', toComp: 'D1', toPin: 'A' },
      { id: 'w3', fromComp: 'D1', fromPin: 'K', toComp: 'V1', toPin: '-' },
      { id: 'w4', fromComp: 'V1', fromPin: '-', toComp: 'GND', toPin: 'G' },
    ],
  },
];

function getPinPosition(c: SimComponent, pin: string): { x: number; y: number } {
  if (c.pins.length === 1) return { x: c.x, y: c.y - 18 };
  if (c.pins.length === 3) {
    if (pin === 'B' || pin === 'G') return { x: c.x - 42, y: c.y };
    if (pin === 'C' || pin === 'D') return { x: c.x, y: c.y - 34 };
    return { x: c.x, y: c.y + 34 };
  }
  if (c.type === 'battery' || c.type === 'capacitor' || c.type === 'led' || c.type === 'diode') {
    return pin === c.pins[0] ? { x: c.x, y: c.y - 34 } : { x: c.x, y: c.y + 34 };
  }
  return pin === c.pins[0] ? { x: c.x - 44, y: c.y } : { x: c.x + 44, y: c.y };
}

export function SimulatorView() {
  const { language } = useAcademy();
  const isEn = language === 'en';
  const [presetId, setPresetId] = useState<string>('led-resistor');
  const [components, setComponents] = useState<SimComponent[]>(() => LAB_PRESETS[0].components);
  const [wires, setWires] = useState<SimWire[]>(() => LAB_PRESETS[0].wires);
  const [selectedCompId, setSelectedCompId] = useState<string>('R1');
  const [pendingWire, setPendingWire] = useState<{ compId: string; pin: string } | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  // Multimeter probe net selection
  const [redProbeNet, setRedProbeNet] = useState<string>('N1');
  const [blackProbeNet, setBlackProbeNet] = useState<string>('N0');

  // Virtual Oscilloscope controls
  const [scopeMode, setScopeMode] = useState<'dc' | 'sine' | 'rectified' | 'rc' | 'pwm'>('dc');
  const [scopeFreqHz, setScopeFreqHz] = useState<number>(50);
  const [scopeDuty, setScopeDuty] = useState<number>(50);
  const [scopeRunning, setScopeRunning] = useState<boolean>(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const simResult = useMemo(() => solveCircuit(components, wires), [components, wires]);

  const loadPreset = (id: string) => {
    const found = LAB_PRESETS.find((p) => p.id === id);
    if (!found) return;
    setPresetId(id);
    setComponents(found.components.map((c) => ({ ...c })));
    setWires(found.wires.map((w) => ({ ...w })));
    setSelectedCompId(found.components[0]?.id || '');
    setScopeMode(found.waveType);
    setPendingWire(null);
  };

  const selectedComp = components.find((c) => c.id === selectedCompId) || null;
  const netKeys = Object.keys(simResult.nodeVoltages);

  const measuredDeltaV =
    (simResult.nodeVoltages[redProbeNet] ?? 0) - (simResult.nodeVoltages[blackProbeNet] ?? 0);

  // Add a new component onto the virtual breadboard
  const addComponent = (type: SimComponentType) => {
    const id = `${type.slice(0, 2).toUpperCase()}${components.length + 1}`;
    const defaults: Record<SimComponentType, { value: number; label: string; pins: string[]; closed?: boolean }> = {
      battery: { value: 9, label: `${id} (9V)`, pins: ['+', '-'] },
      resistor: { value: 1000, label: `${id} (1kΩ)`, pins: ['A', 'B'] },
      capacitor: { value: 100, label: `${id} (100µF)`, pins: ['+', '-'] },
      diode: { value: 0.7, label: `${id} (1N4007)`, pins: ['A', 'K'] },
      led: { value: 2.0, label: `${id} (LED)`, pins: ['A', 'K'] },
      switch: { value: 0, label: `${id} (SW)`, pins: ['A', 'B'], closed: true },
      npn: { value: 0.7, label: `${id} (BC547)`, pins: ['C', 'B', 'E'] },
      mosfet: { value: 2.5, label: `${id} (MOSFET)`, pins: ['D', 'G', 'S'] },
      relay: { value: 120, label: `${id} (Relay)`, pins: ['A', 'B'] },
      ground: { value: 0, label: 'GND', pins: ['G'] },
    };
    const d = defaults[type];
    setComponents((prev) => [
      ...prev,
      {
        id,
        type,
        label: d.label,
        x: 140 + ((prev.length * 48) % 340),
        y: 120 + ((prev.length * 36) % 160),
        value: d.value,
        closed: d.closed,
        pins: d.pins,
      },
    ]);
    setSelectedCompId(id);
  };

  const handlePinClick = (compId: string, pin: string) => {
    if (!pendingWire) {
      setPendingWire({ compId, pin });
      return;
    }
    if (pendingWire.compId === compId && pendingWire.pin === pin) {
      setPendingWire(null);
      return;
    }
    const newWire: SimWire = {
      id: `w-${Date.now()}`,
      fromComp: pendingWire.compId,
      fromPin: pendingWire.pin,
      toComp: compId,
      toPin: pin,
    };
    setWires((prev) => [...prev, newWire]);
    setPendingWire(null);
  };

  const handleSvgPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!draggingId || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = Math.max(55, Math.min(545, ((e.clientX - rect.left) / rect.width) * 600));
    const y = Math.max(45, Math.min(315, ((e.clientY - rect.top) / rect.height) * 360));
    setComponents((prev) =>
      prev.map((c) => (c.id === draggingId ? { ...c, x: Math.round(x / 5) * 5, y: Math.round(y / 5) * 5 } : c))
    );
  };

  // Animated Virtual Oscilloscope Renderer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let phase = 0;
    const supplyV = components.find((c) => c.type === 'battery')?.value || 10;
    const rVal = components.find((c) => c.type === 'resistor')?.value || 10000;
    const cValUf = components.find((c) => c.type === 'capacitor')?.value || 100;
    const tau = Math.max(0.05, rVal * cValUf * 1e-6);

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = '#090f1d';
      ctx.fillRect(0, 0, w, h);

      // Oscilloscope graticule grid
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= w; x += w / 10) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y <= h; y += h / 6) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      // Center baseline
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.stroke();

      // Waveform plot
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.4;
      ctx.beginPath();

      const scaleY = (h * 0.36) / Math.max(5, supplyV);
      for (let px = 0; px < w; px++) {
        const normX = px / w;
        let v = 0;
        if (scopeMode === 'dc') {
          v = measuredDeltaV;
        } else if (scopeMode === 'sine') {
          v = supplyV * Math.sin(normX * Math.PI * 2 * (scopeFreqHz / 25) + phase);
        } else if (scopeMode === 'rectified') {
          v = Math.abs(supplyV * Math.sin(normX * Math.PI * 2 * (scopeFreqHz / 25) + phase));
        } else if (scopeMode === 'pwm') {
          const cycle = (normX * (scopeFreqHz / 20) + phase / (2 * Math.PI)) % 1;
          v = cycle < scopeDuty / 100 ? supplyV : 0;
        } else if (scopeMode === 'rc') {
          const t = normX * 5 * tau;
          v = supplyV * (1 - Math.exp(-t / tau));
        }
        const py = h / 2 - v * scaleY;
        if (px === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      if (scopeRunning) {
        phase += 0.05;
        animId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => cancelAnimationFrame(animId);
  }, [scopeMode, scopeFreqHz, scopeDuty, scopeRunning, measuredDeltaV, components]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            Shahin_Tech · Interactive Virtual Electronics Laboratory · Real MNA Circuit Solver
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            {isEn
              ? 'Virtual Electronics Lab & Circuit Simulator'
              : 'ভার্চুয়াল ইলেকট্রনিক্স ল্যাব ও সার্কিট সিমুলেটর'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {isEn
              ? 'Drag components, click pins to connect wires, adjust values, and inspect real-time results on the digital multimeter and oscilloscope.'
              : 'কম্পোনেন্ট ড্র্যাগ করুন, পিনে ক্লিক করে তার (Wire) জুড়ুন, মান পরিবর্তন করুন এবং মাল্টিমিটার ও অসিলোস্কোপে ফলাফল দেখুন।'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => loadPreset(presetId)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Lab Circuit
        </button>
      </div>

      {/* Preset Circuit Tabs */}
      <div className="flex flex-wrap gap-2">
        {LAB_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => loadPreset(p.id)}
            className={`px-3 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
              presetId === p.id
                ? 'bg-blue-600 text-white'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-blue-500'
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>

      {/* Diagnostics Banner */}
      <div
        className={`rounded-xl border p-4 flex items-start gap-3 ${
          simResult.shortCircuit
            ? 'bg-red-50 dark:bg-red-950/30 border-red-300 dark:border-red-900 text-red-800 dark:text-red-300'
            : simResult.openCircuit
              ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-300 dark:border-amber-900 text-amber-800 dark:text-amber-300'
              : 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300'
        }`}
      >
        {simResult.shortCircuit || simResult.openCircuit ? (
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
        ) : (
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
        )}
        <div className="text-sm space-y-1">
          {simResult.diagnosticsBn.map((line, i) => (
            <p key={i} className="font-medium">
              {line}
            </p>
          ))}
          <p className="text-xs opacity-80">
            Simulated Result Notice: এটি ভার্চুয়াল সিমুলেশন ইঞ্জিনের (MNA) গাণিতিক হিসাব। বাস্তব হার্ডওয়্যারে কম্পোনেন্ট টলারেন্স, ESR এবং তাপমাত্রার কারণে সামান্য পার্থক্য হতে পারে।
          </p>
        </div>
      </div>

      {/* Two-Zone Sandbox Layout (65% Stage + 35% Control & Instruments) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive Breadboard / Circuit Canvas */}
        <div className="xl:col-span-8 space-y-4">
          {/* Component Palette Toolbar */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mr-1">
              Add Component:
            </span>
            {(
              [
                ['battery', 'Battery'],
                ['resistor', 'Resistor'],
                ['capacitor', 'Capacitor'],
                ['diode', 'Diode'],
                ['led', 'LED'],
                ['switch', 'Switch'],
                ['npn', 'NPN BJT'],
                ['mosfet', 'MOSFET'],
                ['relay', 'Relay'],
                ['ground', 'GND'],
              ] as [SimComponentType, string][]
            ).map(([type, label]) => (
              <button
                key={type}
                type="button"
                onClick={() => addComponent(type)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap"
              >
                <Plus className="w-3 h-3" />
                {label}
              </button>
            ))}
          </div>

          {/* Interactive SVG Breadboard Stage */}
          <div className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden">
            <div className="px-4 py-2.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
              <span>
                {pendingWire
                  ? `Wire Mode: এখন ${pendingWire.compId}:${pendingWire.pin} থেকে যুক্ত করতে অন্য একটি পিনে ক্লিক করুন`
                  : 'কম্পোনেন্ট সরাতে ড্র্যাগ করুন · তার জুড়তে যেকোনো গোল পিনে ক্লিক করুন · সুইচে ক্লিক করে ON/OFF করুন'}
              </span>
              <span className="font-mono tabular-nums text-blue-400">
                Total Source Current: {simResult.totalSourceCurrentMa.toFixed(2)} mA
              </span>
            </div>
            <svg
              ref={svgRef}
              viewBox="0 0 600 360"
              className="w-full h-[380px] select-none touch-none"
              onPointerMove={handleSvgPointerMove}
              onPointerUp={() => setDraggingId(null)}
              onPointerLeave={() => setDraggingId(null)}
            >
              <defs>
                <pattern id="sim-breadboard" width="20" height="20" patternUnits="userSpaceOnUse">
                  <circle cx="10" cy="10" r="1.2" fill="#334155" />
                </pattern>
              </defs>
              <rect width="600" height="360" fill="url(#sim-breadboard)" />

              {/* Wires */}
              {wires.map((w) => {
                const c1 = components.find((c) => c.id === w.fromComp);
                const c2 = components.find((c) => c.id === w.toComp);
                if (!c1 || !c2) return null;
                const p1 = getPinPosition(c1, w.fromPin);
                const p2 = getPinPosition(c2, w.toPin);
                const netIdx = simResult.pinToNet[`${w.fromComp}:${w.fromPin}`] ?? 0;
                const netV = simResult.nodeVoltages[`N${netIdx}`] ?? 0;
                const strokeColor =
                  simResult.shortCircuit
                    ? '#ef4444'
                    : netV > 0.5
                      ? '#38bdf8'
                      : '#64748b';
                return (
                  <g key={w.id}>
                    <path
                      d={`M ${p1.x} ${p1.y} L ${p1.x} ${(p1.y + p2.y) / 2} L ${p2.x} ${(p1.y + p2.y) / 2} L ${p2.x} ${p2.y}`}
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                );
              })}

              {/* Components */}
              {components.map((c) => {
                const res = simResult.componentResults[c.id];
                const isSel = c.id === selectedCompId;
                const isGlowingLed = c.type === 'led' && res?.status === 'active';
                const isBurned = res?.status === 'burned';
                return (
                  <g
                    key={c.id}
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      setSelectedCompId(c.id);
                      setDraggingId(c.id);
                    }}
                    className="cursor-grab active:cursor-grabbing"
                  >
                    {isGlowingLed && (
                      <circle cx={c.x} cy={c.y} r="28" fill="#ef4444" fillOpacity="0.32" />
                    )}
                    <rect
                      x={c.x - 36}
                      y={c.y - 24}
                      width="72"
                      height="48"
                      rx="8"
                      fill={isBurned ? '#450a0a' : '#0f172a'}
                      stroke={
                        isSel
                          ? '#3b82f6'
                          : isBurned
                            ? '#ef4444'
                            : res?.status === 'active'
                              ? '#10b981'
                              : '#475569'
                      }
                      strokeWidth={isSel ? 2.5 : 1.5}
                    />
                    <text
                      x={c.x}
                      y={c.y - 4}
                      textAnchor="middle"
                      fill="#f8fafc"
                      fontSize="10"
                      fontWeight="600"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {c.id}
                    </text>
                    <text
                      x={c.x}
                      y={c.y + 11}
                      textAnchor="middle"
                      fill={isBurned ? '#fca5a5' : '#94a3b8'}
                      fontSize="9"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {c.type === 'switch'
                        ? c.closed
                          ? 'ON'
                          : 'OFF'
                        : c.type === 'battery'
                          ? `${c.value}V`
                          : c.type === 'resistor'
                            ? `${c.value}Ω`
                            : c.type === 'capacitor'
                              ? `${c.value}µF`
                              : c.type === 'led'
                                ? isBurned
                                  ? 'BURNED'
                                  : isGlowingLed
                                    ? 'LIT'
                                    : 'LED'
                                : c.type.toUpperCase()}
                    </text>

                    {/* Clickable Terminal Pins */}
                    {c.pins.map((pin) => {
                      const pos = getPinPosition(c, pin);
                      const isPending = pendingWire?.compId === c.id && pendingWire?.pin === pin;
                      const netIdx = simResult.pinToNet[`${c.id}:${pin}`] ?? 0;
                      return (
                        <g
                          key={pin}
                          onPointerDown={(e) => {
                            e.stopPropagation();
                            handlePinClick(c.id, pin);
                          }}
                          className="cursor-pointer"
                        >
                          <circle
                            cx={pos.x}
                            cy={pos.y}
                            r="6.5"
                            fill={isPending ? '#f59e0b' : '#1e293b'}
                            stroke={isPending ? '#fde047' : '#38bdf8'}
                            strokeWidth="2"
                          />
                          <text
                            x={pos.x}
                            y={pos.y + 3}
                            textAnchor="middle"
                            fill="#e2e8f0"
                            fontSize="7"
                            fontFamily="IBM Plex Mono, monospace"
                          >
                            {pin}
                          </text>
                          <title>{`${c.id}:${pin} (Net N${netIdx} = ${simResult.nodeVoltages[`N${netIdx}`] ?? 0}V)`}</title>
                        </g>
                      );
                    })}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Virtual Oscilloscope Panel */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Virtual Oscilloscope (অসিলোস্কোপ ওয়েভফর্ম)
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    ['dc', 'DC Level'],
                    ['sine', 'AC Sine'],
                    ['rectified', 'Full-Wave'],
                    ['rc', 'RC Charge'],
                    ['pwm', 'PWM'],
                  ] as const
                ).map(([k, lbl]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setScopeMode(k)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap ${
                      scopeMode === k
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setScopeRunning((r) => !r)}
                  className="px-2.5 py-1 text-xs font-medium rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                >
                  {scopeRunning ? 'Pause' : 'Run'}
                </button>
              </div>
            </div>

            <canvas
              ref={canvasRef}
              width={640}
              height={175}
              className="w-full h-44 rounded-lg border border-slate-800"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <label className="space-y-1">
                <div className="flex justify-between text-slate-600 dark:text-slate-300 font-mono tabular-nums">
                  <span>Signal Frequency</span>
                  <span>{scopeFreqHz} Hz</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={200}
                  value={scopeFreqHz}
                  onChange={(e) => setScopeFreqHz(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </label>
              <label className="space-y-1">
                <div className="flex justify-between text-slate-600 dark:text-slate-300 font-mono tabular-nums">
                  <span>PWM Duty Cycle</span>
                  <span>{scopeDuty}%</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={90}
                  value={scopeDuty}
                  onChange={(e) => setScopeDuty(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Right: Inspector + Virtual Multimeter + Live Table */}
        <div className="xl:col-span-4 space-y-5">
          {/* Selected Component Inspector */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                  Component Controls
                </h2>
              </div>
              {selectedComp && selectedComp.type !== 'ground' && (
                <button
                  type="button"
                  onClick={() => {
                    setComponents((prev) => prev.filter((c) => c.id !== selectedComp.id));
                    setWires((prev) =>
                      prev.filter((w) => w.fromComp !== selectedComp.id && w.toComp !== selectedComp.id)
                    );
                    setSelectedCompId('');
                  }}
                  className="inline-flex items-center gap-1 text-xs text-red-600 dark:text-red-400 hover:underline"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </button>
              )}
            </div>

            {selectedComp ? (
              <div className="space-y-3">
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  {selectedComp.label} ({selectedComp.type.toUpperCase()})
                </div>

                {selectedComp.type === 'switch' ? (
                  <button
                    type="button"
                    onClick={() =>
                      setComponents((prev) =>
                        prev.map((c) =>
                          c.id === selectedComp.id ? { ...c, closed: !c.closed } : c
                        )
                      )
                    }
                    className={`w-full py-2.5 text-sm font-semibold rounded-lg transition-colors ${
                      selectedComp.closed
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    Switch State: {selectedComp.closed ? 'CLOSED (ON)' : 'OPEN (OFF)'} — Click to Toggle
                  </button>
                ) : selectedComp.type !== 'ground' ? (
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      {selectedComp.type === 'battery'
                        ? 'Supply Voltage (V)'
                        : selectedComp.type === 'resistor'
                          ? 'Resistance (Ω)'
                          : selectedComp.type === 'capacitor'
                            ? 'Capacitance (µF)'
                            : selectedComp.type === 'relay'
                              ? 'Coil Resistance (Ω)'
                              : 'Threshold / Forward Voltage (V)'}
                    </span>
                    <input
                      type="number"
                      step="any"
                      value={selectedComp.value}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value) || 0;
                        setComponents((prev) =>
                          prev.map((c) => (c.id === selectedComp.id ? { ...c, value: val } : c))
                        );
                      }}
                      className="w-full px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                    />
                  </label>
                ) : null}

                {simResult.componentResults[selectedComp.id] && (
                  <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs space-y-1 font-mono tabular-nums">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Voltage Drop:</span>
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {simResult.componentResults[selectedComp.id].voltageDrop} V
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Current:</span>
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {simResult.componentResults[selectedComp.id].currentMa} mA
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Power:</span>
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {simResult.componentResults[selectedComp.id].powerMw} mW
                      </span>
                    </div>
                    <div className="pt-1 text-blue-600 dark:text-blue-400 font-sans">
                      {simResult.componentResults[selectedComp.id].statusTextBn}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-xs text-slate-500">যেকোনো কম্পোনেন্টে ক্লিক করে তার মান পরিবর্তন করুন।</p>
            )}
          </div>

          {/* Virtual Digital Multimeter */}
          <div className="bg-slate-900 text-white border border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Gauge className="w-5 h-5 text-amber-400" />
                <h2 className="text-sm font-bold">Virtual Digital Multimeter</h2>
              </div>
              <Zap className="w-4 h-4 text-blue-400" />
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 text-right">
              <div className="text-xs text-slate-400 font-mono">DC VOLTAGE (Red − Black)</div>
              <div className="text-3xl font-bold font-mono tabular-nums text-emerald-400 mt-1">
                {measuredDeltaV >= 0 ? '+' : ''}
                {measuredDeltaV.toFixed(3)} V
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <label className="space-y-1">
                <span className="text-red-400 font-medium">Red Probe (+)</span>
                <select
                  value={redProbeNet}
                  onChange={(e) => setRedProbeNet(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white font-mono"
                >
                  {netKeys.map((nk) => (
                    <option key={nk} value={nk}>
                      {nk} ({simResult.nodeVoltages[nk]}V)
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-1">
                <span className="text-slate-300 font-medium">Black Probe (COM)</span>
                <select
                  value={blackProbeNet}
                  onChange={(e) => setBlackProbeNet(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white font-mono"
                >
                  {netKeys.map((nk) => (
                    <option key={nk} value={nk}>
                      {nk} ({simResult.nodeVoltages[nk]}V)
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {/* All Component Live Readout Table */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
            <h3 className="text-xs font-bold text-slate-900 dark:text-white mb-3">
              Live Branch Measurements
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                    <th className="py-1.5 text-left font-medium">Part</th>
                    <th className="py-1.5 text-right font-medium">V</th>
                    <th className="py-1.5 text-right font-medium">mA</th>
                    <th className="py-1.5 text-right font-medium">mW</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70 font-mono tabular-nums">
                  {components
                    .filter((c) => c.type !== 'ground')
                    .map((c) => {
                      const r = simResult.componentResults[c.id];
                      return (
                        <tr
                          key={c.id}
                          onClick={() => setSelectedCompId(c.id)}
                          className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50"
                        >
                          <td className="py-1.5 font-semibold text-slate-900 dark:text-slate-100">{c.id}</td>
                          <td className="py-1.5 text-right text-slate-700 dark:text-slate-300">{r?.voltageDrop ?? 0}</td>
                          <td className="py-1.5 text-right text-slate-700 dark:text-slate-300">{r?.currentMa ?? 0}</td>
                          <td className="py-1.5 text-right text-slate-700 dark:text-slate-300">{r?.powerMw ?? 0}</td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
