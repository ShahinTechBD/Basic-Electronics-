import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Cpu, ShieldAlert, Wrench } from 'lucide-react';
import { PRACTICAL_PROJECTS } from '../data/projectsAndRepair';
import { SafeImage } from '../components/SafeImage';
import { SchematicDiagram } from '../components/SchematicDiagram';
import { useAcademy } from '../context/AcademyContext';

export function ProjectsView() {
  const { language } = useAcademy();
  const isEn = language === 'en';
  const [tierFilter, setTierFilter] = useState<'All' | 'Beginner' | 'Intermediate' | 'Advanced'>('All');
  const [selectedId, setSelectedId] = useState<string>(PRACTICAL_PROJECTS[0].id);
  const [pickedAnswer, setPickedAnswer] = useState<number | null>(null);

  const filtered = PRACTICAL_PROJECTS.filter(
    (p) => tierFilter === 'All' || p.tier === tierFilter
  );
  const active =
    PRACTICAL_PROJECTS.find((p) => p.id === selectedId) || filtered[0] || PRACTICAL_PROJECTS[0];

  const selectProject = (id: string) => {
    setSelectedId(id);
    setPickedAnswer(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            Shahin_Tech · Practical Project Laboratory · Beginner, Intermediate & Advanced Builds
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            {isEn ? 'Practical Project Laboratory' : 'প্র্যাকটিক্যাল প্রজেক্ট ল্যাবরেটরি'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {isEn
              ? 'Each build includes real photography, circuit schematic, BOM list, pinout configuration, wiring steps, testing, troubleshooting, and safety guidelines.'
              : 'প্রতিটি প্রজেক্টে বাস্তব ছবি, স্কিম্যাটিক, BOM তালিকা, পিন কনফিগারেশন, ওয়্যারিং, টেস্টিং, ট্রাবলশুটিং ও নিরাপত্তা নির্দেশিকা রয়েছে।'}
          </p>
        </div>
        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setTierFilter(tier)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                tierFilter === tier
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tier}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Project List */}
        <div className="lg:col-span-4 space-y-2.5">
          {filtered.map((proj) => {
            const isActive = proj.id === active.id;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => selectProject(proj.id)}
                className={`w-full text-left p-4 rounded-xl border transition-colors ${
                  isActive
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white hover:border-blue-500'
                }`}
              >
                <div
                  className={`text-xs ${
                    isActive ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {proj.tier} · {proj.safetyLevel}
                </div>
                <div className="text-sm font-bold mt-1">{isEn ? proj.titleEn : proj.titleBn}</div>
                <div
                  className={`text-xs mt-0.5 ${
                    isActive ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {isEn ? proj.titleBn : proj.titleEn}
                </div>
              </button>
            );
          })}
        </div>

        {/* Full Project Dossier */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 border-b border-slate-200 dark:border-slate-800">
            <div className="h-56 md:h-auto bg-slate-900">
              <SafeImage mediaKey={active.imageKey} className="w-full h-full object-cover" />
            </div>
            <div className="p-6 flex flex-col justify-center space-y-2">
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                {active.tier} Project · {active.voltageSpec}
              </p>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {isEn ? active.titleEn : active.titleBn}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isEn ? active.titleBn : active.titleEn}
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed pt-1">
                {active.summaryBn}
              </p>
            </div>
          </div>

          <div className="p-6 space-y-7">
            {/* Safety Notice */}
            <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 p-4 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="text-xs font-bold text-amber-900 dark:text-amber-300">
                  Safety Guidelines ({active.safetyLevel})
                </div>
                <ul className="text-xs text-amber-900/90 dark:text-amber-200/90 space-y-1 list-disc list-inside">
                  {active.safetyGuidelines.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Circuit Schematic */}
            <section className="space-y-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Circuit Schematic Diagram
              </h3>
              <SchematicDiagram kind={active.schematic} caption={`${active.titleEn} — Reference Schematic`} />
            </section>

            {/* Bill of Materials (BOM) */}
            <section className="space-y-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Cpu className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Component List & Specifications (BOM)
              </h3>
              <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-lg">
                <table className="w-full text-xs">
                  <thead className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400">
                    <tr>
                      <th className="px-3 py-2 text-left font-semibold">Component</th>
                      <th className="px-3 py-2 text-left font-semibold">Specification</th>
                      <th className="px-3 py-2 text-right font-semibold">Qty</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {active.components.map((c, i) => (
                      <tr key={i}>
                        <td className="px-3 py-2 font-medium text-slate-900 dark:text-white">{c.name}</td>
                        <td className="px-3 py-2 text-slate-600 dark:text-slate-300 font-mono">{c.spec}</td>
                        <td className="px-3 py-2 text-right text-slate-700 dark:text-slate-300 font-mono tabular-nums">{c.qty}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Pin Configuration & Wiring */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Pin Configuration
                </h3>
                <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc list-inside leading-relaxed">
                  {active.pinConfiguration.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </section>

              <section className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Wiring Instructions
                </h3>
                <ol className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-decimal list-inside leading-relaxed">
                  {active.wiringInstructions.map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ol>
              </section>
            </div>

            {/* Step-by-Step Construction & Working Principle */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Step-by-Step Construction
                </h3>
                <ol className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-decimal list-inside leading-relaxed">
                  {active.constructionSteps.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ol>
              </section>
              <section className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Working Principle (কার্যনীতি)
                </h3>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {active.workingPrinciple}
                </p>
              </section>
            </div>

            {/* Testing & Expected Output */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-slate-200 dark:border-slate-800">
              <section className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  Testing Method & Expected Output
                </h3>
                <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300 list-disc list-inside">
                  {active.testingMethod.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
                <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400 pt-1">
                  Expected Output: {active.expectedOutput}
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Wrench className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  Troubleshooting
                </h3>
                <div className="space-y-2">
                  {active.troubleshooting.map((tr, i) => (
                    <div key={i} className="text-xs p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                      <div className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        {tr.issue}
                      </div>
                      <p className="text-slate-600 dark:text-slate-400 mt-1">{tr.fix}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Project Assessment */}
            <section className="rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Project Assessment Check
              </h3>
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                {active.assessmentQuestion.question}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {active.assessmentQuestion.options.map((opt, idx) => {
                  const answered = pickedAnswer !== null;
                  const isCorrect = idx === active.assessmentQuestion.correctIndex;
                  let cls = 'border-slate-200 dark:border-slate-700 hover:border-blue-500 text-slate-800 dark:text-slate-200';
                  if (answered) {
                    if (isCorrect) cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200 font-semibold';
                    else if (pickedAnswer === idx) cls = 'border-red-500 bg-red-50 dark:bg-red-950/30 text-red-900 dark:text-red-200';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setPickedAnswer(idx)}
                      className={`text-left px-3 py-2 text-xs rounded-lg border transition-colors ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {pickedAnswer !== null && (
                <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-950 p-3 rounded-lg">
                  <strong>ব্যাখ্যা:</strong> {active.assessmentQuestion.explanation}
                </p>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
