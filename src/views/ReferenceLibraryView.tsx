import { useMemo, useState } from 'react';
import { ArrowLeftRight, BookMarked, Cpu, Search } from 'lucide-react';
import {
  COMPONENT_ENCYCLOPEDIA,
  ELECTRONICS_DICTIONARY,
  FORMULA_HANDBOOK,
  STANDARD_E12_VALUES,
} from '../data/componentsAndReference';
import { SafeImage } from '../components/SafeImage';
import { useAcademy } from '../context/AcademyContext';

interface Props {
  initialTab?: 'components' | 'dictionary' | 'formulas' | 'symbols' | 'converter';
}

const UNIT_GROUPS = {
  voltage: { label: 'Voltage (V)', units: [{ k: 'µV', mult: 1e-6 }, { k: 'mV', mult: 1e-3 }, { k: 'V', mult: 1 }, { k: 'kV', mult: 1e3 }] },
  current: { label: 'Current (A)', units: [{ k: 'µA', mult: 1e-6 }, { k: 'mA', mult: 1e-3 }, { k: 'A', mult: 1 }] },
  resistance: { label: 'Resistance (Ω)', units: [{ k: 'mΩ', mult: 1e-3 }, { k: 'Ω', mult: 1 }, { k: 'kΩ', mult: 1e3 }, { k: 'MΩ', mult: 1e6 }] },
  capacitance: { label: 'Capacitance (F)', units: [{ k: 'pF', mult: 1e-12 }, { k: 'nF', mult: 1e-9 }, { k: 'µF', mult: 1e-6 }, { k: 'mF', mult: 1e-3 }, { k: 'F', mult: 1 }] },
  inductance: { label: 'Inductance (H)', units: [{ k: 'nH', mult: 1e-9 }, { k: 'µH', mult: 1e-6 }, { k: 'mH', mult: 1e-3 }, { k: 'H', mult: 1 }] },
  frequency: { label: 'Frequency (Hz)', units: [{ k: 'Hz', mult: 1 }, { k: 'kHz', mult: 1e3 }, { k: 'MHz', mult: 1e6 }, { k: 'GHz', mult: 1e9 }] },
};

const CIRCUIT_SYMBOLS = [
  { name: 'Resistor (Fixed)', descBn: 'কারেন্ট লিমিটিং ও ভোল্টেজ ডিভাইডার', path: 'M 10 30 L 24 30 L 29 18 L 37 42 L 45 18 L 53 42 L 61 18 L 66 30 L 80 30' },
  { name: 'Capacitor (Non-Pol)', descBn: 'চার্জ সঞ্চয়, DC ব্লক ও AC পাস', path: 'M 10 30 L 40 30 M 40 14 L 40 46 M 50 14 L 50 46 M 50 30 L 80 30' },
  { name: 'Inductor (Coil)', descBn: 'চৌম্বক ক্ষেত্রে শক্তি সঞ্চয় ও চোক', path: 'M 10 30 L 22 30 A 6 6 0 0 1 34 30 A 6 6 0 0 1 46 30 A 6 6 0 0 1 58 30 A 6 6 0 0 1 70 30 L 80 30' },
  { name: 'Rectifier Diode', descBn: 'একমুখী কারেন্ট প্রবাহ (Anode → Cathode)', path: 'M 10 30 L 34 30 M 34 16 L 34 44 L 56 30 Z M 56 16 L 56 44 M 56 30 L 80 30' },
  { name: 'Zener Diode', descBn: 'রিভার্স ব্রেকডাউন ভোল্টেজ রেগুলেশন', path: 'M 10 30 L 34 30 M 34 16 L 34 44 L 56 30 Z M 50 14 L 56 18 L 56 42 L 62 46 M 56 30 L 80 30' },
  { name: 'Ground (GND)', descBn: 'সার্কিটের 0V রেফারেন্স বিন্দু', path: 'M 45 10 L 45 30 M 26 30 L 64 30 M 33 38 L 57 38 M 40 46 L 50 46' },
  { name: 'SPST Switch', descBn: 'সার্কিট খোলা বা বন্ধ করা', path: 'M 10 34 L 30 34 L 56 18 M 58 34 L 80 34' },
  { name: 'Fuse', descBn: 'ওভারকারেন্ট সুরক্ষা (বেশি কারেন্টে গলে যায়)', path: 'M 10 30 L 24 30 M 24 20 L 66 20 L 66 40 L 24 40 Z M 24 30 L 66 30 M 66 30 L 80 30' },
];

