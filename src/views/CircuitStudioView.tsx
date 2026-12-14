import { useRef, useState } from 'react';
import {
  Columns2,
  Download,
  FolderOpen,
  Plus,
  RotateCw,
  Save,
  Trash2,
  Waypoints,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import type { SavedCircuitDesign, StudioComponent, StudioWire } from '../types/academy';

const STUDIO_TEMPLATES: Omit<SavedCircuitDesign, 'updatedAtIso'>[] = [
  {
    id: 'tpl-beginner-led',
    name: 'Beginner: 5V LED Indicator Schematic',
    difficulty: 'beginner',
    description: 'সহজ 5V DC সোর্স, 220Ω কারেন্ট লিমিটিং রেজিস্টর ও লাল LED সার্কিট স্কিম্যাটিক।',
    components: [
      { id: 'c1', type: 'battery', label: 'V1', value: '5V DC', x: 100, y: 180, rotation: 0 },
      { id: 'c2', type: 'switch', label: 'SW1', value: 'SPST', x: 220, y: 100, rotation: 0 },
      { id: 'c3', type: 'resistor', label: 'R1', value: '220Ω', x: 360, y: 100, rotation: 0 },
      { id: 'c4', type: 'led', label: 'D1', value: 'Red LED', x: 460, y: 180, rotation: 0 },
      { id: 'c5', type: 'ground', label: 'GND', value: '0V', x: 280, y: 280, rotation: 0 },
    ],
    wires: [
      { id: 'w1', x1: 100, y1: 140, x2: 100, y2: 100 },
      { id: 'w2', x1: 100, y1: 100, x2: 180, y2: 100 },
      { id: 'w3', x1: 260, y1: 100, x2: 320, y2: 100 },
      { id: 'w4', x1: 400, y1: 100, x2: 460, y2: 100 },
      { id: 'w5', x1: 460, y1: 100, x2: 460, y2: 145 },
      { id: 'w6', x1: 460, y1: 215, x2: 460, y2: 260 },
      { id: 'w7', x1: 100, y1: 220, x2: 100, y2: 260 },
      { id: 'w8', x1: 100, y1: 260, x2: 460, y2: 260 },
    ],
  },
  {
    id: 'tpl-inter-555',
    name: 'Intermediate: NE555 Astable Pulse Generator',
    difficulty: 'intermediate',
    description: 'NE555 টাইমার, R1/R2 ও C1 টাইমিং নেটওয়ার্ক দিয়ে ১Hz–১kHz স্কয়ার ওয়েভ অসিলেটর।',
    components: [
      { id: 'c1', type: 'battery', label: 'Vcc', value: '9V DC', x: 90, y: 180, rotation: 0 },
      { id: 'c2', type: 'resistor', label: 'R1', value: '1kΩ', x: 200, y: 90, rotation: 0 },
      { id: 'c3', type: 'resistor', label: 'R2', value: '68kΩ', x: 200, y: 170, rotation: 0 },
      { id: 'c4', type: 'capacitor', label: 'C1', value: '10µF', x: 200, y: 250, rotation: 0 },
      { id: 'c5', type: 'ic555', label: 'U1', value: 'NE555', x: 350, y: 165, rotation: 0 },
      { id: 'c6', type: 'led', label: 'OUT', value: 'LED+330Ω', x: 495, y: 165, rotation: 0 },
      { id: 'c7', type: 'ground', label: 'GND', value: '0V', x: 350, y: 290, rotation: 0 },
    ],
    wires: [
      { id: 'w1', x1: 90, y1: 140, x2: 90, y2: 90 },
      { id: 'w2', x1: 90, y1: 90, x2: 160, y2: 90 },
      { id: 'w3', x1: 240, y1: 90, x2: 310, y2: 130 },
      { id: 'w4', x1: 240, y1: 170, x2: 310, y2: 170 },
      { id: 'w5', x1: 390, y1: 165, x2: 465, y2: 165 },
      { id: 'w6', x1: 90, y1: 220, x2: 90, y2: 280 },
      { id: 'w7', x1: 90, y1: 280, x2: 495, y2: 280 },
    ],
  },
  {
    id: 'tpl-adv-mosfet',
    name: 'Advanced: Isolated MOSFET + Flyback Power Stage',
    difficulty: 'advanced',
    description: 'হাই-কারেন্ট N-MOSFET লোড সুইচিং, 100Ω গেট রেজিস্টর, 10kΩ পুল-ডাউন ও ফ্লাইব্যাক ডায়োড।',
    components: [
      { id: 'c1', type: 'battery', label: 'Vdd', value: '24V DC', x: 90, y: 175, rotation: 0 },
      { id: 'c2', type: 'resistor', label: 'Rg', value: '100Ω', x: 220, y: 205, rotation: 0 },
      { id: 'c3', type: 'relay', label: 'L_load', value: '24V Coil', x: 375, y: 95, rotation: 0 },
      { id: 'c4', type: 'diode', label: 'D_fly', value: '1N5819', x: 475, y: 95, rotation: 0 },
      { id: 'c5', type: 'mosfet', label: 'Q1', value: 'IRLZ44N', x: 375, y: 205, rotation: 0 },
      { id: 'c6', type: 'ground', label: 'PGND', value: '0V', x: 375, y: 295, rotation: 0 },
    ],
    wires: [
      { id: 'w1', x1: 90, y1: 135, x2: 90, y2: 70 },
      { id: 'w2', x1: 90, y1: 70, x2: 375, y2: 70 },
      { id: 'w3', x1: 375, y1: 125, x2: 375, y2: 175 },
      { id: 'w4', x1: 260, y1: 205, x2: 335, y2: 205 },
      { id: 'w5', x1: 375, y1: 235, x2: 375, y2: 275 },
      { id: 'w6', x1: 90, y1: 215, x2: 90, y2: 275 },
      { id: 'w7', x1: 90, y1: 275, x2: 375, y2: 275 },
    ],
  },
];

const PALETTE_ITEMS: { type: StudioComponent['type']; label: string; defaultVal: string }[] = [
  { type: 'battery', label: 'DC Source', defaultVal: '12V' },
  { type: 'ground', label: 'GND', defaultVal: '0V' },
  { type: 'resistor', label: 'Resistor', defaultVal: '1kΩ' },
  { type: 'capacitor', label: 'Capacitor', defaultVal: '100µF' },
  { type: 'inductor', label: 'Inductor', defaultVal: '100µH' },
  { type: 'diode', label: 'Diode', defaultVal: '1N4007' },
  { type: 'led', label: 'LED', defaultVal: 'Red 2V' },
  { type: 'npn', label: 'NPN BJT', defaultVal: 'BC547' },
  { type: 'mosfet', label: 'N-MOSFET', defaultVal: 'IRLZ44N' },
  { type: 'switch', label: 'Switch', defaultVal: 'SPST' },
  { type: 'relay', label: 'Relay', defaultVal: '12V' },
  { type: 'ic555', label: 'NE555 IC', defaultVal: 'NE555' },
  { type: 'opamp', label: 'Op-Amp', defaultVal: 'LM358' },
];

function renderSchematicSymbol(c: StudioComponent, selected: boolean) {
  const stroke = selected ? '#2563eb' : 'currentColor';
  return (
    <g transform={`translate(${c.x}, ${c.y}) rotate(${c.rotation})`}>
      <rect
        x="-34"
        y="-24"
        width="68"
        height="48"
        rx="6"
        fill={selected ? 'rgba(37, 99, 235, 0.12)' : 'transparent'}
        stroke={selected ? '#2563eb' : 'transparent'}
        strokeDasharray="3 3"
      />
      {c.type === 'resistor' && (
        <polyline
          points="-32,0 -22,0 -17,-10 -9,10 -1,-10 7,10 15,-10 21,0 32,0"
          fill="none"
          stroke={stroke}
          strokeWidth="2.2"
        />
      )}
      {c.type === 'capacitor' && (
        <g stroke={stroke} strokeWidth="2.2" fill="none">
          <line x1="-30" y1="0" x2="-5" y2="0" />
          <line x1="-5" y1="-14" x2="-5" y2="14" strokeWidth="3" />
          <line x1="5" y1="-14" x2="5" y2="14" strokeWidth="3" />
          <line x1="5" y1="0" x2="30" y2="0" />
        </g>
      )}
      {c.type === 'inductor' && (
        <path
          d="M -32 0 L -20 0 A 6 6 0 0 1 -8 0 A 6 6 0 0 1 4 0 A 6 6 0 0 1 16 0 L 32 0"
          fill="none"
          stroke={stroke}
          strokeWidth="2.2"
        />
      )}
      {c.type === 'battery' && (
        <g stroke={stroke} strokeWidth="2.2" fill="none">
          <line x1="0" y1="-32" x2="0" y2="-10" />
          <line x1="-16" y1="-10" x2="16" y2="-10" strokeWidth="3" />
          <line x1="-9" y1="0" x2="9" y2="0" />
          <line x1="-16" y1="10" x2="16" y2="10" strokeWidth="3" />
          <line x1="0" y1="10" x2="0" y2="32" />
        </g>
      )}
      {c.type === 'ground' && (
        <g stroke={stroke} strokeWidth="2.2" fill="none">
          <line x1="0" y1="-16" x2="0" y2="0" />
          <line x1="-15" y1="0" x2="15" y2="0" />
          <line x1="-10" y1="6" x2="10" y2="6" />
          <line x1="-4" y1="12" x2="4" y2="12" />
        </g>
      )}
      {(c.type === 'diode' || c.type === 'led') && (
        <g stroke={stroke} strokeWidth="2.2" fill="none">
          <line x1="-28" y1="0" x2="-10" y2="0" />
          <polygon points="-10,-11 -10,11 10,0" fill={c.type === 'led' ? 'rgba(239,68,68,0.2)' : 'none'} />
          <line x1="10" y1="-11" x2="10" y2="11" strokeWidth="2.5" />
          <line x1="10" y1="0" x2="28" y2="0" />
          {c.type === 'led' && (
            <>
              <line x1="2" y1="-14" x2="10" y2="-22" stroke="#ef4444" strokeWidth="1.6" />
              <line x1="10" y1="-14" x2="18" y2="-22" stroke="#ef4444" strokeWidth="1.6" />
            </>
          )}
        </g>
      )}
      {c.type === 'switch' && (
        <g stroke={stroke} strokeWidth="2.2" fill="none">
          <line x1="-28" y1="0" x2="-10" y2="0" />
          <circle cx="-10" cy="0" r="2.5" fill={stroke} />
          <line x1="-10" y1="0" x2="10" y2="-11" />
          <circle cx="12" cy="0" r="2.5" fill={stroke} />
          <line x1="12" y1="0" x2="28" y2="0" />
        </g>
      )}
      {(c.type === 'npn' || c.type === 'mosfet') && (
        <g stroke={stroke} strokeWidth="2" fill="none">
          <circle cx="0" cy="0" r="19" />
          <line x1="-30" y1="0" x2="-7" y2="0" />
          <line x1="-7" y1="-11" x2="-7" y2="11" strokeWidth="2.6" />
          <line x1="-7" y1="-6" x2="10" y2="-16" />
          <line x1="10" y1="-16" x2="10" y2="-28" />
          <line x1="-7" y1="6" x2="10" y2="16" />
          <line x1="10" y1="16" x2="10" y2="28" />
        </g>
      )}
      {(c.type === 'ic555' || c.type === 'relay') && (
        <g stroke={stroke} strokeWidth="2" fill="none">
          <rect x="-24" y="-18" width="48" height="36" rx="4" fill="rgba(59,130,246,0.08)" />
          <line x1="-34" y1="-8" x2="-24" y2="-8" />
          <line x1="-34" y1="8" x2="-24" y2="8" />
          <line x1="24" y1="-8" x2="34" y2="-8" />
          <line x1="24" y1="8" x2="34" y2="8" />
        </g>
      )}
      {c.type === 'opamp' && (
        <g stroke={stroke} strokeWidth="2" fill="none">
          <polygon points="-18,-18 -18,18 20,0" fill="rgba(59,130,246,0.08)" />
          <line x1="-30" y1="-8" x2="-18" y2="-8" />
          <line x1="-30" y1="8" x2="-18" y2="8" />
          <line x1="20" y1="0" x2="32" y2="0" />
        </g>
      )}
      <text
        x="0"
        y="-27"
        textAnchor="middle"
        fill="currentColor"
        fontSize="10"
        fontWeight="600"
        fontFamily="IBM Plex Mono, monospace"
      >
        {c.label}
      </text>
      <text
        x="0"
        y="34"
        textAnchor="middle"
        fill="#64748b"
        fontSize="9"
        fontFamily="IBM Plex Mono, monospace"
      >
        {c.value}
      </text>
    </g>
  );
}

export function CircuitStudioView() {
  const { language, savedCircuits, saveCircuitDesign, deleteCircuitDesign, user } = useAcademy();
  const isEn = language === 'en';
  const [designId, setDesignId] = useState<string>('tpl-beginner-led');
  const [name, setName] = useState<string>(STUDIO_TEMPLATES[0].name);
  const [difficulty, setDifficulty] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');
  const [description, setDescription] = useState<string>(STUDIO_TEMPLATES[0].description);
  const [components, setComponents] = useState<StudioComponent[]>(STUDIO_TEMPLATES[0].components);
  const [wires, setWires] = useState<StudioWire[]>(STUDIO_TEMPLATES[0].wires);

  const [selectedId, setSelectedId] = useState<string>('c3');
  const [wireMode, setWireMode] = useState<boolean>(false);
  const [wireStart, setWireStart] = useState<{ x: number; y: number } | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [saveFeedback, setSaveFeedback] = useState<string>('');
  const [compareMode, setCompareMode] = useState<boolean>(false);
  const [compareRightId, setCompareRightId] = useState<string>('tpl-inter-555');

  const svgRef = useRef<SVGSVGElement | null>(null);

  const loadDesign = (d: Omit<SavedCircuitDesign, 'updatedAtIso'>) => {
    setDesignId(d.id);
    setName(d.name);
    setDifficulty(d.difficulty);
    setDescription(d.description);
    setComponents(d.components.map((c) => ({ ...c })));
    setWires(d.wires.map((w) => ({ ...w })));
    setSelectedId(d.components[0]?.id || '');
    setWireStart(null);
  };

  const addSymbol = (type: StudioComponent['type'], defaultVal: string) => {
    const id = `c${Date.now().toString().slice(-4)}`;
    const prefix =
      type === 'resistor'
        ? 'R'
        : type === 'capacitor'
          ? 'C'
          : type === 'inductor'
            ? 'L'
            : type === 'diode' || type === 'led'
              ? 'D'
              : type === 'npn' || type === 'mosfet'
                ? 'Q'
                : type === 'ic555' || type === 'opamp'
                  ? 'U'
                  : 'X';
    setComponents((prev) => [
      ...prev,
      {
        id,
        type,
        label: `${prefix}${prev.length + 1}`,
        value: defaultVal,
        x: 160 + ((prev.length * 40) % 280),
        y: 120 + ((prev.length * 30) % 140),
        rotation: 0,
      },
    ]);
    setSelectedId(id);
  };

  const getSvgCoords = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = svgRef.current!.getBoundingClientRect();
    const x = Math.round((((e.clientX - rect.left) / rect.width) * 600) / 20) * 20;
    const y = Math.round((((e.clientY - rect.top) / rect.height) * 360) / 20) * 20;
    return { x: Math.max(20, Math.min(580, x)), y: Math.max(20, Math.min(340, y)) };
  };

  const handleCanvasClick = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!wireMode || !svgRef.current) return;
    const pt = getSvgCoords(e);
    if (!wireStart) {
      setWireStart(pt);
    } else {
      setWires((prev) => [
        ...prev,
        { id: `w-${Date.now()}`, x1: wireStart.x, y1: wireStart.y, x2: pt.x, y2: pt.y },
      ]);
      setWireStart(null);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!draggingId || !svgRef.current || wireMode) return;
    const pt = getSvgCoords(e);
    setComponents((prev) =>
      prev.map((c) => (c.id === draggingId ? { ...c, x: pt.x, y: pt.y } : c))
    );
  };

  const handleSave = async () => {
    const idToUse = designId.startsWith('tpl-') ? `custom-${Date.now()}` : designId;
    setDesignId(idToUse);
    await saveCircuitDesign({
      id: idToUse,
      name,
      difficulty,
      description,
      components,
      wires,
    });
    setSaveFeedback(
      user
        ? 'ডিজাইনটি আপনার ক্লাউড অ্যাকাউন্টে (Firestore) সফলভাবে সংরক্ষিত হয়েছে।'
        : 'ডিজাইনটি স্থানীয়ভাবে (Local Storage) সংরক্ষিত হয়েছে — ক্লাউড সিঙ্কের জন্য Google সাইন-ইন করুন।'
    );
    setTimeout(() => setSaveFeedback(''), 3500);
  };

  const exportSvg = () => {
    if (!svgRef.current) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svgRef.current);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'schematic'}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const selectedComp = components.find((c) => c.id === selectedId) || null;
  const allComparable = [...STUDIO_TEMPLATES, ...savedCircuits];
  const compareTarget = allComparable.find((d) => d.id === compareRightId) || STUDIO_TEMPLATES[1];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            Shahin_Tech · Circuit Design Studio · Schematic Editor, Cloud Save & Compare
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            {isEn ? 'Circuit Design Studio' : 'সার্কিট ডিজাইন স্টুডিও'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {isEn
              ? 'Draft clean grid-snapped schematics, edit component labels and values, save to cloud, export SVG diagrams, and compare designs side by side.'
              : 'পেশাদার ইলেকট্রনিক স্কিম্যাটিক আঁকুন, মান এডিট করুন, সংরক্ষণ করুন, SVG এক্সপোর্ট করুন এবং দুটি ডিজাইন পাশাপাশি তুলনা করুন।'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCompareMode((m) => !m)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
              compareMode
                ? 'bg-blue-600 border-blue-600 text-white'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
            }`}
          >
            <Columns2 className="w-4 h-4" />
            {compareMode ? 'Exit Compare' : 'Compare Circuits'}
          </button>
          <button
            type="button"
            onClick={exportSvg}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            Export SVG
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white whitespace-nowrap"
          >
            <Save className="w-4 h-4" />
            Save Design
          </button>
        </div>
      </div>

      {saveFeedback && (
        <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 px-4 py-2.5 text-sm text-emerald-800 dark:text-emerald-300">
          {saveFeedback}
        </div>
      )}

      {/* Template Selector */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Templates:</span>
        {STUDIO_TEMPLATES.map((tpl) => (
          <button
            key={tpl.id}
            type="button"
            onClick={() => loadDesign(tpl)}
            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-blue-500 whitespace-nowrap"
          >
            {tpl.name}
          </button>
        ))}
        <button
          type="button"
          onClick={() =>
            loadDesign({
              id: `custom-${Date.now()}`,
              name: 'New Blank Schematic',
              difficulty: 'beginner',
              description: 'Custom schematic created in Shahin_Tech Studio.',
              components: [],
              wires: [],
            })
          }
          className="px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 whitespace-nowrap"
        >
          + Blank Canvas
        </button>
      </div>

      {compareMode ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Design A (Current): {name}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {difficulty} · {components.length} components · {wires.length} wires
            </p>
            <svg viewBox="0 0 600 360" className="w-full h-72 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100">
              {wires.map((w) => (
                <line key={w.id} x1={w.x1} y1={w.y1} x2={w.x2} y2={w.y2} stroke="#2563eb" strokeWidth="2" />
              ))}
              {components.map((c) => (
                <g key={c.id}>{renderSchematicSymbol(c, false)}</g>
              ))}
            </svg>
            <p className="text-xs text-slate-600 dark:text-slate-300">{description}</p>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">Design B (Compare)</h2>
              <select
                value={compareRightId}
                onChange={(e) => setCompareRightId(e.target.value)}
                className="text-xs px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
              >
                {allComparable.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {compareTarget.difficulty} · {compareTarget.components.length} components · {compareTarget.wires.length} wires
            </p>
            <svg viewBox="0 0 600 360" className="w-full h-72 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100">
              {compareTarget.wires.map((w) => (
                <line key={w.id} x1={w.x1} y1={w.y1} x2={w.x2} y2={w.y2} stroke="#10b981" strokeWidth="2" />
              ))}
              {compareTarget.components.map((c) => (
                <g key={c.id}>{renderSchematicSymbol(c, false)}</g>
              ))}
            </svg>
            <p className="text-xs text-slate-600 dark:text-slate-300">{compareTarget.description}</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left: Schematic Editor */}
          <div className="xl:col-span-8 space-y-4">
            {/* Symbol Toolbar */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setWireMode((w) => !w);
                  setWireStart(null);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  wireMode
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                }`}
              >
                <Waypoints className="w-3.5 h-3.5" />
                {wireMode ? 'Wire Tool: ON' : 'Draw Wire'}
              </button>
              <span className="text-slate-300 dark:text-slate-700">|</span>
              {PALETTE_ITEMS.map((item) => (
                <button
                  key={item.type}
                  type="button"
                  onClick={() => {
                    setWireMode(false);
                    addSymbol(item.type, item.defaultVal);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md bg-slate-50 dark:bg-slate-800/70 hover:bg-blue-600 hover:text-white text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 whitespace-nowrap"
                >
                  <Plus className="w-3 h-3" />
                  {item.label}
                </button>
              ))}
            </div>

            {/* SVG Drawing Sheet */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
              <div className="px-4 py-2 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>
                  {wireMode
                    ? wireStart
                      ? `Wire Start (${wireStart.x}, ${wireStart.y}) — শেষ বিন্দুতে ক্লিক করুন`
                      : 'তার আঁকতে গ্রিডের যেকোনো বিন্দুতে ক্লিক করুন'
                    : 'কম্পোনেন্ট সরাতে ড্র্যাগ করুন · মান বদলাতে ক্লিক করুন'}
                </span>
                <span className="font-mono tabular-nums">Grid: 20px Snap</span>
              </div>
              <svg
                ref={svgRef}
                viewBox="0 0 600 360"
                className={`w-full h-[380px] bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 select-none touch-none ${
                  wireMode ? 'cursor-crosshair' : 'cursor-default'
                }`}
                onPointerDown={handleCanvasClick}
                onPointerMove={handlePointerMove}
                onPointerUp={() => setDraggingId(null)}
                onPointerLeave={() => setDraggingId(null)}
              >
                <defs>
                  <pattern id="studio-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="600" height="360" fill="url(#studio-grid)" />

                {wires.map((w) => (
                  <g key={w.id}>
                    <line
                      x1={w.x1}
                      y1={w.y1}
                      x2={w.x2}
                      y2={w.y2}
                      stroke="#2563eb"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <circle cx={w.x1} cy={w.y1} r="2.5" fill="#2563eb" />
                    <circle cx={w.x2} cy={w.y2} r="2.5" fill="#2563eb" />
                  </g>
                ))}

                {wireStart && <circle cx={wireStart.x} cy={wireStart.y} r="5" fill="#f59e0b" />}

                {components.map((c) => (
                  <g
                    key={c.id}
                    onPointerDown={(e) => {
                      if (wireMode) return;
                      e.stopPropagation();
                      setSelectedId(c.id);
                      setDraggingId(c.id);
                    }}
                    className={wireMode ? '' : 'cursor-grab active:cursor-grabbing'}
                  >
                    {renderSchematicSymbol(c, c.id === selectedId)}
                  </g>
                ))}
              </svg>
            </div>
          </div>

          {/* Right: Properties & Saved Designs */}
          <div className="xl:col-span-4 space-y-5">
            {/* Design Metadata */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">Schematic Details</h2>
              <label className="block space-y-1">
                <span className="text-xs text-slate-500">Design Name</span>
                <input
                  type="text"
                  maxLength={120}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs text-slate-500">Level</span>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as 'beginner' | 'intermediate' | 'advanced')}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </label>
              <label className="block space-y-1">
                <span className="text-xs text-slate-500">Description</span>
                <textarea
                  rows={2}
                  maxLength={600}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </label>
            </div>

            {/* Selected Symbol Editor */}
            {selectedComp && (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                    Selected Part: {selectedComp.label}
                  </h2>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setComponents((prev) =>
                          prev.map((c) =>
                            c.id === selectedComp.id ? { ...c, rotation: (c.rotation + 90) % 360 } : c
                          )
                        )
                      }
                      className="p-1.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                      title="Rotate 90°"
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setComponents((prev) => prev.filter((c) => c.id !== selectedComp.id));
                        setSelectedId('');
                      }}
                      className="p-1.5 rounded-md bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400"
                      title="Delete component"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <label className="block space-y-1">
                    <span className="text-xs text-slate-500">Designator</span>
                    <input
                      type="text"
                      value={selectedComp.label}
                      onChange={(e) =>
                        setComponents((prev) =>
                          prev.map((c) => (c.id === selectedComp.id ? { ...c, label: e.target.value } : c))
                        )
                      }
                      className="w-full px-2.5 py-1.5 text-xs font-mono rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs text-slate-500">Value</span>
                    <input
                      type="text"
                      value={selectedComp.value}
                      onChange={(e) =>
                        setComponents((prev) =>
                          prev.map((c) => (c.id === selectedComp.id ? { ...c, value: e.target.value } : c))
                        )
                      }
                      className="w-full px-2.5 py-1.5 text-xs font-mono rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                    />
                  </label>
                </div>
              </div>
            )}

            {/* Saved Circuits List */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <FolderOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  Saved Designs ({savedCircuits.length})
                </h2>
                {wires.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setWires((prev) => prev.slice(0, -1))}
                    className="text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white"
                  >
                    Undo Wire
                  </button>
                )}
              </div>
              {savedCircuits.length === 0 ? (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  এখনও কোনো কাস্টম সার্কিট সংরক্ষিত হয়নি। উপরের &ldquo;Save Design&rdquo; বাটনে ক্লিক করে সংরক্ষণ করুন।
                </p>
              ) : (
                <div className="space-y-2 max-h-52 overflow-y-auto">
                  {savedCircuits.map((sc) => (
                    <div
                      key={sc.id}
                      className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2"
                    >
                      <button
                        type="button"
                        onClick={() => loadDesign(sc)}
                        className="text-left min-w-0 flex-1"
                      >
                        <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                          {sc.name}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {sc.difficulty} · {sc.components.length} parts
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => void deleteCircuitDesign(sc.id)}
                        className="p-1.5 text-slate-400 hover:text-red-500"
                        title="Delete saved circuit"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
