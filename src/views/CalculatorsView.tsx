import { useMemo, useState } from 'react';
import { Calculator, RotateCcw, Search } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';

type CalcId =
  | 'ohms'
  | 'power'
  | 'energy'
  | 'resistor-color'
  | 'resistor-series'
  | 'resistor-parallel'
  | 'voltage-divider'
  | 'current-divider'
  | 'led-resistor'
  | 'cap-code'
  | 'cap-series'
  | 'cap-parallel'
  | 'rc-time'
  | 'frequency'
  | 'period'
  | 'transformer'
  | 'battery-capacity'
  | 'battery-runtime'
  | 'power-supply'
  | 'regulator-lm317'
  | 'reactance'
  | 'impedance'
  | 'power-factor'
  | 'ripple'
  | 'timer-555';

interface CalcMeta {
  id: CalcId;
  num: number;
  nameEn: string;
  nameBn: string;
  group: 'Basic & DC' | 'Resistors & LEDs' | 'Capacitors & Timing' | 'AC & Transformers' | 'Power & Battery';
}

const CALCULATORS: CalcMeta[] = [
  { id: 'ohms', num: 1, nameEn: 'Ohm’s Law', nameBn: 'ওহমের সূত্র (V, I, R)', group: 'Basic & DC' },
  { id: 'power', num: 2, nameEn: 'Electrical Power', nameBn: 'ইলেকট্রিক্যাল পাওয়ার (W)', group: 'Basic & DC' },
  { id: 'energy', num: 3, nameEn: 'Electrical Energy', nameBn: 'বিদ্যুৎ শক্তি ও ইউনিট (kWh)', group: 'Basic & DC' },
  { id: 'resistor-color', num: 4, nameEn: 'Resistor Color Code', nameBn: 'রেজিস্টর কালার কোড (৪/৫/৬ ব্যান্ড)', group: 'Resistors & LEDs' },
  { id: 'resistor-series', num: 5, nameEn: 'Resistor Series', nameBn: 'সিরিজ রেজিস্টর', group: 'Resistors & LEDs' },
  { id: 'resistor-parallel', num: 6, nameEn: 'Resistor Parallel', nameBn: 'প্যারালাল রেজিস্টর', group: 'Resistors & LEDs' },
  { id: 'voltage-divider', num: 7, nameEn: 'Voltage Divider', nameBn: 'ভোল্টেজ ডিভাইডার', group: 'Resistors & LEDs' },
  { id: 'current-divider', num: 8, nameEn: 'Current Divider', nameBn: 'কারেন্ট ডিভাইডার', group: 'Resistors & LEDs' },
  { id: 'led-resistor', num: 9, nameEn: 'LED Resistor', nameBn: 'LED সিরিজ রেজিস্টর', group: 'Resistors & LEDs' },
  { id: 'cap-code', num: 10, nameEn: 'Capacitor Code', nameBn: 'ক্যাপাসিটর কোড (104, 473)', group: 'Capacitors & Timing' },
  { id: 'cap-series', num: 11, nameEn: 'Capacitor Series', nameBn: 'সিরিজ ক্যাপাসিটর', group: 'Capacitors & Timing' },
  { id: 'cap-parallel', num: 12, nameEn: 'Capacitor Parallel', nameBn: 'প্যারালাল ক্যাপাসিটর', group: 'Capacitors & Timing' },
  { id: 'rc-time', num: 13, nameEn: 'RC Time Constant', nameBn: 'RC টাইম কনস্ট্যান্ট (τ)', group: 'Capacitors & Timing' },
  { id: 'frequency', num: 14, nameEn: 'Frequency', nameBn: 'ফ্রিকোয়েন্সি (f = 1/T)', group: 'AC & Transformers' },
  { id: 'period', num: 15, nameEn: 'Period', nameBn: 'সময়কাল (T = 1/f)', group: 'AC & Transformers' },
  { id: 'transformer', num: 16, nameEn: 'Transformer Turns Ratio', nameBn: 'ট্রান্সফরমার টার্নস রেশিও', group: 'AC & Transformers' },
  { id: 'battery-capacity', num: 17, nameEn: 'Battery Capacity', nameBn: 'ব্যাটারি ক্যাপাসিটি (Ah/Wh)', group: 'Power & Battery' },
  { id: 'battery-runtime', num: 18, nameEn: 'Battery Runtime', nameBn: 'ব্যাটারি ব্যাকআপ সময়', group: 'Power & Battery' },
  { id: 'power-supply', num: 19, nameEn: 'Power Supply (AC→DC)', nameBn: 'পাওয়ার সাপ্লাই (AC→DC)', group: 'Power & Battery' },
  { id: 'regulator-lm317', num: 20, nameEn: 'Voltage Regulator (LM317)', nameBn: 'ভোল্টেজ রেগুলেটর (LM317)', group: 'Power & Battery' },
  { id: 'reactance', num: 21, nameEn: 'Reactance (XL & XC)', nameBn: 'রিয়্যাক্ট্যান্স (XL ও XC)', group: 'AC & Transformers' },
  { id: 'impedance', num: 22, nameEn: 'RLC Impedance', nameBn: 'RLC ইমপিড্যান্স (Z)', group: 'AC & Transformers' },
  { id: 'power-factor', num: 23, nameEn: 'Power Factor', nameBn: 'পাওয়ার ফ্যাক্টর (PF)', group: 'AC & Transformers' },
  { id: 'ripple', num: 24, nameEn: 'Ripple Voltage', nameBn: 'রিপল ভোল্টেজ (Vr)', group: 'Power & Battery' },
  { id: 'timer-555', num: 25, nameEn: '555 Timer (Astable/Mono)', nameBn: '555 টাইমার ক্যালকুলেটর', group: 'Capacitors & Timing' },
];

const COLOR_BANDS = [
  { name: 'Black', digit: 0, mult: 1, hex: '#0f172a', tol: null as string | null, ppm: '250' },
  { name: 'Brown', digit: 1, mult: 10, hex: '#7c2d12', tol: '±1%', ppm: '100' },
  { name: 'Red', digit: 2, mult: 100, hex: '#dc2626', tol: '±2%', ppm: '50' },
  { name: 'Orange', digit: 3, mult: 1e3, hex: '#ea580c', tol: null, ppm: '15' },
  { name: 'Yellow', digit: 4, mult: 1e4, hex: '#eab308', tol: null, ppm: '25' },
  { name: 'Green', digit: 5, mult: 1e5, hex: '#16a34a', tol: '±0.5%', ppm: '20' },
  { name: 'Blue', digit: 6, mult: 1e6, hex: '#2563eb', tol: '±0.25%', ppm: '10' },
  { name: 'Violet', digit: 7, mult: 1e7, hex: '#7c3aed', tol: '±0.1%', ppm: '5' },
  { name: 'Grey', digit: 8, mult: 1e8, hex: '#64748b', tol: '±0.05%', ppm: '1' },
  { name: 'White', digit: 9, mult: 1e9, hex: '#f8fafc', tol: null, ppm: null },
  { name: 'Gold', digit: -1, mult: 0.1, hex: '#ca8a04', tol: '±5%', ppm: null },
  { name: 'Silver', digit: -1, mult: 0.01, hex: '#94a3b8', tol: '±10%', ppm: null },
];