export function ReferenceLibraryView({ initialTab = 'components' }: Props) {
  const { language } = useAcademy();
  const isEn = language === 'en';
  const [tab, setTab] = useState<'components' | 'dictionary' | 'formulas' | 'symbols' | 'converter'>(initialTab);
  const [queryText, setQueryText] = useState('');
  const [catFilter, setCatFilter] = useState<string>('All');

  // Unit converter state
  const [unitGroup, setUnitGroup] = useState<keyof typeof UNIT_GROUPS>('capacitance');
  const [unitVal, setUnitVal] = useState('100');
  const [fromUnit, setFromUnit] = useState('nF');

  const q = queryText.trim().toLowerCase();

  const filteredComponents = useMemo(
    () =>
      COMPONENT_ENCYCLOPEDIA.filter((c) => {
        const matchCat = catFilter === 'All' || c.category === catFilter;
        const matchQ =
          !q ||
          c.name.toLowerCase().includes(q) ||
          c.summaryBn.toLowerCase().includes(q) ||
          c.datasheetRef.toLowerCase().includes(q);
        return matchCat && matchQ;
      }),
    [catFilter, q]
  );

  const filteredDict = useMemo(
    () =>
      ELECTRONICS_DICTIONARY.filter(
        (d) =>
          !q ||
          d.term.toLowerCase().includes(q) ||
          d.definitionBn.toLowerCase().includes(q) ||
          d.definitionEn.toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredFormulas = useMemo(
    () =>
      FORMULA_HANDBOOK.filter(
        (f) =>
          !q ||
          f.name.toLowerCase().includes(q) ||
          f.formula.toLowerCase().includes(q) ||
          f.noteBn.toLowerCase().includes(q)
      ),
    [q]
  );

  const activeUnitGroup = UNIT_GROUPS[unitGroup];
  const activeFromMult =
    activeUnitGroup.units.find((u) => u.k === fromUnit)?.mult ?? activeUnitGroup.units[0].mult;
  const numericUnitVal = parseFloat(unitVal) || 0;
  const baseValue = numericUnitVal * activeFromMult;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            Shahin_Tech · Verified Datasheets & Technical Reference Library
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            {isEn
              ? 'Component Encyclopedia & Reference Library'
              : 'কম্পোনেন্ট এনসাইক্লোপিডিয়া ও রেফারেন্স লাইব্রেরি'}
          </h1>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            placeholder={
              isEn
                ? 'Search components, pinouts or formulas...'
                : 'কম্পোনেন্ট, পিনআউট বা সূত্র খুঁজুন...'
            }
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-fit">
        {(
          [
            ['components', 'Components & Pinouts'],
            ['formulas', 'Formula Handbook'],
            ['dictionary', 'Dictionary (BN/EN)'],
            ['symbols', 'Circuit Symbols'],
            ['converter', 'Unit Converter & E12'],
          ] as const
        ).map(([k, lbl]) => (
          <button
            key={k}
            type="button"
            onClick={() => setTab(k)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              tab === k
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      {/* TAB 1: COMPONENTS & VERIFIED PINOUTS */}
      {tab === 'components' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="h-44 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 relative">
              <SafeImage mediaKey="passive" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent flex items-end p-4">
                <p className="text-xs text-white font-medium">Passive Components: Resistors, Capacitors, Inductors</p>
              </div>
            </div>
            <div className="h-44 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 relative">
              <SafeImage mediaKey="semiconductor" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent flex items-end p-4">
                <p className="text-xs text-white font-medium">Semiconductors: MOSFETs, BJTs, NE555, Diodes & Regulators</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {['All', 'Passive', 'Semiconductor', 'Transistor/MOSFET', 'IC', 'Electromechanical'].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCatFilter(c)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap ${
                  catFilter === c
                    ? 'bg-blue-600 text-white'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredComponents.map((comp) => (
              <div
                key={comp.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4"
              >
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {comp.category} · {comp.packageType}
                  </p>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white mt-0.5 flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                    {comp.name}
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                    {comp.summaryBn}
                  </p>
                </div>

                <div className="space-y-1.5 text-xs border-t border-slate-200 dark:border-slate-800 pt-3">
                  {comp.keySpecs.map((sp) => (
                    <div key={sp.label} className="flex justify-between gap-3">
                      <span className="text-slate-500 dark:text-slate-400">{sp.label}</span>
                      <span className="font-mono tabular-nums font-medium text-slate-900 dark:text-slate-100 text-right">
                        {sp.value}
                      </span>
                    </div>
                  ))}
                </div>

                {comp.pinout && (
                  <div className="rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 space-y-1.5">
                    <div className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                      Verified Pinout Configuration
                    </div>
                    {comp.pinout.map((p) => (
                      <div key={p.pin} className="text-xs flex flex-wrap justify-between gap-2">
                        <span className="font-mono font-semibold text-blue-700 dark:text-blue-400">
                          {p.pin}: {p.name}
                        </span>
                        <span className="text-slate-600 dark:text-slate-400">{p.role}</span>
                      </div>
                    ))}
                  </div>
                )}

                <p className="text-xs text-slate-600 dark:text-slate-300">
                  <strong>Testing Tip:</strong> {comp.testingTipBn}
                </p>
                <p className="text-[11px] text-slate-400">Ref: {comp.datasheetRef}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: FORMULA HANDBOOK */}
      {tab === 'formulas' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold">Topic & Formula Name</th>
                  <th className="px-4 py-3 text-left font-semibold">Mathematical Equation</th>
                  <th className="px-4 py-3 text-left font-semibold">ব্যবহার (Bangla Note)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {filteredFormulas.map((f) => (
                  <tr key={f.name} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-900 dark:text-white text-xs">{f.name}</div>
                      <div className="text-[11px] text-slate-500">{f.category}</div>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-blue-700 dark:text-blue-400">
                      {f.formula}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-300">{f.noteBn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: DICTIONARY */}
      {tab === 'dictionary' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredDict.map((item) => (
            <div
              key={item.term}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-1.5"
            >
              <div className="text-xs text-slate-500 dark:text-slate-400">{item.category}</div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BookMarked className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                {item.term}
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {item.definitionBn}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 italic">{item.definitionEn}</p>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: CIRCUIT SYMBOLS */}
      {tab === 'symbols' && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {CIRCUIT_SYMBOLS.map((sym) => (
            <div
              key={sym.name}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col items-center text-center space-y-2"
            >
              <svg viewBox="0 0 90 60" className="w-24 h-16 text-slate-900 dark:text-blue-400">
                <path
                  d={sym.path}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="text-xs font-bold text-slate-900 dark:text-white">{sym.name}</div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">{sym.descBn}</p>
            </div>
          ))}
        </div>
      )}

      {/* TAB 5: UNIT CONVERTER & E12 VALUES */}
      {tab === 'converter' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ArrowLeftRight className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              Engineering Unit Converter
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select
                value={unitGroup}
                onChange={(e) => {
                  const g = e.target.value as keyof typeof UNIT_GROUPS;
                  setUnitGroup(g);
                  setFromUnit(UNIT_GROUPS[g].units[0].k);
                }}
                className="px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
              >
                {Object.entries(UNIT_GROUPS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.label}
                  </option>
                ))}
              </select>
              <input
                type="number"
                step="any"
                value={unitVal}
                onChange={(e) => setUnitVal(e.target.value)}
                className="px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
              />
              <select
                value={fromUnit}
                onChange={(e) => setFromUnit(e.target.value)}
                className="px-3 py-2 text-xs font-mono rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
              >
                {activeUnitGroup.units.map((u) => (
                  <option key={u.k} value={u.k}>
                    {u.k}
                  </option>
                ))}
              </select>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg">
              {activeUnitGroup.units.map((u) => {
                const converted = baseValue / u.mult;
                return (
                  <div key={u.k} className="px-4 py-2.5 flex justify-between text-xs font-mono tabular-nums">
                    <span className="text-slate-500">{u.k}</span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {Math.abs(converted) < 1e-4 || Math.abs(converted) > 1e8
                        ? converted.toExponential(4)
                        : Number(converted.toPrecision(7)).toString()}{' '}
                      {u.k}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Standard E12 Resistor & Capacitor Values (±10% / ±5%)
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              বাজারে সাধারণত এই ১২টি মূল সংখ্যার ১০ গুণিতক (×10, ×100, ×1k, ×10k, ×100k) মানের রেজিস্টর ও ক্যাপাসিটর সহজে পাওয়া যায়।
            </p>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 font-mono tabular-nums text-xs">
              {STANDARD_E12_VALUES.map((v) => (
                <div
                  key={v}
                  className="p-2.5 text-center rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-semibold text-slate-900 dark:text-white"
                >
                  {v}
                </div>
              ))}
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400 space-y-1 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div><strong>জনপ্রিয় রেজিস্টর:</strong> 100Ω, 220Ω, 330Ω, 470Ω, 1kΩ, 2.2kΩ, 4.7kΩ, 10kΩ, 47kΩ, 100kΩ, 1MΩ</div>
              <div><strong>জনপ্রিয় ক্যাপাসিটর:</strong> 22pF, 10nF (103), 100nF (104), 1µF, 10µF, 47µF, 100µF, 470µF, 1000µF, 2200µF</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
