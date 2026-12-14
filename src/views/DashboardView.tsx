import {
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Cpu,
  FolderKanban,
  Play,
  ShieldAlert,
  Waypoints,
  Wrench,
  Zap,
} from 'lucide-react';
import { ALL_LESSONS, ALL_MODULES, LEARNING_PATHWAY } from '../data/curriculumPart3';
import { useAcademy } from '../context/AcademyContext';
import { SafeImage } from '../components/SafeImage';
import type { NavSection } from '../types/academy';

export function DashboardView() {
  const {
    language,
    displayName,
    lastLessonId,
    safetyAcknowledged,
    lessonStates,
    quizAttempts,
    savedCircuits,
    certificates,
    completionPercent,
    completedLessonsCount,
    totalLessonsCount,
    bestFinalExamScore,
    openLesson,
    setActiveSection,
  } = useAcademy();

  const isEn = language === 'en';
  const resumeLesson =
    ALL_LESSONS.find((l) => l.id === lastLessonId) || ALL_LESSONS[0];
  const resumeModule =
    ALL_MODULES.find((m) => m.id === resumeLesson.moduleId) || ALL_MODULES[0];

  const hubs: {
    section: NavSection;
    titleEn: string;
    titleBn: string;
    descEn: string;
    descBn: string;
    meta: string;
    icon: typeof BookOpen;
  }[] = [
    {
      section: 'pathway',
      titleEn: '12-Level Guided Pathway',
      titleBn: 'ধাপে ধাপে শেখার রোডম্যাপ',
      descEn: 'Step-by-step guided roadmap from absolute zero to advanced electronics engineering.',
      descBn: 'অ্যাবসোলিউট বিগিনার থেকে অ্যাডভান্সড ইঞ্জিনিয়ারিং পর্যন্ত ১২ ধাপের গাইডেড শেখার পথ।',
      meta: '12 Levels · Smart Resume',
      icon: Compass,
    },
    {
      section: 'curriculum',
      titleEn: '17-Module Electronics Course',
      titleBn: 'সম্পূর্ণ বেসিক টু অ্যাডভান্সড কোর্স',
      descEn: 'Structured lessons with definitions, principles, schematics, formulas, worked examples, and mini-quizzes.',
      descBn: 'প্রতিটি টপিকে সংজ্ঞা, মূলনীতি, সার্কিট ডায়াগ্রাম, ফর্মুলা, বাস্তব উদাহরণ ও মিনি-কুইজ।',
      meta: `${ALL_MODULES.length} Modules · ${totalLessonsCount} Lessons`,
      icon: BookOpen,
    },
    {
      section: 'simulator',
      titleEn: 'Virtual Electronics Lab',
      titleBn: 'ভার্চুয়াল সার্কিট সিমুলেটর',
      descEn: 'Safe interactive circuit lab with real MNA circuit solver, digital multimeter, and oscilloscope.',
      descBn: 'রিয়েল সার্কিট সলভার, ডিজিটাল মাল্টিমিটার ও অসিলোস্কোপসহ নিরাপদ ভার্চুয়াল ল্যাব।',
      meta: 'MNA Solver · Oscilloscope',
      icon: Zap,
    },
    {
      section: 'calculators',
      titleEn: '25 Electronics Calculators',
      titleBn: 'ইলেকট্রনিক্স ক্যালকুলেটর সেন্টার',
      descEn: "Ohm's Law, resistor color codes, LED resistors, LM317, 555 timer, reactance, and PCB trace width.",
      descBn: 'ওহমের সূত্র, রেজিস্টর কালার কোড, LED রেজিস্টর, LM317, 555 টাইমার ও PCB ট্রেস।',
      meta: '25 Tools · Step-by-Step Math',
      icon: Calculator,
    },
    {
      section: 'studio',
      titleEn: 'Circuit Design Studio',
      titleBn: 'স্কিম্যাটিক ডিজাইন স্টুডিও',
      descEn: 'Draw grid-snapped schematics, save designs to the cloud, export SVG, and compare circuits.',
      descBn: 'গ্রিড-স্ন্যাপড স্কিম্যাটিক আঁকুন, ক্লাউডে সংরক্ষণ করুন, SVG ডাউনলোড ও তুলনা করুন।',
      meta: 'Templates · SVG Export',
      icon: Waypoints,
    },
    {
      section: 'projects',
      titleEn: 'Practical Project Laboratory',
      titleBn: 'প্র্যাকটিক্যাল প্রজেক্ট ল্যাব',
      descEn: 'Beginner to Advanced builds with BOM, pinouts, wiring instructions, testing, and troubleshooting.',
      descBn: 'বিগিনার থেকে অ্যাডভান্সড প্রজেক্ট—BOM, পিনআউট, ওয়্যারিং, টেস্টিং ও ট্রাবলশুটিং।',
      meta: 'Hands-on Guided Builds',
      icon: FolderKanban,
    },
    {
      section: 'troubleshooting',
      titleEn: 'PCB & Troubleshooting Lab',
      titleBn: 'রিপেয়ার ও ফল্ট ডায়াগনোসিস',
      descEn: '8-step diagnostic repair checklist, 10 lab instrument guides, and PCB engineering principles.',
      descBn: '৮-ধাপের প্রফেশনাল ডায়াগনস্টিক চেকলিস্ট, ইনস্ট্রুমেন্ট গাইড ও পিসিবি ইঞ্জিনিয়ারিং।',
      meta: '8-Step Fault Workflow',
      icon: Wrench,
    },
    {
      section: 'quiz',
      titleEn: 'Quiz & Certification Center',
      titleBn: 'পরীক্ষা ও ভেরিফায়েড সার্টিফিকেট',
      descEn: 'Topic MCQs, diagram exams, numerical problems, and the official Final Certification Exam.',
      descBn: 'টপিক কুইজ, ডায়াগ্রাম টেস্ট, নিউমেরিক্যাল ও অফিশিয়াল ফাইনাল সার্টিফিকেশন পরীক্ষা।',
      meta: 'Verified Merit Certificate',
      icon: ClipboardCheck,
    },
  ];

  const featuredModules = ALL_MODULES.slice(0, 6);

  return (
    <div className="space-y-8">
      {/* Hero Split Banner */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 md:p-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-wide uppercase text-blue-600 dark:text-blue-400">
                Basic Electronics · Office Brand: Shahin_Tech · Developer: Engr Muhammad Shahin
              </p>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
                {isEn
                  ? 'Student Learning Dashboard'
                  : 'শূন্য থেকে অ্যাডভান্সড প্রফেশনাল ইলেকট্রনিক্স শিখুন'}
              </h1>
              <p className="text-sm md:text-base font-medium text-slate-600 dark:text-slate-300">
                Learn Electronics from Zero to Advanced Professional Level.
              </p>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
              {isEn ? (
                <>
                  Welcome back, <span className="font-semibold text-slate-900 dark:text-white">{displayName}</span>.
                  Track your course progress, resume your active lesson, test circuits in the Virtual Lab, or jump into
                  25 engineering calculators and PCB troubleshooting workshops.
                </>
              ) : (
                <>
                  স্বাগতম, <span className="font-semibold text-slate-900 dark:text-white">{displayName}</span>। সহজ
                  বাংলায় ব্যাখ্যা ও সঠিক ইংরেজি টেকনিক্যাল টার্মিনোলজি, ভার্চুয়াল সিমুলেটর, ২৫টি ইঞ্জিনিয়ারিং
                  ক্যালকুলেটর, স্কিম্যাটিক স্টুডিও এবং বাস্তব ট্রাবলশুটিং ওয়ার্কশপ নিয়ে সম্পূর্ণ ইলেকট্রনিক্স একাডেমি।
                </>
              )}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => openLesson(resumeLesson.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Play className="w-4 h-4" />
                {isEn
                  ? completedLessonsCount > 0
                    ? 'Resume Learning'
                    : 'Start First Lesson'
                  : completedLessonsCount > 0
                    ? 'শেখা চালিয়ে যান (Resume)'
                    : 'প্রথম লেসন শুরু করুন'}
              </button>
              <button
                type="button"
                onClick={() => setActiveSection('simulator')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-medium transition-colors whitespace-nowrap"
              >
                <Zap className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                {isEn ? 'Open Virtual Lab' : 'Virtual Lab খুলুন'}
              </button>
              <button
                type="button"
                onClick={() => setActiveSection('pathway')}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap"
              >
                {isEn ? 'View 12-Level Roadmap' : '১২-ধাপের রোডম্যাপ দেখুন'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Active Resume Metadata Line */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
              <span>{isEn ? 'Active Lesson:' : 'বর্তমান লেসন:'}</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                Module {String(resumeModule.number).padStart(2, '0')} ·{' '}
                {isEn ? resumeLesson.titleEn : resumeLesson.titleBn}
              </span>
              <span>·</span>
              <span className="tabular-nums">
                {resumeLesson.durationMin} {isEn ? 'min' : 'মিনিট'}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 aspect-[16/10]">
              <SafeImage
                mediaKey="hero"
                altOverride="Basic Electronics by Shahin_Tech Workbench with Oscilloscope, Multimeter and Breadboard"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Safety Reminder Banner (if not yet acknowledged) */}
      {!safetyAcknowledged && (
        <div className="rounded-xl border border-amber-300/80 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                {isEn
                  ? 'Review Electrical Safety Rules Before Practical Builds'
                  : 'প্র্যাকটিক্যাল শুরু করার আগে Electrical Safety নিয়ম পড়ুন'}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                {isEn
                  ? 'Beginners should always practice with safe low-voltage (5V–12V DC) supplies and never work directly on exposed 220V AC mains.'
                  : 'বিগিনারদের জন্য সর্বদা লো-ভোল্টেজ (5V–12V DC) সার্কিটে অনুশীলন করুন। কখনো সরাসরি 220V AC মেইনস লাইনে কাজ করবেন না।'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setActiveSection('safety')}
            className="px-4 py-2 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 self-start sm:self-center"
          >
            {isEn ? 'Open Safety Academy' : 'Safety Academy দেখুন'}
          </button>
        </div>
      )}

      {/* Full-Width 4-Column KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {isEn ? 'Course Progress' : 'কোর্স অগ্রগতি (Course Progress)'}
          </p>
          <p className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mt-2 tabular-nums">
            {completionPercent}%
          </p>
          <div className="mt-3 h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full transition-all"
              style={{ width: `${completionPercent}%` }}
            />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {isEn ? 'Completed Lessons' : 'সম্পন্ন লেসন (Completed Lessons)'}
          </p>
          <p className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mt-2 tabular-nums">
            {completedLessonsCount}
            <span className="text-base font-normal text-slate-400"> / {totalLessonsCount}</span>
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            {isEn ? '17 Modules · 12 Levels' : '১৭টি মডিউল · ১২টি লেভেল'}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {isEn ? 'Final Exam Best' : 'ফাইনাল পরীক্ষা (Final Exam Best)'}
          </p>
          <p className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mt-2 tabular-nums">
            {bestFinalExamScore}%
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 tabular-nums">
            {isEn ? `Quizzes taken: ${quizAttempts.length}` : `মোট কুইজ সম্পন্ন: ${quizAttempts.length}টি`}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {isEn ? 'Studio & Certificates' : 'স্টুডিও ও সার্টিফিকেট (Portfolio)'}
          </p>
          <p className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mt-2 tabular-nums">
            {savedCircuits.length}
            <span className="text-sm font-normal text-slate-500 dark:text-slate-400">
              {' '}
              {isEn ? 'circuits' : 'সার্কিট'}
            </span>
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 tabular-nums">
            {isEn ? `Certificates earned: ${certificates.length}` : `অর্জিত সার্টিফিকেট: ${certificates.length}টি`}
          </p>
        </div>
      </section>

      {/* Academy Learning & Engineering Hubs */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
              Shahin_Tech · Complete Engineering Ecosystem
            </p>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
              {isEn ? 'Academy Labs & Engineering Tools' : 'একাডেমির প্রধান ল্যাব ও টুলসমূহ'}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {hubs.map((hub) => {
            const Icon = hub.icon;
            return (
              <button
                key={hub.section}
                type="button"
                onClick={() => setActiveSection(hub.section)}
                className="group text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-blue-500/70 dark:hover:border-blue-500/70 transition-colors flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {isEn ? hub.meta : hub.titleEn}
                    </p>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {isEn ? hub.titleEn : hub.titleBn}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                      {isEn ? hub.descEn : hub.descBn}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                  <span>{hub.meta}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Curriculum Modules */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
              Shahin_Tech · Structured Curriculum · Modules 01 to 17
            </p>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
              {isEn ? 'Foundational Core Modules' : 'ফাউন্ডেশনাল মডিউলসমূহ (Core Modules)'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setActiveSection('curriculum')}
            className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1 whitespace-nowrap"
          >
            {isEn ? 'View All 17 Modules' : 'সব ১৭টি মডিউল দেখুন'}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {featuredModules.map((mod) => {
            const doneCount = mod.lessons.filter((l) => lessonStates[l.id]?.completed).length;
            const firstLesson = mod.lessons[0];
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => firstLesson && openLesson(firstLesson.id)}
                className="group text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden hover:border-blue-500/70 transition-colors flex flex-col"
              >
                <div className="aspect-[16/9] bg-slate-100 dark:bg-slate-950 overflow-hidden">
                  <SafeImage
                    mediaKey={mod.imageKey}
                    altOverride={mod.titleEn}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Module {String(mod.number).padStart(2, '0')} · {mod.level} ·{' '}
                      <span className="tabular-nums">
                        {doneCount}/{mod.lessons.length} {isEn ? 'done' : 'সম্পন্ন'}
                      </span>
                    </p>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {isEn ? mod.titleEn : mod.titleBn}
                    </h3>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {isEn ? mod.titleBn : mod.titleEn}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                      {isEn ? mod.topicsChecklist.slice(0, 5).join(' · ') : mod.summaryBn}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-medium text-blue-600 dark:text-blue-400">
                    <span>{isEn ? 'Open Lesson' : 'লেসন খুলুন'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function PathwayView() {
  const {
    language,
    lessonStates,
    lastLessonId,
    completionPercent,
    completedLessonsCount,
    totalLessonsCount,
    openLesson,
    openQuiz,
    setActiveSection,
  } = useAcademy();

  const isEn = language === 'en';

  const levelStats = LEARNING_PATHWAY.map((lvl) => {
    const modules = ALL_MODULES.filter((m) => lvl.moduleIds.includes(m.id));
    const lessons = modules.flatMap((m) => m.lessons);
    const done = lessons.filter((l) => lessonStates[l.id]?.completed).length;
    const pct = lessons.length > 0 ? Math.round((done / lessons.length) * 100) : 0;
    const nextIncomplete = lessons.find((l) => !lessonStates[l.id]?.completed) || lessons[0];
    return { lvl, modules, lessons, done, pct, nextIncomplete };
  });

  const completedLevels = levelStats.filter((s) => s.lessons.length > 0 && s.pct === 100).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            Shahin_Tech · Smart Learning System · Level 01 (Zero) to Level 12 (Professional Engineering)
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            {isEn
              ? '12-Level Guided Learning Pathway'
              : '১২-ধাপের গাইডেড লার্নিং রোডম্যাপ (Guided Learning Pathway)'}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => openLesson(lastLessonId)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors whitespace-nowrap self-start md:self-auto"
        >
          <Play className="w-4 h-4" />
          {isEn ? 'Continue from Last Lesson' : 'সর্বশেষ লেসন থেকে চালিয়ে যান'}
        </button>
      </div>

      {/* Overall Pathway Summary Strip */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 grid grid-cols-1 md:grid-cols-3 gap-5 items-center">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isEn ? 'Overall Roadmap Progress' : 'সামগ্রিক রোডম্যাপ অগ্রগতি'}
          </p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1 tabular-nums">
            {completionPercent}% · {completedLessonsCount}/{totalLessonsCount}{' '}
            {isEn ? 'lessons' : 'লেসন'}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isEn ? 'Completed Levels' : 'সম্পন্ন লেভেল'}
          </p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1 tabular-nums">
            {completedLevels} / 12 {isEn ? 'levels' : 'লেভেল'}
          </p>
        </div>
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>
              {isEn
                ? 'Certification target: 80% course + 75% Final Exam'
                : 'সার্টিফিকেশন লক্ষ্য: ৮০% কোর্স + ৭৫% ফাইনাল পরীক্ষা'}
            </span>
            <span className="font-semibold text-blue-600 dark:text-blue-400 tabular-nums">
              {completionPercent}%
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full transition-all"
              style={{ width: `${completionPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* 12 Level Cards */}
      <div className="space-y-4">
        {levelStats.map(({ lvl, modules, lessons, done, pct, nextIncomplete }) => {
          const isComplete = lessons.length > 0 && pct === 100;
          return (
            <div
              key={lvl.level}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 md:p-6 space-y-4"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center font-mono text-sm font-bold shrink-0 ${
                      isComplete
                        ? 'bg-emerald-600 text-white'
                        : 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900'
                    }`}
                  >
                    {isComplete ? <CheckCircle2 className="w-5 h-5" /> : String(lvl.level).padStart(2, '0')}
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Level {String(lvl.level).padStart(2, '0')} · {isEn ? lvl.titleBn : lvl.titleEn} ·{' '}
                      <span className="tabular-nums">
                        {done}/{lessons.length} {isEn ? 'lessons' : 'লেসন'} ({pct}%)
                      </span>
                    </p>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                      {isEn ? lvl.titleEn : lvl.titleBn}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                      {isEn
                        ? `Covers ${modules.map((m) => m.titleEn).join(' & ')}.`
                        : lvl.descriptionBn}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {nextIncomplete && (
                    <button
                      type="button"
                      onClick={() => openLesson(nextIncomplete.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      {isEn
                        ? isComplete
                          ? 'Review Level'
                          : 'Start Lesson'
                        : isComplete
                          ? 'পুনরায় পড়ুন (Repeat)'
                          : 'লেসন শুরু করুন'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveSection(lvl.recommendedLab)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 hover:border-blue-500 text-slate-700 dark:text-slate-200 text-xs font-medium transition-colors whitespace-nowrap"
                  >
                    <Cpu className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    {lvl.recommendedLabLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => openQuiz(lvl.quizId)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-blue-500 text-slate-700 dark:text-slate-200 text-xs font-medium transition-colors whitespace-nowrap"
                  >
                    <Award className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    {isEn ? 'Take Quiz' : 'কুইজ দিন'}
                  </button>
                </div>
              </div>

              {/* Progress bar */}
              <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    isComplete ? 'bg-emerald-500' : 'bg-blue-600'
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>

              {/* Lessons inside this level */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-1">
                {modules.flatMap((mod) =>
                  mod.lessons.map((lesson) => {
                    const st = lessonStates[lesson.id];
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => openLesson(lesson.id)}
                        className="text-left p-3 rounded-lg border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/70 bg-slate-50/70 dark:bg-slate-950/60 transition-colors flex items-start gap-2.5"
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            st?.completed
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-slate-300 dark:text-slate-700'
                          }`}
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                            {isEn ? lesson.titleEn : lesson.titleBn}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                            Mod {String(mod.number).padStart(2, '0')} ·{' '}
                            {isEn ? lesson.titleBn : lesson.titleEn} ·{' '}
                            <span className="tabular-nums">{lesson.durationMin}m</span>
                          </p>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
