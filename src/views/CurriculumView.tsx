import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileText,
  Save,
  Wrench,
} from 'lucide-react';
import { ALL_LESSONS, ALL_MODULES } from '../data/curriculumPart3';
import { useAcademy } from '../context/AcademyContext';
import { SafeImage } from '../components/SafeImage';
import { SchematicDiagram } from '../components/SchematicDiagram';

export function CurriculumView() {
  const {
    language,
    selectedLessonId,
    openLesson,
    lessonStates,
    toggleLessonComplete,
    toggleLessonBookmark,
    saveLessonNote,
  } = useAcademy();

  const isEn = language === 'en';
  const [levelFilter, setLevelFilter] = useState<'All' | 'Beginner' | 'Intermediate' | 'Advanced'>('All');
  const [noteDraft, setNoteDraft] = useState('');
  const [noteSavedMsg, setNoteSavedMsg] = useState('');
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const activeLesson =
    ALL_LESSONS.find((l) => l.id === selectedLessonId) || ALL_LESSONS[0];
  const activeModule =
    ALL_MODULES.find((m) => m.id === activeLesson.moduleId) || ALL_MODULES[0];
  const currentLessonState = lessonStates[activeLesson.id];

  useEffect(() => {
    setNoteDraft(currentLessonState?.note || '');
    setNoteSavedMsg('');
    setQuizAnswers({});
  }, [activeLesson.id, currentLessonState?.note]);

  const currentIdx = ALL_LESSONS.findIndex((l) => l.id === activeLesson.id);
  const prevLesson = currentIdx > 0 ? ALL_LESSONS[currentIdx - 1] : null;
  const nextLesson = currentIdx < ALL_LESSONS.length - 1 ? ALL_LESSONS[currentIdx + 1] : null;

  const filteredModules = ALL_MODULES.filter(
    (m) => levelFilter === 'All' || m.level === levelFilter
  );

  const handleSaveNote = async () => {
    await saveLessonNote(activeLesson.id, activeLesson.moduleId, noteDraft);
    setNoteSavedMsg(isEn ? 'Note saved' : 'নোট সংরক্ষিত হয়েছে');
    setTimeout(() => setNoteSavedMsg(''), 2500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            {isEn
              ? 'Shahin_Tech · Complete 17-Module Curriculum · English & Bangla Technical Guide'
              : 'Shahin_Tech · Complete 17-Module Curriculum · সহজ বাংলা ও ইংরেজি টেকনিক্যাল টার্মস'}
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            {isEn
              ? 'Basic to Advanced Electronics Academy'
              : 'বেসিক টু অ্যাডভান্সড ইলেকট্রনিক্স একাডেমি'}
          </h1>
        </div>
        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevelFilter(lvl)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                levelFilter === lvl
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: 17-Module Syllabus Navigator */}
        <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 max-h-[820px] overflow-y-auto space-y-2">
          {filteredModules.map((mod) => {
            const isModActive = mod.id === activeModule.id;
            const modCompletedCount = mod.lessons.filter(
              (l) => lessonStates[l.id]?.completed
            ).length;
            return (
              <div
                key={mod.id}
                className={`rounded-lg border transition-colors ${
                  isModActive
                    ? 'border-blue-500 bg-blue-50/40 dark:bg-blue-950/20'
                    : 'border-slate-200/80 dark:border-slate-800 bg-transparent'
                }`}
              >
                <div className="p-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      Module {String(mod.number).padStart(2, '0')} · {mod.level}
                    </span>
                    <span className="font-mono tabular-nums">
                      {modCompletedCount}/{mod.lessons.length}
                    </span>
                  </div>
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                    {mod.titleEn}
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    {mod.titleBn}
                  </p>
                  <div className="mt-2.5 space-y-1">
                    {mod.lessons.map((les) => {
                      const active = les.id === activeLesson.id;
                      const done = Boolean(lessonStates[les.id]?.completed);
                      const bm = Boolean(lessonStates[les.id]?.bookmarked);
                      return (
                        <button
                          key={les.id}
                          type="button"
                          onClick={() => openLesson(les.id)}
                          className={`w-full text-left px-2.5 py-2 rounded-md text-xs flex items-center justify-between gap-2 transition-colors ${
                            active
                              ? 'bg-blue-600 text-white font-semibold'
                              : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          <span className="truncate">{isEn ? les.titleEn : les.titleBn}</span>
                          <span className="flex items-center gap-1 shrink-0">
                            {bm && <Bookmark className="w-3 h-3" />}
                            {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </aside>

        {/* Right: 12-Part Structured Lesson Reader */}
        <article className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          {/* Module Visual Header */}
          <div className="relative h-52 overflow-hidden bg-slate-900">
            <SafeImage mediaKey={activeModule.imageKey} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-6 text-white">
              <p className="text-xs text-blue-300 font-medium">
                Module {String(activeModule.number).padStart(2, '0')} · {activeLesson.level} · {activeLesson.durationMin} min study
              </p>
              <h2 className="text-xl md:text-2xl font-bold mt-1">
                {isEn ? activeLesson.titleEn : activeLesson.titleBn}
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                {isEn ? activeLesson.titleBn : activeLesson.titleEn}
              </p>
            </div>
          </div>

          <div className="p-6 md:p-8 space-y-8">
            {/* Lesson Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void toggleLessonComplete(activeLesson.id, activeLesson.moduleId)}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    currentLessonState?.completed
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {currentLessonState?.completed ? 'Completed (সম্পন্ন)' : 'Mark as Complete'}
                </button>
                <button
                  type="button"
                  onClick={() => void toggleLessonBookmark(activeLesson.id, activeLesson.moduleId)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  {currentLessonState?.bookmarked ? (
                    <BookmarkCheck className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  ) : (
                    <Bookmark className="w-4 h-4" />
                  )}
                  {currentLessonState?.bookmarked ? 'Bookmarked' : 'Bookmark'}
                </button>
              </div>
              <div className="flex items-center gap-2">
                {prevLesson && (
                  <button
                    type="button"
                    onClick={() => openLesson(prevLesson.id)}
                    className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Prev
                  </button>
                )}
                {nextLesson && (
                  <button
                    type="button"
                    onClick={() => openLesson(nextLesson.id)}
                    className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Module Topics Checklist */}
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-4">
              <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                Module {String(activeModule.number).padStart(2, '0')} Syllabus Coverage
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {activeModule.topicsChecklist.join('  ·  ')}
              </p>
            </div>

            {/* 1. Definition (EN + BN) */}
            <section className="space-y-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {isEn ? '01. Definition' : '01. সংজ্ঞা (Definition)'}
              </h3>
              <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                {isEn ? activeLesson.definitionEn : activeLesson.definitionBn}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 italic leading-relaxed">
                {isEn
                  ? `Bangla Explanation: ${activeLesson.definitionBn}`
                  : `English Technical Definition: ${activeLesson.definitionEn}`}
              </p>
            </section>

            {/* 2. Basic Concept */}
            <section className="space-y-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                02. সহজ মূল ধারণা (Basic Concept)
              </h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {activeLesson.basicConcept}
              </p>
            </section>

            {/* 3. Detailed Explanation */}
            <section className="space-y-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                03. বিস্তারিত আলোচনা (Detailed Explanation)
              </h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                {activeLesson.detailedExplanation}
              </p>
            </section>

            {/* 4. Working Principle */}
            <section className="space-y-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                04. কার্যনীতি — কেন ও কীভাবে কাজ করে (Working Principle)
              </h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {activeLesson.workingPrinciple}
              </p>
            </section>

            {/* 5. Accurate Circuit Diagram */}
            <section className="space-y-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                05. সার্কিট ডায়াগ্রাম (Circuit Schematic)
              </h3>
              <SchematicDiagram
                kind={activeLesson.schematic}
                caption={activeLesson.schematicCaption}
              />
            </section>

            {/* 6. Formula */}
            {activeLesson.formula && (
              <section className="space-y-3">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  06. গাণিতিক সূত্র (Mathematical Formula)
                </h3>
                <div className="rounded-xl bg-slate-900 dark:bg-slate-950 text-blue-300 p-4 font-mono text-sm md:text-base overflow-x-auto">
                  {activeLesson.formula.expression}
                </div>
                <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400 list-disc list-inside">
                  {activeLesson.formula.variables.map((v, i) => (
                    <li key={i}>{v}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* 7. Practical Example */}
            <section className="space-y-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                07. বাস্তব গাণিতিক উদাহরণ (Practical Example)
              </h3>
              <div className="rounded-xl bg-blue-50/70 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900 p-4 text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                {activeLesson.practicalExample}
              </div>
            </section>

            {/* 8. Real-World Applications */}
            <section className="space-y-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                08. বাস্তব প্রয়োগ (Real-World Applications)
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc list-inside">
                {activeLesson.realWorldApplications.map((app, i) => (
                  <li key={i}>{app}</li>
                ))}
              </ul>
            </section>

            {/* 9 & 10. Common Mistakes & Troubleshooting */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section className="rounded-xl border border-amber-200 dark:border-amber-900/70 bg-amber-50/50 dark:bg-amber-950/20 p-5 space-y-2">
                <h3 className="text-sm font-bold text-amber-900 dark:text-amber-300 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  09. সাধারণ ভুলসমূহ (Common Mistakes)
                </h3>
                <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc list-inside leading-relaxed">
                  {activeLesson.commonMistakes.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </section>

              <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 p-5 space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  10. ট্রাবলশুটিং (Troubleshooting)
                </h3>
                <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc list-inside leading-relaxed">
                  {activeLesson.troubleshooting.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
              </section>
            </div>

            {/* 11. Revision Notes & Key Terms */}
            <section className="space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                11. রিভিশন নোট ও গুরুত্বপূর্ণ পরিভাষা (Revision Notes)
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc list-inside">
                {activeLesson.revisionNotes.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {activeLesson.keyTerms.map((kt) => (
                  <div
                    key={kt.term}
                    className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 text-xs"
                  >
                    <div className="font-semibold text-slate-900 dark:text-white">{kt.term}</div>
                    <div className="text-slate-600 dark:text-slate-400 mt-0.5">{kt.meaningBn}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* 12. Lesson Mini Quiz */}
            <section className="rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                12. লেসন কুইজ (Quick Self-Check)
              </h3>
              {activeLesson.miniQuiz.map((q, qIdx) => {
                const picked = quizAnswers[qIdx];
                const answered = picked !== undefined;
                return (
                  <div key={qIdx} className="space-y-2.5">
                    <p className="text-sm font-medium text-slate-900 dark:text-white">
                      Q{qIdx + 1}. {q.question}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, oIdx) => {
                        const isPicked = picked === oIdx;
                        const isCorrect = oIdx === q.correctIndex;
                        let style =
                          'border-slate-200 dark:border-slate-700 hover:border-blue-500 text-slate-800 dark:text-slate-200';
                        if (answered) {
                          if (isCorrect)
                            style =
                              'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200 font-semibold';
                          else if (isPicked)
                            style =
                              'border-red-500 bg-red-50 dark:bg-red-950/30 text-red-900 dark:text-red-200';
                        }
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() => setQuizAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                            className={`text-left px-3 py-2.5 text-xs rounded-lg border transition-colors ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-950 p-3 rounded-lg">
                        <strong>ব্যাখ্যা:</strong> {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </section>

            {/* Personal Study Notes */}
            <section className="rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  আমার ব্যক্তিগত নোট (Personal Study Notes)
                </h3>
                {noteSavedMsg && (
                  <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    {noteSavedMsg}
                  </span>
                )}
              </div>
              <textarea
                rows={3}
                maxLength={3000}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="এই লেসন থেকে আপনার গুরুত্বপূর্ণ পয়েন্ট বা প্রশ্ন এখানে লিখে সংরক্ষণ করুন..."
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400 font-mono tabular-nums">
                  {noteDraft.length}/3000
                </span>
                <button
                  type="button"
                  onClick={() => void handleSaveNote()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-blue-600 text-white hover:opacity-90"
                >
                  <Save className="w-3.5 h-3.5" />
                  Save Note
                </button>
              </div>
            </section>

            {/* Verified Technical Reference */}
            <p className="text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-800">
              Technical Reference: {activeLesson.referenceSource}
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