function formatOhms(ohms: number): string {
  if (!Number.isFinite(ohms) || ohms < 0) return '—';
  if (ohms >= 1e6) return `${(ohms / 1e6).toFixed(3).replace(/\.?0+$/, '')} MΩ`;
  if (ohms >= 1e3) return `${(ohms / 1e3).toFixed(3).replace(/\.?0+$/, '')} kΩ`;
  return `${ohms.toFixed(2).replace(/\.?0+$/, '')} Ω`;
}

function formatFarads(uF: number): string {
  if (!Number.isFinite(uF) || uF < 0) return '—';
  if (uF >= 1000) return `${(uF / 1000).toFixed(3)} mF`;
  if (uF >= 1) return `${uF.toFixed(3).replace(/\.?0+$/, '')} µF`;
  if (uF >= 0.001) return `${(uF * 1000).toFixed(2).replace(/\.?0+$/, '')} nF`;
  return `${(uF * 1e6).toFixed(1).replace(/\.?0+$/, '')} pF`;
}

export function CalculatorsView() {
  const { language } = useAcademy();
  const isEn = language === 'en';
  const [selected, setSelected] = useState<CalcId>('ohms');
  const [search, setSearch] = useState('');

  // Shared numeric inputs per calculator (clean string state so typing is natural)
  const [a, setA] = useState('12');
  const [b, setB] = useState('1000');
  const [c, setC] = useState('100');
  const [d, setD] = useState('50');
  const [mode, setMode] = useState('find-i');
  const [listInput, setListInput] = useState('100, 220, 470');

  // Resistor color code state
  const [bandCount, setBandCount] = useState<4 | 5 | 6>(4);
  const [b1, setB1] = useState(1); // Brown
  const [b2, setB2] = useState(0); // Black
  const [b3, setB3] = useState(0); // Black
  const [bMult, setBMult] = useState(2); // Red
  const [bTol, setBTol] = useState(10); // Gold
  const [bPpm, setBPpm] = useState(1); // Brown

  // Capacitor code
  const [capCode, setCapCode] = useState('104');

  const applyDefaultsFor = (id: CalcId) => {
    setSelected(id);
    switch (id) {
      case 'ohms': setMode('find-i'); setA('12'); setB('1000'); break;
      case 'power': setA('12'); setB('0.5'); break;
      case 'energy': setA('60'); setB('5'); setC('8.5'); break;
      case 'resistor-series': setListInput('220, 330, 1000'); break;
      case 'resistor-parallel': setListInput('1000, 1000'); break;
      case 'voltage-divider': setA('12'); setB('10000'); setC('10000'); break;
      case 'current-divider': setA('100'); setB('100'); setC('300'); break;
      case 'led-resistor': setA('5'); setB('2.0'); setC('15'); break;
      case 'cap-code': setCapCode('104'); break;
      case 'cap-series': setListInput('100, 100'); break;
      case 'cap-parallel': setListInput('470, 470'); break;
      case 'rc-time': setA('10000'); setB('100'); break;
      case 'frequency': setA('20'); setMode('ms'); break;
      case 'period': setA('50'); setMode('Hz'); break;
      case 'transformer': setA('220'); setB('1000'); setC('55'); setD('2'); break;
      case 'battery-capacity': setA('12'); setB('7.2'); break;
      case 'battery-runtime': setA('12'); setB('7.2'); setC('18'); setD('85'); break;
      case 'power-supply': setA('12'); setB('1.0'); break;
      case 'regulator-lm317': setA('240'); setB('1500'); setC('15'); setD('0.5'); break;
      case 'reactance': setA('50'); setB('100'); setC('100'); break;
      case 'impedance': setA('100'); setB('150'); setC('70'); break;
      case 'power-factor': setA('800'); setB('1000'); break;
      case 'ripple': setA('0.5'); setB('50'); setC('2200'); setMode('full'); break;
      case 'timer-555': setMode('astable'); setA('1000'); setB('68000'); setC('10'); break;
      default: break;
    }
  };

  const filteredCalcs = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return CALCULATORS;
    return CALCULATORS.filter(
      (item) =>
        item.nameEn.toLowerCase().includes(q) ||
        item.nameBn.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [search]);

  const activeMeta = CALCULATORS.find((x) => x.id === selected) || CALCULATORS[0];

  const vA = parseFloat(a) || 0;
  const vB = parseFloat(b) || 0;
  const vC = parseFloat(c) || 0;
  const vD = parseFloat(d) || 0;
  const parsedList = listInput
    .split(/[\s,;]+/)
    .map((x) => parseFloat(x))
    .filter((n) => Number.isFinite(n) && n > 0);

  // Compute result object dynamically for any of the 25 calculators
  const computation = useMemo(() => {
    let formula = '';
    let steps: string[] = [];
    let primaryResult = '';
    let secondaryResults: { label: string; value: string }[] = [];
    let explanationBn = '';

    switch (selected) {
      case 'ohms': {
        if (mode === 'find-i') {
          const i = vB > 0 ? vA / vB : 0;
          const p = vA * i;
          formula = 'I = V / R';
          steps = [`I = ${vA} V / ${vB} Ω = ${i.toFixed(5)} A`, `মিলি-অ্যাম্পিয়ারে = ${(i * 1000).toFixed(2)} mA`, `পাওয়ার P = V × I = ${p.toFixed(4)} W`];
          primaryResult = i < 1 ? `${(i * 1000).toFixed(2)} mA` : `${i.toFixed(3)} A`;
          secondaryResults = [{ label: 'Current (A)', value: `${i.toFixed(4)} A` }, { label: 'Power', value: `${p.toFixed(3)} W` }];
          explanationBn = 'স্থির রেজিস্ট্যান্সে ভোল্টেজ বাড়ালে কারেন্ট সমানুপাতিক হারে বাড়ে।';
        } else if (mode === 'find-v') {
          const v = vA * vB;
          formula = 'V = I × R';
          steps = [`V = ${vA} A × ${vB} Ω = ${v.toFixed(3)} V`, `পাওয়ার P = I² × R = ${(vA * vA * vB).toFixed(3)} W`];
          primaryResult = `${v.toFixed(3)} V`;
          secondaryResults = [{ label: 'Power', value: `${(vA * vA * vB).toFixed(3)} W` }];
          explanationBn = 'একটি রেজিস্টরের ভেতর দিয়ে প্রবাহিত কারেন্ট ও রেজিস্ট্যান্সের গুণফলই তার ভোল্টেজ ড্রপ।';
        } else {
          const r = vB > 0 ? vA / vB : 0;
          formula = 'R = V / I';
          steps = [`R = ${vA} V / ${vB} A = ${r.toFixed(2)} Ω`];
          primaryResult = formatOhms(r);
          secondaryResults = [{ label: 'Power', value: `${(vA * vB).toFixed(3)} W` }];
          explanationBn = 'ভোল্টেজকে কারেন্ট দিয়ে ভাগ করলে প্রয়োজনীয় রেজিস্ট্যান্স পাওয়া যায়।';
        }
        break;
      }
      case 'power': {
        const p = vA * vB;
        const r = vB > 0 ? vA / vB : 0;
        formula = 'P = V × I = I²R = V²/R';
        steps = [`P = ${vA} V × ${vB} A = ${p.toFixed(3)} W`, `সমতুল্য লোড রেজিস্ট্যান্স R = V / I = ${formatOhms(r)}`];
        primaryResult = p < 1 ? `${(p * 1000).toFixed(1)} mW` : `${p.toFixed(3)} W`;
        secondaryResults = [{ label: 'Recommended Resistor Rating (2×)', value: `${(p * 2).toFixed(2)} W` }, { label: 'Load R', value: formatOhms(r) }];
        explanationBn = 'পাওয়ার হলো প্রতি সেকেন্ডে ব্যয়িত বা তাপে রূপান্তরিত শক্তির হার। নির্ভরযোগ্যতার জন্য সর্বদা ২× রেটিংয়ের কম্পোনেন্ট নিন।';
        break;
      }
      case 'energy': {
        const wh = vA * vB;
        const kwh = wh / 1000;
        const cost = kwh * vC;
        formula = 'E (Wh) = P (W) × t (h)   |   kWh = Wh / 1000';
        steps = [`E = ${vA} W × ${vB} ঘন্টা = ${wh.toFixed(2)} Wh`, `ইউনিট (kWh) = ${wh.toFixed(2)} / 1000 = ${kwh.toFixed(4)} kWh`, `আনুমানিক খরচ = ${kwh.toFixed(4)} × ${vC} = ${cost.toFixed(2)}`];
        primaryResult = `${kwh.toFixed(4)} kWh`;
        secondaryResults = [{ label: 'Watt-hours', value: `${wh.toFixed(1)} Wh` }, { label: 'Est. Cost', value: `${cost.toFixed(2)} BDT` }];
        explanationBn = '১ কিলোওয়াট-আওয়ার (1 kWh) সমান ১ ইউনিট বিদ্যুৎ।';
        break;
      }
      case 'resistor-color': {
        const d1 = COLOR_BANDS[b1].digit;
        const d2 = COLOR_BANDS[b2].digit;
        const d3 = COLOR_BANDS[b3].digit;
        const mult = COLOR_BANDS[bMult].mult;
        const tol = COLOR_BANDS[bTol].tol || '±5%';
        const ppm = COLOR_BANDS[bPpm].ppm || '100';
        const baseDigits = bandCount === 4 ? d1 * 10 + d2 : d1 * 100 + d2 * 10 + d3;
        const ohms = baseDigits * mult;
        formula = bandCount === 4 ? 'R = (D1 D2) × Multiplier ± Tolerance' : 'R = (D1 D2 D3) × Multiplier ± Tolerance';
        steps = [
          `অঙ্কসমূহ = ${baseDigits}`,
          `Multiplier = ×${mult}`,
          `R = ${baseDigits} × ${mult} = ${ohms} Ω = ${formatOhms(ohms)}`,
          `Tolerance = ${tol}${bandCount === 6 ? `, Tempco = ${ppm} ppm/°C` : ''}`,
        ];
        primaryResult = `${formatOhms(ohms)} ${tol}`;
        secondaryResults = [
          { label: 'Min Value', value: formatOhms(ohms * (1 - parseFloat(tol.replace(/[^0-9.]/g, '')) / 100)) },
          { label: 'Max Value', value: formatOhms(ohms * (1 + parseFloat(tol.replace(/[^0-9.]/g, '')) / 100)) },
        ];
        explanationBn = 'ব্যান্ড রঙ বাম থেকে ডানে পড়ুন; Gold বা Silver টলারেন্স ব্যান্ড সর্বদা ডানদিকে থাকে।';
        break;
      }
      case 'resistor-series': {
        const total = parsedList.reduce((acc, x) => acc + x, 0);
        formula = 'R_total = R1 + R2 + ... + Rn';
        steps = [`R_total = ${parsedList.join(' + ') || '0'} = ${total.toFixed(2)} Ω`];
        primaryResult = formatOhms(total);
        secondaryResults = [{ label: 'Count', value: `${parsedList.length} resistors` }];
        explanationBn = 'সিরিজে যুক্ত করলে মোট রেজিস্ট্যান্স সব রেজিস্টরের যোগফলের সমান হয় এবং কারেন্ট কমে যায়।';
        break;
      }
      case 'resistor-parallel': {
        const invSum = parsedList.reduce((acc, x) => acc + 1 / x, 0);
        const total = invSum > 0 ? 1 / invSum : 0;
        formula = '1 / R_total = 1/R1 + 1/R2 + ... + 1/Rn';
        steps = [
          `1/R_total = ${parsedList.map((x) => `1/${x}`).join(' + ')} = ${invSum.toFixed(6)} S`,
          `R_total = 1 / ${invSum.toFixed(6)} = ${total.toFixed(2)} Ω`,
        ];
        primaryResult = formatOhms(total);
        secondaryResults = [{ label: 'Conductance', value: `${(invSum * 1000).toFixed(3)} mS` }];
        explanationBn = 'প্যারালালে সমতুল্য রেজিস্ট্যান্স সর্বদা সবচেয়ে ছোট রেজিস্টরের চেয়েও কম হয়।';
        break;
      }
      case 'voltage-divider': {
        const vout = vB + vC > 0 ? (vA * vC) / (vB + vC) : 0;
        const iMa = vB + vC > 0 ? (vA / (vB + vC)) * 1000 : 0;
        formula = 'Vout = Vin × R2 / (R1 + R2)';
        steps = [
          `Vout = ${vA} × ${vC} / (${vB} + ${vC})`,
          `Vout = ${(vA * vC).toFixed(1)} / ${(vB + vC).toFixed(1)} = ${vout.toFixed(3)} V`,
          `ডিভাইডার কারেন্ট I = ${iMa.toFixed(3)} mA`,
        ];
        primaryResult = `${vout.toFixed(3)} V`;
        secondaryResults = [{ label: 'Divider Current', value: `${iMa.toFixed(3)} mA` }, { label: 'Ratio', value: `${((vout / (vA || 1)) * 100).toFixed(1)}%` }];
        explanationBn = 'ভোল্টেজ ডিভাইডার সেন্সর ও ADC ইনপুটের জন্য আদর্শ; এটি থেকে ভারী লোড কারেন্ট টানবেন না।';
        break;
      }
      case 'current-divider': {
        const denom = vB + vC;
        const i1 = denom > 0 ? (vA * vC) / denom : 0;
        const i2 = denom > 0 ? (vA * vB) / denom : 0;
        formula = 'I1 = I_total × R2 / (R1 + R2)   |   I2 = I_total × R1 / (R1 + R2)';
        steps = [
          `I1 (R1=${vB}Ω শাখায়) = ${vA} × ${vC} / ${denom} = ${i1.toFixed(2)} mA`,
          `I2 (R2=${vC}Ω শাখায়) = ${vA} × ${vB} / ${denom} = ${i2.toFixed(2)} mA`,
        ];
        primaryResult = `I1 = ${i1.toFixed(2)} mA · I2 = ${i2.toFixed(2)} mA`;
        secondaryResults = [{ label: 'Sum Check', value: `${(i1 + i2).toFixed(2)} mA` }];
        explanationBn = 'প্যারালাল শাখায় যে পথের রেজিস্ট্যান্স কম, সে পথ দিয়ে বেশি কারেন্ট প্রবাহিত হয়।';
        break;
      }
      case 'led-resistor': {
        const iAmp = vC / 1000;
        const r = iAmp > 0 ? Math.max(0, (vA - vB) / iAmp) : 0;
        const p = Math.max(0, vA - vB) * iAmp;
        const e12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82, 100, 120, 150, 180, 220, 270, 330, 390, 470, 560, 680, 820, 1000, 1200, 1500, 2200, 3300, 4700];
        const nearest = e12.find((val) => val >= r) || Math.ceil(r);
        formula = 'R = (V_supply − V_f) / I_f';
        steps = [
          `ভোল্টেজ ড্রপ = ${vA}V − ${vB}V = ${(vA - vB).toFixed(2)}V`,
          `R = ${(vA - vB).toFixed(2)} / ${iAmp.toFixed(4)}A = ${r.toFixed(1)} Ω`,
          `নিকটতম স্ট্যান্ডার্ড E12 মান = ${nearest} Ω`,
          `রেজিস্টরে পাওয়ার = ${(p * 1000).toFixed(1)} mW`,
        ];
        primaryResult = `${Math.round(r)} Ω (ব্যবহার করুন: ${nearest} Ω)`;
        secondaryResults = [{ label: 'Resistor Power', value: `${(p * 1000).toFixed(1)} mW` }, { label: 'Min Rating', value: p * 2 <= 0.25 ? '1/4 W (0.25W)' : '1/2 W বা 1 W' }];
        explanationBn = 'লাল LED-র Vf ≈ 2.0V, সবুজ ≈ 2.2V, নীল/সাদা ≈ 3.0–3.2V এবং সাধারণ নিরাপদ কারেন্ট 10–20mA।';
        break;
      }
      case 'cap-code': {
        const cleaned = capCode.trim().replace(/[^0-9]/g, '');
        let pf = 0;
        if (cleaned.length === 3) {
          pf = parseInt(cleaned.slice(0, 2), 10) * Math.pow(10, parseInt(cleaned[2], 10));
        } else if (cleaned.length > 0) {
          pf = parseInt(cleaned, 10);
        }
        const nf = pf / 1000;
        const uf = pf / 1e6;
        formula = 'C (pF) = (First 2 Digits) × 10^(3rd Digit)';
        steps = [
          `কোড "${cleaned || '—'}" → প্রথম ২ অঙ্ক × 10^(৩য় অঙ্ক)`,
          `= ${pf.toLocaleString()} pF`,
          `= ${nf.toFixed(4).replace(/\.?0+$/, '')} nF = ${uf.toFixed(6).replace(/\.?0+$/, '')} µF`,
        ];
        primaryResult = formatFarads(uf);
        secondaryResults = [{ label: 'Picofarads', value: `${pf.toLocaleString()} pF` }, { label: 'Nanofarads', value: `${nf} nF` }];
        explanationBn = 'উদাহরণ: 104 = 10 × 10⁴ pF = 100,000 pF = 100 nF = 0.1 µF।';
        break;
      }
      case 'cap-series': {
        const inv = parsedList.reduce((acc, x) => acc + 1 / x, 0);
        const total = inv > 0 ? 1 / inv : 0;
        formula = '1 / C_total = 1/C1 + 1/C2 + ...';
        steps = [`1/C_total = ${parsedList.map((x) => `1/${x}`).join(' + ')} = ${inv.toFixed(6)}`, `C_total = ${total.toFixed(3)} µF`];
        primaryResult = formatFarads(total);
        secondaryResults = [{ label: 'Note', value: 'Voltage rating increases in series' }];
        explanationBn = 'ক্যাপাসিটর সিরিজে যুক্ত করলে মোট ক্যাপাসিট্যান্স কমে যায় (রেজিস্টরের প্যারালাল সূত্রের মতো)।';
        break;
      }
      case 'cap-parallel': {
        const total = parsedList.reduce((acc, x) => acc + x, 0);
        formula = 'C_total = C1 + C2 + ... + Cn';
        steps = [`C_total = ${parsedList.join(' + ')} = ${total.toFixed(2)} µF`];
        primaryResult = formatFarads(total);
        secondaryResults = [{ label: 'Count', value: `${parsedList.length} capacitors` }];
        explanationBn = 'ক্যাপাসিটর প্যারালালে যুক্ত করলে প্লেটের ক্ষেত্রফল বাড়ে, ফলে ক্যাপাসিট্যান্স সরাসরি যোগ হয়।';
        break;
      }
      case 'rc-time': {
        const cF = vB * 1e-6;
        const tau = vA * cF;
        const fc = tau > 0 ? 1 / (2 * Math.PI * tau) : 0;
        formula = 'τ = R × C   |   Full Charge = 5τ   |   fc = 1 / (2πRC)';
        steps = [
          `τ = ${vA} Ω × ${vB} µF = ${tau.toFixed(5)} সেকেন্ড (${(tau * 1000).toFixed(2)} ms)`,
          `পূর্ণ চার্জ সময় (99.3%) = 5τ = ${(tau * 5).toFixed(4)} সেকেন্ড`,
          `RC ফিল্টার কাটঅফ ফ্রিকোয়েন্সি fc = ${fc.toFixed(2)} Hz`,
        ];
        primaryResult = tau < 1 ? `${(tau * 1000).toFixed(2)} ms` : `${tau.toFixed(3)} s`;
        secondaryResults = [{ label: '5τ (99.3% Charge)', value: `${(tau * 5).toFixed(3)} s` }, { label: 'Cutoff fc', value: `${fc.toFixed(2)} Hz` }];
        explanationBn = '১τ সময়ে ক্যাপাসিটর 63.2% চার্জ হয় এবং ৫τ সময়ে প্রায় সম্পূর্ণ চার্জ হয়ে যায়।';
        break;
      }
      case 'frequency': {
        const mult = mode === 'us' ? 1e-6 : mode === 'ms' ? 1e-3 : 1;
        const tSec = vA * mult;
        const f = tSec > 0 ? 1 / tSec : 0;
        formula = 'f = 1 / T';
        steps = [`T = ${vA} ${mode} = ${tSec} s`, `f = 1 / ${tSec} = ${f.toFixed(3)} Hz`];
        primaryResult = f >= 1e6 ? `${(f / 1e6).toFixed(3)} MHz` : f >= 1e3 ? `${(f / 1e3).toFixed(3)} kHz` : `${f.toFixed(2)} Hz`;
        explanationBn = 'সময়কাল (Period) যত কম হবে, ফ্রিকোয়েন্সি তত বেশি হবে।';
        break;
      }
      case 'period': {
        const mult = mode === 'MHz' ? 1e6 : mode === 'kHz' ? 1e3 : 1;
        const fHz = vA * mult;
        const t = fHz > 0 ? 1 / fHz : 0;
        formula = 'T = 1 / f';
        steps = [`f = ${fHz.toLocaleString()} Hz`, `T = 1 / ${fHz} = ${t.toExponential(3)} s`];
        primaryResult = t < 1e-3 ? `${(t * 1e6).toFixed(2)} µs` : t < 1 ? `${(t * 1000).toFixed(3)} ms` : `${t.toFixed(4)} s`;
        explanationBn = 'একটি পূর্ণ সাইকেল সম্পন্ন করতে যে সময় লাগে তাকে Period (T) বলে।';
        break;
      }
      case 'transformer': {
        const ratio = vC > 0 ? vB / vC : 0;
        const vs = ratio > 0 ? vA / ratio : 0;
        const ip = ratio > 0 ? vD / ratio : 0;
        const va = vs * vD;
        formula = 'Np / Ns = Vp / Vs = Is / Ip';
        steps = [
          `Turns Ratio = ${vB} / ${vC} = ${ratio.toFixed(2)} : 1`,
          `Secondary Voltage Vs = ${vA} / ${ratio.toFixed(2)} = ${vs.toFixed(2)} V AC`,
          `Primary Current Ip = ${vD} / ${ratio.toFixed(2)} = ${ip.toFixed(3)} A (${(ip * 1000).toFixed(1)} mA)`,
        ];
        primaryResult = `Vs = ${vs.toFixed(2)} V AC`;
        secondaryResults = [{ label: 'Primary Current (Ip)', value: `${(ip * 1000).toFixed(1)} mA` }, { label: 'Apparent Power', value: `${va.toFixed(1)} VA` }];
        explanationBn = 'আদর্শ ট্রান্সফরমারে ভোল্টেজ যে অনুপাতে কমে, কারেন্ট ক্ষমতা ঠিক সেই অনুপাতে বাড়ে।';
        break;
      }
      case 'battery-capacity': {
        const wh = vA * vB;
        const mah = vB * 1000;
        formula = 'Energy (Wh) = Voltage (V) × Capacity (Ah)';
        steps = [`Wh = ${vA} V × ${vB} Ah = ${wh.toFixed(2)} Wh`, `mAh = ${vB} × 1000 = ${mah.toLocaleString()} mAh`];
        primaryResult = `${wh.toFixed(2)} Wh`;
        secondaryResults = [{ label: 'mAh Rating', value: `${mah.toLocaleString()} mAh` }];
        explanationBn = 'ব্যাটারির আসল সঞ্চিত শক্তি বুঝতে Ah-এর বদলে Watt-hour (Wh) তুলনা করা সবচেয়ে সঠিক।';
        break;
      }
      case 'battery-runtime': {
        const usableWh = vA * vB * (Math.min(100, Math.max(10, vD)) / 100);
        const hrs = vC > 0 ? usableWh / vC : 0;
        const wholeH = Math.floor(hrs);
        const mins = Math.round((hrs - wholeH) * 60);
        formula = 'Runtime (h) = (V × Ah × Efficiency) / Load_Power(W)';
        steps = [
          `কার্যকরী শক্তি = ${vA}V × ${vB}Ah × ${vD}% = ${usableWh.toFixed(2)} Wh`,
          `ব্যাকআপ সময় = ${usableWh.toFixed(2)} Wh / ${vC} W = ${hrs.toFixed(2)} ঘন্টা`,
        ];
        primaryResult = `${wholeH} ঘন্টা ${mins} মিনিট`;
        secondaryResults = [{ label: 'Usable Energy', value: `${usableWh.toFixed(1)} Wh` }, { label: 'Load Current', value: `${(vC / (vA || 1)).toFixed(2)} A` }];
        explanationBn = 'বাস্তবে ইনভার্টার লস ও ব্যাটারি ডিসচার্জ সীমার (DoD) কারণে সাধারণত ৮০%–৮৫% দক্ষতা ধরা হয়।';
        break;
      }
      case 'power-supply': {
        const vPeak = vA * Math.SQRT2;
        const vBridgeDc = Math.max(0, vPeak - 1.4);
        const pOut = vBridgeDc * vB;
        const recCapUf = vB * 2200;
        formula = 'V_peak = V_rms × 1.414   |   V_DC(bridge) ≈ V_peak − 1.4V';
        steps = [
          `V_peak = ${vA} × 1.414 = ${vPeak.toFixed(2)} V`,
          `ব্রিজ রেক্টিফায়ার ড্রপ (1.4V) বাদে ≈ ${vBridgeDc.toFixed(2)} V DC (No-Load)`,
          `সাজেস্টেড ফিল্টার ক্যাপাসিটর ≈ ${Math.round(recCapUf)} µF (অন্তত ${Math.ceil(vPeak * 1.5)}V রেটিং)`,
        ];
        primaryResult = `${vBridgeDc.toFixed(2)} V DC`;
        secondaryResults = [{ label: 'Output Power', value: `${pOut.toFixed(1)} W` }, { label: 'Min Cap Rating', value: `${Math.ceil(vPeak * 1.5)}V DC` }];
        explanationBn = 'ফিল্টার ক্যাপাসিটরের ভোল্টেজ রেটিং সর্বদা পিক DC ভোল্টেজের অন্তত ১.৫ গুণ রাখুন।';
        break;
      }
      case 'regulator-lm317': {
        const vout = vA > 0 ? 1.25 * (1 + vB / vA) : 0;
        const heat = Math.max(0, (vC - vout) * vD);
        formula = 'Vout = 1.25 × (1 + R2 / R1)   |   P_heat = (Vin − Vout) × I_load';
        steps = [
          `Vout = 1.25 × (1 + ${vB} / ${vA}) = ${vout.toFixed(2)} V`,
          `তাপ অপচয় = (${vC} − ${vout.toFixed(2)}) × ${vD} = ${heat.toFixed(2)} W`,
        ];
        primaryResult = `${vout.toFixed(2)} V`;
        secondaryResults = [{ label: 'Heat Dissipation', value: `${heat.toFixed(2)} W` }, { label: 'Heatsink Advice', value: heat > 1 ? 'Heatsink বাধ্যতামূলক' : 'ছোট/হালকা তাপ' }];
        explanationBn = 'LM317 স্থিতিশীল রাখতে R1 সাধারণত 240Ω (বা 220Ω) এবং Vin ≥ Vout + 3V রাখা হয়।';
        break;
      }
      case 'reactance': {
        const xl = 2 * Math.PI * vA * (vB * 1e-3);
        const xc = vA > 0 && vC > 0 ? 1 / (2 * Math.PI * vA * (vC * 1e-6)) : 0;
        formula = 'XL = 2πfL   |   XC = 1 / (2πfC)';
        steps = [
          `XL (L=${vB}mH @ ${vA}Hz) = 2π × ${vA} × ${vB / 1000} = ${xl.toFixed(2)} Ω`,
          `XC (C=${vC}µF @ ${vA}Hz) = 1 / (2π × ${vA} × ${vC}µF) = ${xc.toFixed(2)} Ω`,
        ];
        primaryResult = `XL = ${xl.toFixed(2)} Ω · XC = ${xc.toFixed(2)} Ω`;
        explanationBn = 'ফ্রিকোয়েন্সি বাড়লে ইন্ডাক্টিভ রিয়্যাক্ট্যান্স (XL) বাড়ে এবং ক্যাপাসিটিভ রিয়্যাক্ট্যান্স (XC) কমে।';
        break;
      }
      case 'impedance': {
        const xNet = vB - vC;
        const z = Math.sqrt(vA * vA + xNet * xNet);
        const phase = Math.atan2(xNet, vA) * (180 / Math.PI);
        formula = 'Z = √(R² + (XL − XC)²)   |   θ = arctan((XL − XC) / R)';
        steps = [
          `নেট রিয়্যাক্ট্যান্স X = ${vB} − ${vC} = ${xNet.toFixed(2)} Ω`,
          `Z = √(${vA}² + ${xNet.toFixed(2)}²) = ${z.toFixed(2)} Ω`,
          `Phase Angle θ = ${phase.toFixed(2)}° (${phase > 0 ? 'Inductive' : phase < 0 ? 'Capacitive' : 'Resonant'})`,
        ];
        primaryResult = `${z.toFixed(2)} Ω ∠ ${phase.toFixed(1)}°`;
        secondaryResults = [{ label: 'Power Factor', value: `${Math.cos((phase * Math.PI) / 180).toFixed(3)}` }];
        explanationBn = 'XL = XC হলে সার্কিট রেজোন্যান্সে (Resonance) পৌঁছায় এবং ইমপিড্যান্স সর্বনিম্ন (Z = R) হয়।';
        break;
      }
      case 'power-factor': {
        const pf = vB > 0 ? Math.min(1, vA / vB) : 0;
        const qVar = Math.sqrt(Math.max(0, vB * vB - vA * vA));
        const angle = Math.acos(pf) * (180 / Math.PI);
        formula = 'PF = P (W) / S (VA) = cos(θ)   |   Q = √(S² − P²)';
        steps = [
          `PF = ${vA} W / ${vB} VA = ${pf.toFixed(3)}`,
          `Phase Angle θ = ${angle.toFixed(2)}°`,
          `Reactive Power Q = ${qVar.toFixed(2)} VAR`,
        ];
        primaryResult = `PF = ${pf.toFixed(3)} (${(pf * 100).toFixed(1)}%)`;
        secondaryResults = [{ label: 'Reactive Power', value: `${qVar.toFixed(1)} VAR` }, { label: 'Phase Angle', value: `${angle.toFixed(1)}°` }];
        explanationBn = 'পাওয়ার ফ্যাক্টর ০.৯৫–১.০ হলে বৈদ্যুতিক সিস্টেমের দক্ষতা সর্বোচ্চ থাকে এবং লাইন লস কমে।';
        break;
      }
      case 'ripple': {
        const fRip = mode === 'full' ? vB * 2 : vB;
        const cF = vC * 1e-6;
        const vr = fRip > 0 && cF > 0 ? vA / (fRip * cF) : 0;
        formula = mode === 'full' ? 'Vr(pp) = I_load / (2 × f × C)' : 'Vr(pp) = I_load / (f × C)';
        steps = [
          `রিপল ফ্রিকোয়েন্সি = ${fRip} Hz`,
          `Vr(pp) = ${vA} A / (${fRip} × ${vC} µF) = ${vr.toFixed(3)} Vpp`,
        ];
        primaryResult = `${vr.toFixed(3)} Vpp`;
        secondaryResults = [{ label: 'Ripple (mV)', value: `${(vr * 1000).toFixed(1)} mVpp` }];
        explanationBn = 'ক্যাপাসিটর বড় করলে অথবা ফুল-ওয়েভ ব্রিজ রেক্টিফায়ার ব্যবহার করলে রিপল ভোল্টেজ অর্ধেক হয়ে যায়।';
        break;
      }
      case 'timer-555': {
        const cF = vC * 1e-6;
        if (mode === 'astable') {
          const tHigh = 0.693 * (vA + vB) * cF;
          const tLow = 0.693 * vB * cF;
          const period = tHigh + tLow;
          const freq = period > 0 ? 1 / period : 0;
          const duty = period > 0 ? (tHigh / period) * 100 : 0;
          formula = 'f = 1.44 / ((R1 + 2·R2) × C)   |   Duty = (R1 + R2) / (R1 + 2·R2)';
          steps = [
            `T_high = 0.693 × (${vA} + ${vB}) × ${vC}µF = ${(tHigh * 1000).toFixed(2)} ms`,
            `T_low = 0.693 × ${vB} × ${vC}µF = ${(tLow * 1000).toFixed(2)} ms`,
            `ফ্রিকোয়েন্সি f = ${freq.toFixed(3)} Hz · Duty Cycle = ${duty.toFixed(1)}%`,
          ];
          primaryResult = `${freq.toFixed(3)} Hz`;
          secondaryResults = [
            { label: 'Duty Cycle', value: `${duty.toFixed(1)}%` },
            { label: 'T_high / T_low', value: `${(tHigh * 1000).toFixed(1)}ms / ${(tLow * 1000).toFixed(1)}ms` },
          ];
          explanationBn = 'R1 ছোট ও R2 বড় রাখলে Astable ডিউটি সাইকেল প্রায় 50%-এর কাছাকাছি থাকে।';
        } else {
          const pulse = 1.1 * vA * cF;
          formula = 'T_pulse = 1.1 × R × C';
          steps = [`T_pulse = 1.1 × ${vA} Ω × ${vC} µF = ${pulse.toFixed(4)} সেকেন্ড`];
          primaryResult = pulse < 1 ? `${(pulse * 1000).toFixed(2)} ms` : `${pulse.toFixed(3)} s`;
          explanationBn = 'Monostable মোডে Pin 2 ট্রিগার করলে Pin 3 ঠিক T_pulse সময় HIGH থাকে।';
        }
        break;
      }
    }

    return { formula, steps, primaryResult, secondaryResults, explanationBn };
  }, [selected, mode, vA, vB, vC, vD, parsedList, bandCount, b1, b2, b3, bMult, bTol, bPpm, capCode]);

  const inputClass =
    'w-full px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600';

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            {isEn
              ? 'Shahin_Tech · Electronics Calculator Center · 25 Precision Calculators'
              : 'Shahin_Tech · Electronics Calculator Center · ২৫টি প্রিসিশন ক্যালকুলেটর'}
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            {isEn ? 'Electronics Calculator Center' : 'ইলেকট্রনিক্স ক্যালকুলেটর সেন্টার'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {isEn
              ? 'Every calculator includes verified engineering formulas, step-by-step math breakdowns, and practical notes.'
              : 'প্রতিটি ক্যালকুলেটরে নির্ভুল সূত্র, ধাপে ধাপে হিসাব (Step-by-Step) এবং সহজ বাংলা ব্যাখ্যা যুক্ত রয়েছে।'}
          </p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ক্যালকুলেটর খুঁজুন (যেমন 555, LED)..."
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: 25 Calculator Selector List */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 max-h-[680px] overflow-y-auto">
          <div className="space-y-1">
            {filteredCalcs.map((item) => {
              const active = item.id === selected;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => applyDefaultsFor(item.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors flex items-center justify-between gap-2 ${
                    active
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold truncate">
                      {String(item.num).padStart(2, '0')}. {item.nameEn}
                    </div>
                    <div
                      className={`text-xs truncate ${
                        active ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {item.nameBn}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Active Calculator Workspace */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Calculator {activeMeta.num} of 25 · {activeMeta.group}
              </p>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                {activeMeta.nameEn} — {activeMeta.nameBn}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => applyDefaultsFor(selected)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          {/* Dynamic Inputs */}
          <div className="space-y-4">
            {selected === 'ohms' && (
              <>
                <div className="flex flex-wrap gap-2">
                  {[
                    { k: 'find-i', label: 'Find Current (I)' },
                    { k: 'find-v', label: 'Find Voltage (V)' },
                    { k: 'find-r', label: 'Find Resistance (R)' },
                  ].map((m) => (
                    <button
                      key={m.k}
                      type="button"
                      onClick={() => setMode(m.k)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap ${
                        mode === m.k
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      {mode === 'find-v' ? 'Current I (Ampere, A)' : 'Voltage V (Volt, V)'}
                    </span>
                    <input type="number" step="any" value={a} onChange={(e) => setA(e.target.value)} className={inputClass} />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      {mode === 'find-r' ? 'Current I (Ampere, A)' : 'Resistance R (Ohm, Ω)'}
                    </span>
                    <input type="number" step="any" value={b} onChange={(e) => setB(e.target.value)} className={inputClass} />
                  </label>
                </div>
              </>
            )}

            {selected === 'power' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Voltage V (Volt)</span>
                  <input type="number" step="any" value={a} onChange={(e) => setA(e.target.value)} className={inputClass} />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Current I (Ampere)</span>
                  <input type="number" step="any" value={b} onChange={(e) => setB(e.target.value)} className={inputClass} />
                </label>
              </div>
            )}

            {selected === 'energy' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Power (Watt)</span>
                  <input type="number" step="any" value={a} onChange={(e) => setA(e.target.value)} className={inputClass} />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Time (Hours)</span>
                  <input type="number" step="any" value={b} onChange={(e) => setB(e.target.value)} className={inputClass} />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Rate / Unit (BDT)</span>
                  <input type="number" step="any" value={c} onChange={(e) => setC(e.target.value)} className={inputClass} />
                </label>
              </div>
            )}

            {selected === 'resistor-color' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  {([4, 5, 6] as const).map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => setBandCount(cnt)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg ${
                        bandCount === cnt
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {cnt}-Band Resistor
                    </button>
                  ))}
                </div>
                {/* Live Interactive Resistor SVG */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <svg viewBox="0 0 440 100" className="w-full h-24">
                    <line x1="20" y1="50" x2="100" y2="50" stroke="#94a3b8" strokeWidth="6" />
                    <line x1="340" y1="50" x2="420" y2="50" stroke="#94a3b8" strokeWidth="6" />
                    <rect
                      x="100"
                      y="20"
                      width="240"
                      height="60"
                      rx="16"
                      fill={bandCount === 4 ? '#d9b98b' : '#60a5fa'}
                      stroke={bandCount === 4 ? '#9a7b4f' : '#2563eb'}
                      strokeWidth="2"
                    />
                    <rect x="130" y="21" width="18" height="58" fill={COLOR_BANDS[b1].hex} />
                    <rect x="165" y="21" width="18" height="58" fill={COLOR_BANDS[b2].hex} />
                    {bandCount >= 5 && <rect x="200" y="21" width="18" height="58" fill={COLOR_BANDS[b3].hex} />}
                    <rect x={bandCount >= 5 ? 235 : 205} y="21" width="18" height="58" fill={COLOR_BANDS[bMult].hex} />
                    <rect x={bandCount === 6 ? 275 : 292} y="21" width="16" height="58" fill={COLOR_BANDS[bTol].hex} />
                    {bandCount === 6 && <rect x="306" y="21" width="16" height="58" fill={COLOR_BANDS[bPpm].hex} />}
                  </svg>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <label className="block space-y-1">
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Band 1 (1st Digit)</span>
                    <select value={b1} onChange={(e) => setB1(Number(e.target.value))} className={inputClass}>
                      {COLOR_BANDS.slice(1, 10).map((col, idx) => (
                        <option key={col.name} value={idx + 1}>{col.name} ({col.digit})</option>
                      ))}
                    </select>
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Band 2 (2nd Digit)</span>
                    <select value={b2} onChange={(e) => setB2(Number(e.target.value))} className={inputClass}>
                      {COLOR_BANDS.slice(0, 10).map((col, idx) => (
                        <option key={col.name} value={idx}>{col.name} ({col.digit})</option>
                      ))}
                    </select>
                  </label>
                  {bandCount >= 5 && (
                    <label className="block space-y-1">
                      <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Band 3 (3rd Digit)</span>
                      <select value={b3} onChange={(e) => setB3(Number(e.target.value))} className={inputClass}>
                        {COLOR_BANDS.slice(0, 10).map((col, idx) => (
                          <option key={col.name} value={idx}>{col.name} ({col.digit})</option>
                        ))}
                      </select>
                    </label>
                  )}
                  <label className="block space-y-1">
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Multiplier</span>
                    <select value={bMult} onChange={(e) => setBMult(Number(e.target.value))} className={inputClass}>
                      {COLOR_BANDS.map((col, idx) => (
                        <option key={col.name} value={idx}>{col.name} (×{col.mult})</option>
                      ))}
                    </select>
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Tolerance</span>
                    <select value={bTol} onChange={(e) => setBTol(Number(e.target.value))} className={inputClass}>
                      {COLOR_BANDS.map((col, idx) =>
                        col.tol ? (
                          <option key={col.name} value={idx}>{col.name} ({col.tol})</option>
                        ) : null
                      )}
                    </select>
                  </label>
                  {bandCount === 6 && (
                    <label className="block space-y-1">
                      <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Tempco (ppm/°C)</span>
                      <select value={bPpm} onChange={(e) => setBPpm(Number(e.target.value))} className={inputClass}>
                        {COLOR_BANDS.map((col, idx) =>
                          col.ppm ? (
                            <option key={col.name} value={idx}>{col.name} ({col.ppm} ppm)</option>
                          ) : null
                        )}
                      </select>
                    </label>
                  )}
                </div>
              </div>
            )}

            {(selected === 'resistor-series' || selected === 'resistor-parallel' || selected === 'cap-series' || selected === 'cap-parallel') && (
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  {selected.startsWith('cap') ? 'Capacitor Values in µF (comma separated)' : 'Resistor Values in Ω (comma separated)'}
                </span>
                <input type="text" value={listInput} onChange={(e) => setListInput(e.target.value)} className={inputClass} placeholder="e.g. 100, 220, 470" />
              </label>
            )}

            {selected === 'voltage-divider' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Vin (Volt)</span><input type="number" step="any" value={a} onChange={(e) => setA(e.target.value)} className={inputClass} /></label>
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Top R1 (Ω)</span><input type="number" step="any" value={b} onChange={(e) => setB(e.target.value)} className={inputClass} /></label>
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Bottom R2 (Ω)</span><input type="number" step="any" value={c} onChange={(e) => setC(e.target.value)} className={inputClass} /></label>
              </div>
            )}

            {selected === 'current-divider' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Total Current I (mA)</span><input type="number" step="any" value={a} onChange={(e) => setA(e.target.value)} className={inputClass} /></label>
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Branch R1 (Ω)</span><input type="number" step="any" value={b} onChange={(e) => setB(e.target.value)} className={inputClass} /></label>
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Branch R2 (Ω)</span><input type="number" step="any" value={c} onChange={(e) => setC(e.target.value)} className={inputClass} /></label>
              </div>
            )}

            {selected === 'led-resistor' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Supply Voltage Vs (V)</span><input type="number" step="any" value={a} onChange={(e) => setA(e.target.value)} className={inputClass} /></label>
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">LED Forward Vf (V)</span><input type="number" step="any" value={b} onChange={(e) => setB(e.target.value)} className={inputClass} /></label>
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">LED Current If (mA)</span><input type="number" step="any" value={c} onChange={(e) => setC(e.target.value)} className={inputClass} /></label>
              </div>
            )}

            {selected === 'cap-code' && (
              <label className="block space-y-1.5 max-w-xs">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">3-Digit Capacitor Marking Code (যেমন 104, 473, 222)</span>
                <input type="text" maxLength={4} value={capCode} onChange={(e) => setCapCode(e.target.value)} className={inputClass} />
              </label>
            )}

            {selected === 'rc-time' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Resistance R (Ω)</span><input type="number" step="any" value={a} onChange={(e) => setA(e.target.value)} className={inputClass} /></label>
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Capacitance C (µF)</span><input type="number" step="any" value={b} onChange={(e) => setB(e.target.value)} className={inputClass} /></label>
              </div>
            )}

            {(selected === 'frequency' || selected === 'period') && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{selected === 'frequency' ? 'Time Period T' : 'Frequency f'}</span>
                  <input type="number" step="any" value={a} onChange={(e) => setA(e.target.value)} className={inputClass} />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Unit</span>
                  <select value={mode} onChange={(e) => setMode(e.target.value)} className={inputClass}>
                    {selected === 'frequency' ? (
                      <>
                        <option value="s">Seconds (s)</option>
                        <option value="ms">Milliseconds (ms)</option>
                        <option value="us">Microseconds (µs)</option>
                      </>
                    ) : (
                      <>
                        <option value="Hz">Hertz (Hz)</option>
                        <option value="kHz">Kilohertz (kHz)</option>
                        <option value="MHz">Megahertz (MHz)</option>
                      </>
                    )}
                  </select>
                </label>
              </div>
            )}

            {selected === 'transformer' && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Primary Vp (V)</span><input type="number" step="any" value={a} onChange={(e) => setA(e.target.value)} className={inputClass} /></label>
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Primary Turns Np</span><input type="number" step="any" value={b} onChange={(e) => setB(e.target.value)} className={inputClass} /></label>
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Secondary Turns Ns</span><input type="number" step="any" value={c} onChange={(e) => setC(e.target.value)} className={inputClass} /></label>
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Load Current Is (A)</span><input type="number" step="any" value={d} onChange={(e) => setD(e.target.value)} className={inputClass} /></label>
              </div>
            )}

            {selected === 'battery-capacity' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Nominal Voltage (V)</span><input type="number" step="any" value={a} onChange={(e) => setA(e.target.value)} className={inputClass} /></label>
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Capacity (Ah)</span><input type="number" step="any" value={b} onChange={(e) => setB(e.target.value)} className={inputClass} /></label>
              </div>
            )}

            {selected === 'battery-runtime' && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Battery V</span><input type="number" step="any" value={a} onChange={(e) => setA(e.target.value)} className={inputClass} /></label>
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Capacity (Ah)</span><input type="number" step="any" value={b} onChange={(e) => setB(e.target.value)} className={inputClass} /></label>
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Load (Watts)</span><input type="number" step="any" value={c} onChange={(e) => setC(e.target.value)} className={inputClass} /></label>
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Efficiency (%)</span><input type="number" step="any" value={d} onChange={(e) => setD(e.target.value)} className={inputClass} /></label>
              </div>
            )}

            {selected === 'power-supply' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Transformer Secondary (V RMS)</span><input type="number" step="any" value={a} onChange={(e) => setA(e.target.value)} className={inputClass} /></label>
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Max DC Load Current (A)</span><input type="number" step="any" value={b} onChange={(e) => setB(e.target.value)} className={inputClass} /></label>
              </div>
            )}

            {selected === 'regulator-lm317' && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">R1 (Ω, typ 240)</span><input type="number" step="any" value={a} onChange={(e) => setA(e.target.value)} className={inputClass} /></label>
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">R2 (Ω)</span><input type="number" step="any" value={b} onChange={(e) => setB(e.target.value)} className={inputClass} /></label>
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Input Vin (V)</span><input type="number" step="any" value={c} onChange={(e) => setC(e.target.value)} className={inputClass} /></label>
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Load I (A)</span><input type="number" step="any" value={d} onChange={(e) => setD(e.target.value)} className={inputClass} /></label>
              </div>
            )}

            {selected === 'reactance' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Frequency (Hz)</span><input type="number" step="any" value={a} onChange={(e) => setA(e.target.value)} className={inputClass} /></label>
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Inductance L (mH)</span><input type="number" step="any" value={b} onChange={(e) => setB(e.target.value)} className={inputClass} /></label>
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Capacitance C (µF)</span><input type="number" step="any" value={c} onChange={(e) => setC(e.target.value)} className={inputClass} /></label>
              </div>
            )}

            {selected === 'impedance' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Resistance R (Ω)</span><input type="number" step="any" value={a} onChange={(e) => setA(e.target.value)} className={inputClass} /></label>
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Inductive XL (Ω)</span><input type="number" step="any" value={b} onChange={(e) => setB(e.target.value)} className={inputClass} /></label>
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Capacitive XC (Ω)</span><input type="number" step="any" value={c} onChange={(e) => setC(e.target.value)} className={inputClass} /></label>
              </div>
            )}

            {selected === 'power-factor' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">True Power P (Watts)</span><input type="number" step="any" value={a} onChange={(e) => setA(e.target.value)} className={inputClass} /></label>
                <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Apparent Power S (VA)</span><input type="number" step="any" value={b} onChange={(e) => setB(e.target.value)} className={inputClass} /></label>
              </div>
            )}

            {selected === 'ripple' && (
              <div className="space-y-3">
                <div className="flex gap-2">
                  <button type="button" onClick={() => setMode('full')} className={`px-3 py-1.5 text-xs font-medium rounded-lg ${mode === 'full' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}>Full-Wave / Bridge (2f)</button>
                  <button type="button" onClick={() => setMode('half')} className={`px-3 py-1.5 text-xs font-medium rounded-lg ${mode === 'half' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}>Half-Wave (f)</button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Load Current I (A)</span><input type="number" step="any" value={a} onChange={(e) => setA(e.target.value)} className={inputClass} /></label>
                  <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">AC Line Freq f (Hz)</span><input type="number" step="any" value={b} onChange={(e) => setB(e.target.value)} className={inputClass} /></label>
                  <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Filter Cap C (µF)</span><input type="number" step="any" value={c} onChange={(e) => setC(e.target.value)} className={inputClass} /></label>
                </div>
              </div>
            )}

            {selected === 'timer-555' && (
              <div className="space-y-3">
                <div className="flex gap-2">
                  <button type="button" onClick={() => setMode('astable')} className={`px-3 py-1.5 text-xs font-medium rounded-lg ${mode === 'astable' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}>Astable (Oscillator)</button>
                  <button type="button" onClick={() => setMode('monostable')} className={`px-3 py-1.5 text-xs font-medium rounded-lg ${mode === 'monostable' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}>Monostable (One-Shot)</button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">R1 (Ω)</span><input type="number" step="any" value={a} onChange={(e) => setA(e.target.value)} className={inputClass} /></label>
                  {mode === 'astable' && (
                    <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">R2 (Ω)</span><input type="number" step="any" value={b} onChange={(e) => setB(e.target.value)} className={inputClass} /></label>
                  )}
                  <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600 dark:text-slate-300">Capacitor C (µF)</span><input type="number" step="any" value={c} onChange={(e) => setC(e.target.value)} className={inputClass} /></label>
                </div>
              </div>
            )}
          </div>

          {/* Result Display */}
          <div className="rounded-xl bg-slate-900 dark:bg-slate-950 text-white p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-slate-400">Final Calculated Result</p>
                <p className="text-2xl md:text-3xl font-bold font-mono tabular-nums text-blue-400 mt-1">
                  {computation.primaryResult}
                </p>
              </div>
              <Calculator className="w-8 h-8 text-blue-500/70" />
            </div>

            {computation.secondaryResults.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-3 border-t border-slate-800">
                {computation.secondaryResults.map((sr) => (
                  <div key={sr.label}>
                    <p className="text-xs text-slate-400">{sr.label}</p>
                    <p className="text-sm font-mono tabular-nums font-semibold text-slate-100 mt-0.5">
                      {sr.value}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Formula, Steps & Explanation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                Formula & Step-by-Step Calculation
              </h3>
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs text-blue-700 dark:text-blue-400">
                {computation.formula}
              </div>
              <ol className="space-y-1.5 text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300 list-decimal list-inside">
                {computation.steps.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ol>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                সহজ বাংলা ব্যাখ্যা (Engineering Note)
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {computation.explanationBn}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
