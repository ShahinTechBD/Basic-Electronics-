import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Gauge,
  ShieldAlert,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import {
  MEASUREMENT_INSTRUMENTS,
  SAFETY_ACADEMY_TOPICS,
  TROUBLESHOOTING_CASES,
} from '../data/projectsAndRepair';
import { useAcademy } from '../context/AcademyContext';
import { SafeImage } from '../components/SafeImage';
import { SchematicDiagram } from '../components/SchematicDiagram';

interface Props {
  initialTab?: 'instruments' | 'workshop-pcb' | 'troubleshooting' | 'safety';
}

export function WorkshopPcbRepairView({ initialTab = 'instruments' }: Props) {
  const { language, safetyAcknowledged, acknowledgeSafety, openLesson } = useAcademy();
  const isEn = language === 'en';
  const [tab, setTab] = useState<'instruments' | 'workshop-pcb' | 'troubleshooting' | 'safety'>(initialTab);
  const [selectedInstId, setSelectedInstId] = useState(MEASUREMENT_INSTRUMENTS[0].id);
  const [selectedFaultId, setSelectedFaultId] = useState(TROUBLESHOOTING_CASES[0].id);
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  const activeInst =
    MEASUREMENT_INSTRUMENTS.find((i) => i.id === selectedInstId) || MEASUREMENT_INSTRUMENTS[0];
  const activeFault =
    TROUBLESHOOTING_CASES.find((f) => f.id === selectedFaultId) || TROUBLESHOOTING_CASES[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            Shahin_Tech · Practical Training Center · Instruments, PCB Engineering, Repair & Safety
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            {isEn
              ? 'Practical Workshop, PCB Engineering, Troubleshooting & Safety'
              : 'প্র্যাকটিক্যাল ওয়ার্কশপ, পিসিবি, ট্রাবলশুটিং ও সেফটি একাডেমি'}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          {(
            [
              ['instruments', 'Measurement Instruments'],
              ['workshop-pcb', 'Workshop & PCB Design'],
              ['troubleshooting', 'Troubleshooting Lab'],
              ['safety', 'Electrical Safety'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                tab === id
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: MEASUREMENT INSTRUMENTS */}
      {tab === 'instruments' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 space-y-2">
            {MEASUREMENT_INSTRUMENTS.map((inst) => (
              <button
                key={inst.id}
                type="button"
                onClick={() => setSelectedInstId(inst.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition-colors ${
                  inst.id === activeInst.id
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white hover:border-blue-500'
                }`}
              >
                <div className="text-sm font-bold">{inst.nameEn}</div>
                <div
                  className={`text-xs mt-0.5 ${
                    inst.id === activeInst.id ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {inst.nameBn}
                </div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            <div className="h-48 bg-slate-900 relative">
              <SafeImage mediaKey="instruments" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                <p className="text-xs text-blue-300 font-medium">Electronics Measurement Instrument</p>
                <h2 className="text-xl font-bold mt-0.5">{activeInst.nameEn}</h2>
                <p className="text-xs text-slate-300">{activeInst.nameBn}</p>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {activeInst.purposeBn}
              </p>

              <section className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Gauge className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  Controls & Ports Identification
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeInst.controlsAndPorts.map((cp) => (
                    <div
                      key={cp.label}
                      className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
                    >
                      <div className="text-xs font-bold text-slate-900 dark:text-white font-mono">
                        {cp.label}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{cp.functionBn}</p>
                    </div>
                  ))}
                </div>
              </section>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                <div className="space-y-2">
                  <h4 className="font-bold text-slate-900 dark:text-white">Display & Ranges</h4>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{activeInst.displayReading}</p>
                  <ul className="list-disc list-inside text-slate-600 dark:text-slate-400 font-mono space-y-1">
                    {activeInst.measurementRanges.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-bold text-slate-900 dark:text-white">Probe Connections & Usage</h4>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{activeInst.probeConnections}</p>
                  <ul className="list-disc list-inside text-slate-600 dark:text-slate-400 space-y-1">
                    {activeInst.correctUsage.map((u, i) => (
                      <li key={i}>{u}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-xl bg-blue-50/70 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900 p-4 text-xs text-slate-800 dark:text-slate-200">
                <strong className="block mb-1 text-blue-700 dark:text-blue-400">
                  Practical Exercise (হাতে-কলমে অনুশীলন):
                </strong>
                {activeInst.practicalExercise}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-xl border border-amber-200 dark:border-amber-900 bg-amber-50/50 dark:bg-amber-950/20 space-y-1">
                  <div className="font-bold text-amber-900 dark:text-amber-300">Common Errors</div>
                  <ul className="list-disc list-inside text-slate-700 dark:text-slate-300 space-y-1">
                    {activeInst.commonErrors.map((e, i) => (
                      <li key={i}>{e}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 rounded-xl border border-red-200 dark:border-red-900 bg-red-50/50 dark:bg-red-950/20 space-y-1">
                  <div className="font-bold text-red-900 dark:text-red-300">Safety Precautions</div>
                  <ul className="list-disc list-inside text-slate-700 dark:text-slate-300 space-y-1">
                    {activeInst.safetyPrecautions.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PRACTICAL WORKSHOP & PCB DESIGN */}
      {tab === 'workshop-pcb' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
              <div className="h-52 bg-slate-900">
                <SafeImage mediaKey="pcbRepair" className="w-full h-full object-cover" />
              </div>
              <div className="p-6 space-y-4">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Practical Electronics Workshop (সোল্ডারিং ও SMD রিওয়ার্ক)
                </h2>
                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc list-inside">
                  <li><strong>Breadboard Prototyping:</strong> লাল (+) ও নীল (−) পাওয়ার রেল এবং মাঝখানের DIP IC গ্যাপ সঠিকভাবে ব্যবহার করুন।</li>
                  <li><strong>Through-Hole Soldering:</strong> 320°C তাপমাত্রা, ২ সেকেন্ড প্যাড+পিন হিটিং, মসৃণ চকচকে অবতল জয়েন্ট।</li>
                  <li><strong>Desoldering & SMD Rework:</strong> Solder Wick + Flux এবং Hot Air 350°C–380°C (Kapton টেপ প্রোটেকশনসহ)।</li>
                  <li><strong>Inspection & Track Tracing:</strong> IPA 99% ক্লিনিং, ম্যাগনিফায়ার চেক এবং কন্টিনিউটি ট্র্যাক ট্রেসিং।</li>
                </ul>
                <button
                  type="button"
                  onClick={() => openLesson('m14-l1')}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Open Full Module 14 Lesson
                </button>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Cpu className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                PCB Design & Engineering (KiCad & Gerber Workflow)
              </h2>
              <SchematicDiagram
                kind="pcb-stackup"
                compact
                caption="Double-Sided FR-4 PCB Stackup (Soldermask, Copper Layers, Core & Plated Via)"
              />
              <ol className="space-y-2 text-xs text-slate-700 dark:text-slate-300 list-decimal list-inside leading-relaxed">
                <li><strong>Schematic & ERC:</strong> KiCad-এ নেট লেবেল ও পাওয়ার ফ্ল্যাগসহ স্কিম্যাটিক আঁকা।</li>
                <li><strong>Footprints (THT vs SMD):</strong> 0805/0603 SMD, TO-220, SOIC-8 ফুটপ্রিন্ট নির্ভুলভাবে যুক্ত করা।</li>
                <li><strong>Layout, Ground Plane & Power Routing:</strong> নিচে অবিচ্ছিন্ন GND Plane, চওড়া পাওয়ার ট্র্যাক (1A ≈ 0.5mm, 3A ≈ 1.8mm), 45° কোণ ও IC-র পাশে 0.1µF ডিকাপলিং।</li>
                <li><strong>DRC & Gerber Export:</strong> Design Rule Check পাস করে Gerber (.gtl, .gbl, .gts, .gto) ও Excellon Drill (.drl) ফাইল ফ্যাক্টরিতে পাঠানো।</li>
              </ol>
              <button
                type="button"
                onClick={() => openLesson('m15-l1')}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-blue-600 text-white hover:opacity-90"
              >
                Open Full Module 15 PCB Engineering Lesson
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: TROUBLESHOOTING & REPAIR ACADEMY */}
      {tab === 'troubleshooting' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 space-y-2.5">
            {TROUBLESHOOTING_CASES.map((fault) => {
              const isAct = fault.id === activeFault.id;
              return (
                <button
                  key={fault.id}
                  type="button"
                  onClick={() => setSelectedFaultId(fault.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors ${
                    isAct
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white hover:border-blue-500'
                  }`}
                >
                  <div className={`text-xs ${isAct ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>
                    {fault.severity}
                  </div>
                  <div className="text-sm font-bold mt-0.5">{fault.titleBn}</div>
                  <div className={`text-xs mt-0.5 ${isAct ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>
                    {fault.titleEn}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-6">
            <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
              <p className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                Systematic 8-Step Fault Diagnosis · {activeFault.severity}
              </p>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                {activeFault.titleBn}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{activeFault.titleEn}</p>
            </div>

            <div className="rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 p-4 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
              <div className="text-xs space-y-1">
                <div className="font-bold text-red-900 dark:text-red-300">
                  3. Safety Precautions (নিরাপত্তা সতর্কতা)
                </div>
                <ul className="list-disc list-inside text-red-900/90 dark:text-red-200/90">
                  {activeFault.safetyPrecautions.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
              <div className="space-y-2">
                <h3 className="font-bold text-slate-900 dark:text-white">1. Symptoms (লক্ষণসমূহ)</h3>
                <ul className="list-disc list-inside space-y-1 text-slate-700 dark:text-slate-300">
                  {activeFault.symptoms.map((x, i) => <li key={i}>{x}</li>)}
                </ul>
              </div>
              <div className="space-y-2">
                <h3 className="font-bold text-slate-900 dark:text-white">2. Possible Causes (সম্ভাব্য কারণ)</h3>
                <ul className="list-disc list-inside space-y-1 text-slate-700 dark:text-slate-300">
                  {activeFault.possibleCauses.map((x, i) => <li key={i}>{x}</li>)}
                </ul>
              </div>
              <div className="space-y-2">
                <h3 className="font-bold text-slate-900 dark:text-white">4. Testing Strategy (টেস্টিং কৌশল)</h3>
                <ul className="list-disc list-inside space-y-1 text-slate-700 dark:text-slate-300">
                  {activeFault.testingStrategy.map((x, i) => <li key={i}>{x}</li>)}
                </ul>
              </div>
              <div className="space-y-2">
                <h3 className="font-bold text-slate-900 dark:text-white">5. Expected Measurements (প্রত্যাশিত মান)</h3>
                <ul className="list-disc list-inside space-y-1 text-slate-700 dark:text-slate-300 font-mono">
                  {activeFault.expectedMeasurements.map((x, i) => <li key={i}>{x}</li>)}
                </ul>
              </div>
            </div>

            {/* Interactive Diagnostic Checklist */}
            <section className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Wrench className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                6. Interactive Diagnostic Steps (চেক করে অনুশীলন করুন)
              </h3>
              <div className="space-y-2">
                {activeFault.diagnosticSteps.map((step, i) => {
                  const key = `${activeFault.id}-${i}`;
                  const done = Boolean(checkedSteps[key]);
                  return (
                    <label
                      key={key}
                      className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer text-xs transition-colors ${
                        done
                          ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-900 text-slate-600 dark:text-slate-300'
                          : 'border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={done}
                        onChange={() => setCheckedSteps((prev) => ({ ...prev, [key]: !prev[key] }))}
                        className="mt-0.5 accent-emerald-600"
                      />
                      <span>{step}</span>
                    </label>
                  );
                })}
              </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs pt-2 border-t border-slate-200 dark:border-slate-800">
              <div className="space-y-1.5">
                <h3 className="font-bold text-slate-900 dark:text-white">7. Repair Procedure (মেরামত পদ্ধতি)</h3>
                <ul className="list-disc list-inside text-slate-700 dark:text-slate-300 space-y-1">
                  {activeFault.repairProcedure.map((r, i) => <li key={i}>{r}</li>)}
                </ul>
              </div>
              <div className="space-y-1.5">
                <h3 className="font-bold text-emerald-700 dark:text-emerald-400">8. Final Verification (চূড়ান্ত যাচাই)</h3>
                <ul className="list-disc list-inside text-slate-700 dark:text-slate-300 space-y-1">
                  {activeFault.finalVerification.map((v, i) => <li key={i}>{v}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: ELECTRICAL SAFETY ACADEMY */}
      {tab === 'safety' && (
        <div className="space-y-6">
          <div className="rounded-xl bg-slate-900 text-white p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border border-slate-800">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold">
                <ShieldAlert className="w-4 h-4" />
                Mandatory Before Practical Lab Work
              </div>
              <h2 className="text-xl font-bold">ইলেকট্রিক্যাল সেফটি একাডেমি (Electrical Safety First)</h2>
              <p className="text-sm text-slate-300 max-w-2xl">
                নতুন শিক্ষার্থীদের কখনোই খোলা 220V AC মেইনস নিয়ে পরীক্ষা করা উচিত নয়। সর্বদা আইসোলেটেড, কারেন্ট-লিমিটেড লো-ভোল্টেজ (5V–12V DC) সাপ্লাই ব্যবহার করুন।
              </p>
            </div>
            <button
              type="button"
              onClick={() => void acknowledgeSafety()}
              disabled={safetyAcknowledged}
              className={`inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold rounded-lg shrink-0 whitespace-nowrap transition-colors ${
                safetyAcknowledged
                  ? 'bg-emerald-600/20 border border-emerald-500 text-emerald-300 cursor-default'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              {safetyAcknowledged ? (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  Safety Pledge Acknowledged
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  আমি সব নিরাপত্তা নিয়ম বুঝেছি ও মানবো
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SAFETY_ACADEMY_TOPICS.map((topic) => (
              <div
                key={topic.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-slate-500 dark:text-slate-400">
                    {topic.titleEn}
                  </span>
                  <span
                    className={`font-bold ${
                      topic.priority === 'Critical'
                        ? 'text-red-600 dark:text-red-400'
                        : 'text-blue-600 dark:text-blue-400'
                    }`}
                  >
                    {topic.priority}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {topic.titleBn}
                </h3>
                <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300 list-disc list-inside leading-relaxed">
                  {topic.rulesBn.map((rule, idx) => (
                    <li key={idx}>{rule}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
