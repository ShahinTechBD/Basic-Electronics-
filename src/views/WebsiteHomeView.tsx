import { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Compass,
  FolderKanban,
  Mail,
  Play,
  Send,
  ShieldCheck,
  Waypoints,
  Wrench,
  Zap,
} from 'lucide-react';
import { ALL_LESSONS, ALL_MODULES } from '../data/curriculumPart3';
import { useAcademy } from '../context/AcademyContext';
import { SafeImage } from '../components/SafeImage';

interface FaqItem {
  questionBn: string;
  answerBn: string;
  questionEn: string;
  answerEn: string;
}

const WEBSITE_FAQS: FaqItem[] = [
  {
    questionBn: 'ইলেকট্রনিক্স সম্পর্কে আগে কোনো ধারণা না থাকলেও কি আমি এখান থেকে শিখতে পারব?',
    answerBn:
      'হ্যাঁ, সম্পূর্ণ শূন্য (Absolute Zero) থেকে শুরু করার জন্যই Basic Electronics তৈরি করা হয়েছে। Module 01-এ বিদ্যুৎ, ভোল্টেজ, কারেন্ট ও রেজিস্ট্যান্স সহজ বাংলায় ব্যাখ্যা করা হয়েছে এবং প্রতিটি ইংরেজি টেকনিক্যাল টার্মের বাংলা অর্থ ও বাস্তব উদাহরণ দেওয়া হয়েছে।',
    questionEn: 'Can I learn from here even if I have zero prior knowledge of electronics?',
    answerEn:
      'Yes. Basic Electronics is designed specifically for absolute beginners. Starting from Module 01, electricity, voltage, current, and resistance are explained step by step with accurate diagrams, formulas, and practical examples.',
  },
  {
    questionBn: 'ভার্চুয়াল ল্যাব এবং ২৫টি ক্যালকুলেটর কি মোবাইল ও কম্পিউটারে সরাসরি কাজ করে?',
    answerBn:
      'হ্যাঁ। আমাদের Virtual Electronics Lab-এ রিয়েল Modified Nodal Analysis (MNA) সার্কিট সলভার, ডিজিটাল মাল্টিমিটার এবং অসিলোস্কোপ সরাসরি ব্রাউজারেই চলে। কোনো আলাদা সফটওয়্যার ইনস্টল ছাড়াই আপনি নিরাপদে সার্কিট সিমুলেশন ও ক্যালকুলেশন করতে পারবেন।',
    questionEn: 'Do the Virtual Lab and 25 calculators work directly on mobile and desktop?',
    answerEn:
      'Yes. Our Virtual Electronics Lab runs a real Modified Nodal Analysis (MNA) circuit solver, digital multimeter, and waveform oscilloscope right in your browser—no extra software installation required.',
  },
  {
    questionBn: 'আমার শেখার অগ্রগতি, নোট ও সেভ করা সার্কিট কীভাবে সংরক্ষিত থাকবে?',
    answerBn:
      'সাইন-ইন ছাড়াই আপনার ব্রাউজারে অফলাইন স্টোরেজে সব অগ্রগতি সেভ থাকে। আর Google অ্যাকাউন্ট দিয়ে Sign In করলে আপনার সম্পন্ন লেসন, বুকমার্ক, নোট, কুইজ স্কোর, সার্কিট ডিজাইন এবং সার্টিফিকেট ক্লাউডে সিঙ্ক হয়ে যেকোনো ডিভাইসে পাওয়া যাবে।',
    questionEn: 'How are my progress, notes, and saved circuit designs stored?',
    answerEn:
      'Your progress is automatically saved offline in your browser without signing in. Signing in with Google syncs your completed lessons, bookmarks, notes, quiz history, saved schematics, and earned certificates across all devices via cloud storage.',
  },
  {
    questionBn: 'ভেরিফায়েড সার্টিফিকেট কীভাবে অর্জন করতে হয়?',
    answerBn:
      'আমরা কোনো ভুয়া বা ফ্রি সার্টিফিকেট দিই না। Shahin_Tech ভেরিফায়েড সার্টিফিকেট অর্জনের জন্য অন্তত ৮০% কোর্স লেসন সম্পন্ন করতে হবে এবং অফিশিয়াল ফাইনাল পরীক্ষায় কমপক্ষে ৭৫% নম্বর পেয়ে উত্তীর্ণ হতে হবে।',
    questionEn: 'How do I earn a verified Shahin_Tech certificate?',
    answerEn:
      'We never issue unearned certificates. To qualify for a verified Shahin_Tech certificate, you must complete at least 80% of the curriculum lessons and score 75% or higher on the official Final Examination.',
  },
  {
    questionBn: 'প্র্যাকটিক্যাল প্রজেক্ট ও পিসিবি রিপেয়ার কি এখান থেকে শেখা যাবে?',
    answerBn:
      'অবশ্যই। আমাদের Practical Project Laboratory-তে Beginner থেকে Advanced প্রজেক্টের BOM, পিনআউট, ওয়্যারিং, টেস্টিং ও ট্রাবলশুটিং গাইড আছে। পাশাপাশি PCB Engineering, ১০টি মেজারমেন্ট ইনস্ট্রুমেন্ট এবং ৮-ধাপের ফল্ট ডায়াগনস্টিক ওয়ার্কশপ যুক্ত রয়েছে।',
    questionEn: 'Does the website cover practical hardware projects and PCB troubleshooting?',
    answerEn:
      'Yes. The Practical Project Laboratory includes Beginner to Advanced builds with BOMs, pinouts, wiring, testing, and troubleshooting—alongside PCB engineering, 10 measurement instrument guides, and an 8-step repair workflow.',
  },
  {
    questionBn: 'নতুন শিক্ষার্থীদের জন্য কি ইলেকট্রিক্যাল সেফটি গাইডলাইন রয়েছে?',
    answerBn:
      'হ্যাঁ। আমাদের Electrical Safety Academy-তে ১৩টি গুরুত্বপূর্ণ নিরাপত্তা নিয়ম রয়েছে। নতুন শিক্ষার্থীরা যেন সর্বদা নিরাপদ লো-ভোল্টেজ (5V–12V DC) নিয়ে কাজ করে এবং সরাসরি 220V AC মেইনস লাইন এড়িয়ে চলে, তা প্রতিটি প্রজেক্টে স্পষ্টভাবে নির্দেশ করা হয়েছে।',
    questionEn: 'Are there electrical safety guidelines for beginners?',
    answerEn:
      'Yes. Our Electrical Safety Academy covers 13 essential safety rules. Beginners are always guided to practice with safe low-voltage (5V–12V DC) supplies and avoid exposed AC mains.',
  },
];

interface ContactSubmission {
  refId: string;
  name: string;
  contact: string;
  topic: string;
  message: string;
  submittedAt: string;
}

const CONTACT_STORAGE_KEY = 'shahin_tech_contact_inquiries_v1';

function loadSavedInquiries(): ContactSubmission[] {
  try {
    const raw = localStorage.getItem(CONTACT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 5) : [];
  } catch {
    return [];
  }
}

export function WebsiteHomeView() {
  const {
    language,
    lastLessonId,
    completedLessonsCount,
    totalLessonsCount,
    lessonStates,
    openLesson,
    setActiveSection,
  } = useAcademy();

  const isEn = language === 'en';
  const [courseFilter, setCourseFilter] = useState<'All' | 'Beginner' | 'Intermediate' | 'Advanced'>('All');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Validated Contact Form State
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState('Course & Syllabus Guidance');
  const [message, setMessage] = useState('');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [latestReceipt, setLatestReceipt] = useState<ContactSubmission | null>(null);
  const [recentInquiries, setRecentInquiries] = useState<ContactSubmission[]>(() =>
    loadSavedInquiries()
  );

  const resumeLesson =
    ALL_LESSONS.find((l) => l.id === lastLessonId) || ALL_LESSONS[0];

  const showcasedModules = ALL_MODULES.filter(
    (m) => courseFilter === 'All' || m.level === courseFilter
  ).slice(0, 6);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    const trimmedName = name.trim();
    const trimmedContact = contact.trim();
    const trimmedMsg = message.trim();

    if (trimmedName.length < 2) {
      errs.name = isEn
        ? 'Please enter your full name (at least 2 characters).'
        : 'অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন (কমপক্ষে ২ অক্ষর)।';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[+]?[\d\s-]{8,18}$/;
    if (!emailRegex.test(trimmedContact) && !phoneRegex.test(trimmedContact)) {
      errs.contact = isEn
        ? 'Please enter a valid email address or phone number.'
        : 'সঠিক ইমেইল ঠিকানা অথবা মোবাইল নম্বর লিখুন।';
    }
    if (trimmedMsg.length < 10) {
      errs.message = isEn
        ? 'Please write at least 10 characters for your message.'
        : 'অনুগ্রহ করে আপনার প্রশ্ন বা বার্তাটি অন্তত ১০ অক্ষরে লিখুন।';
    }

    if (Object.keys(errs).length > 0) {
      setFormErrors(errs);
      return;
    }

    setFormErrors({});
    const submission: ContactSubmission = {
      refId: `ST-${Date.now().toString(36).toUpperCase().slice(-6)}`,
      name: trimmedName,
      contact: trimmedContact,
      topic,
      message: trimmedMsg,
      submittedAt: new Date().toLocaleString(),
    };
    setLatestReceipt(submission);
    const updated = [submission, ...recentInquiries].slice(0, 5);
    setRecentInquiries(updated);
    try {
      localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
    setName('');
    setContact('');
    setMessage('');
  };

  return (
    <div className="space-y-16 md:space-y-24 pb-8">
      {/* 1. HERO SECTION */}
      <section className="pt-2 md:pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                Shahin_Tech Official Academy · Developer: Engr Muhammad Shahin
              </p>
              <h1
                className="font-bold text-slate-900 dark:text-white tracking-tight leading-[1.15] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.35rem)' }}
              >
                {isEn
                  ? 'Learn Electronics from Zero to Professional Level'
                  : 'শূন্য থেকে প্রফেশনাল ইলেকট্রনিক্স শিখুন সহজ বাংলায়'}
              </h1>
              <p className="text-base md:text-lg font-medium text-slate-600 dark:text-slate-300 max-w-2xl">
                {isEn
                  ? 'Basic Electronics by Shahin_Tech — Structured Curriculum, Virtual Lab, 25 Calculators & PCB Troubleshooting Academy.'
                  : 'Basic Electronics by Shahin_Tech — Learn Electronics from Zero to Advanced Professional Level.'}
              </p>
            </div>

            <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
              {isEn
                ? 'A complete online electronics learning website and virtual laboratory for beginners, engineering students, electricians, and PCB repair technicians. Explore 17 structured modules, a real circuit simulator, 25 precision calculators, schematic design studio, and hands-on repair guides.'
                : 'বাংলাদেশ ও বাংলাভাষী শিক্ষার্থী, ইলেকট্রিশিয়ান, টেকনিশিয়ান এবং ইঞ্জিনিয়ারিং শিক্ষার্থীদের জন্য সম্পূর্ণ অনলাইন ইলেকট্রনিক্স ওয়েবসাইট ও প্র্যাকটিক্যাল ল্যাব। ১৭টি মডিউল, ভার্চুয়াল সার্কিট সিমুলেটর, ২৫টি ইঞ্জিনিয়ারিং ক্যালকুলেটর, স্কিম্যাটিক স্টুডিও এবং পিসিবি রিপেয়ার ট্রেনিং—সব এক প্ল্যাটফর্মে।'}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => openLesson(resumeLesson.id)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Play className="w-4 h-4" />
                {isEn
                  ? completedLessonsCount > 0
                    ? 'Continue Learning'
                    : 'Start Free Course'
                  : completedLessonsCount > 0
                    ? 'শেখা চালিয়ে যান (Continue)'
                    : 'ফ্রি কোর্স শুরু করুন'}
              </button>
              <button
                type="button"
                onClick={() => setActiveSection('simulator')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-blue-500 text-slate-800 dark:text-slate-200 text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Zap className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                {isEn ? 'Open Virtual Lab' : 'ভার্চুয়াল ল্যাব খুলুন'}
              </button>
              <button
                type="button"
                onClick={() => setActiveSection('pathway')}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap"
              >
                {isEn ? '12-Level Roadmap' : '১২-ধাপের রোডম্যাপ'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
              <span>{isEn ? 'Official Brand: Shahin_Tech' : 'অফিশিয়াল ব্র্যান্ড: Shahin_Tech'}</span>
              <span aria-hidden="true">·</span>
              <span>{isEn ? 'English & Bangla Support' : 'বাংলা ব্যাখ্যা + ইংরেজি পরিভাষা'}</span>
              <span aria-hidden="true">·</span>
              <span>{isEn ? 'Offline & Google Cloud Sync' : 'অফলাইন ও Google ক্লাউড সিঙ্ক'}</span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 flex-1 min-h-[260px] lg:min-h-[380px]">
              <SafeImage
                mediaKey="hero"
                altOverride="Basic Electronics by Shahin_Tech — Professional Electronics Workbench with Oscilloscope, Multimeter, and Circuit Breadboard"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-Width Proof & Curriculum Metrics Strip */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isEn ? 'Complete Syllabus' : 'সম্পূর্ণ সিলেবাস'}
            </p>
            <p className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mt-1 font-mono tabular-nums">
              17 Modules
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
              {isEn
                ? `${totalLessonsCount} guided lessons & schematics`
                : `${totalLessonsCount}টি গাইডেড লেসন ও ডায়াগ্রাম`}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isEn ? 'Precision Engineering Tools' : 'প্রিসিশন ইঞ্জিনিয়ারিং টুল'}
            </p>
            <p className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mt-1 font-mono tabular-nums">
              25 Tools
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {isEn ? 'Step-by-step math & color code SVG' : 'ধাপে ধাপে হিসাব ও কালার কোড ভিউ'}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isEn ? 'Virtual Circuit Simulator' : 'ভার্চুয়াল সার্কিট সিমুলেটর'}
            </p>
            <p className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mt-1 font-mono tabular-nums">
              Live MNA
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {isEn ? 'Multimeter, oscilloscope & fault alerts' : 'মাল্টিমিটার, অসিলোস্কোপ ও ফল্ট ডিটেকশন'}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isEn ? 'Guided Roadmap & Merit' : 'গাইডেড রোডম্যাপ ও সনদ'}
            </p>
            <p className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mt-1 font-mono tabular-nums">
              12 Levels
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {isEn ? 'Verified exam-based certificate' : 'পরীক্ষা শেষে ভেরিফায়েড সার্টিফিকেট'}
            </p>
          </div>
        </div>
      </section>

      {/* 2. COURSE SHOWCASE SECTION */}
      <section id="courses-showcase" className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
              Shahin_Tech Curriculum · 01. Structured Electronics Academy
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white text-balance">
              {isEn ? 'Basic to Advanced Course Modules' : 'বেসিক থেকে অ্যাডভান্সড কোর্স মডিউলসমূহ'}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
              {isEn
                ? 'Every lesson includes definitions, working principles, accurate schematics, formulas, worked examples, common mistakes, troubleshooting steps, and a mini-quiz.'
                : 'প্রতিটি টপিকে সংজ্ঞা, কার্যপ্রণালী, সার্কিট ডায়াগ্রাম, গাণিতিক সূত্র, বাস্তব উদাহরণ, সাধারণ ভুল, ট্রাবলশুটিং এবং মিনি-কুইজ যুক্ত রয়েছে।'}
            </p>
          </div>

          {/* Interactive Level Filter */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 self-start md:self-auto">
            {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setCourseFilter(lvl)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  courseFilter === lvl
                    ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {showcasedModules.map((mod) => {
            const doneCount = mod.lessons.filter((l) => lessonStates[l.id]?.completed).length;
            const firstLesson = mod.lessons[0];
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => (firstLesson ? openLesson(firstLesson.id) : setActiveSection('curriculum'))}
                className="group text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden hover:border-blue-500/80 transition-colors flex flex-col"
              >
                <div className="aspect-[16/9] bg-slate-100 dark:bg-slate-950 overflow-hidden">
                  <SafeImage
                    mediaKey={mod.imageKey}
                    altOverride={`${mod.titleEn} — Basic Electronics by Shahin_Tech`}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      Module {String(mod.number).padStart(2, '0')} · {mod.level} · {doneCount}/{mod.lessons.length}{' '}
                      {isEn ? 'done' : 'সম্পন্ন'}
                    </p>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {isEn ? mod.titleEn : mod.titleBn}
                    </h3>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {isEn ? mod.titleBn : mod.titleEn}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2 pt-1">
                      {isEn ? mod.topicsChecklist.slice(0, 6).join(' · ') : mod.summaryBn}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-blue-600 dark:text-blue-400">
                    <span>{isEn ? 'Open Module' : 'লেসন পড়ুন'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isEn
              ? '17 Complete Modules: Electricity, Resistors, Capacitors, Inductors, Diodes, Transistors, MOSFETs, Power Supplies, Op-Amps, Digital Logic, Microcontrollers, PCB & Repair.'
              : 'মোট ১৭টি মডিউল: Electricity, Resistors, Capacitors, Inductors, Diodes, Transistors, MOSFET, Power Supplies, Op-Amps, Digital Logic, Microcontrollers, PCB & Repair।'}
          </p>
          <button
            type="button"
            onClick={() => setActiveSection('curriculum')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-blue-500 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            {isEn ? 'Browse All 17 Modules' : 'সব ১৭টি মডিউল দেখুন'}
          </button>
        </div>
      </section>

      {/* 3. ASYMMETRIC BENTO GRID: VIRTUAL LABS & ENGINEERING TOOLS PREVIEW */}
      <section id="labs-preview" className="space-y-6">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
            Shahin_Tech Interactive Suite · 02. Hands-On Labs & Engineering Tools
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white text-balance">
            {isEn
              ? 'Virtual Lab, Precision Calculators & Design Studio'
              : 'ভার্চুয়াল ল্যাব, ক্যালকুলেটর ও ডিজাইন স্টুডিও'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            {isEn
              ? 'Go beyond theory—simulate real circuits, draw schematics, calculate component values, and practice structured PCB fault diagnosis directly in your browser.'
              : 'শুধু তাত্ত্বিক পড়া নয়—সরাসরি ওয়েবসাইটেই সার্কিট সিমুলেশন, স্কিম্যাটিক ড্রয়িং, ২৫টি ক্যালকুলেশন ও পিসিবি ফল্ট ডায়াগনোসিস অনুশীলন করুন।'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Marquee Card 1: Virtual Simulator (col-span-2) */}
          <div className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-7 p-6 flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Shahin_Tech Virtual Lab · MNA Circuit Solver
                </p>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {isEn
                    ? 'Virtual Electronics Lab & Oscilloscope'
                    : 'ভার্চুয়াল ইলেকট্রনিক্স ল্যাব ও অসিলোস্কোপ'}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {isEn
                    ? 'Place batteries, resistors, capacitors, LEDs, BJTs, MOSFETs, and relays on an interactive breadboard. Measure real node voltages and currents with the digital multimeter, animated oscilloscope, and automatic short-circuit alerts.'
                    : 'ব্রেডবোর্ড ক্যানভাসে ব্যাটারি, রেজিস্টর, ক্যাপাসিটর, LED, BJT, MOSFET ও রিলে বসিয়ে তার (Wire) জুড়ুন। রিয়েল-টাইম ভোল্টেজ, কারেন্ট, শর্ট-সার্কিট সতর্কতা, ডিজিটাল মাল্টিমিটার ও ওয়েভফর্ম অসিলোস্কোপে ফলাফল যাচাই করুন।'}
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setActiveSection('simulator')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <Zap className="w-4 h-4" />
                  {isEn ? 'Launch Simulator' : 'সিমুলেটর চালু করুন'}
                </button>
              </div>
            </div>
            <div className="md:col-span-5 bg-slate-100 dark:bg-slate-950 min-h-[200px]">
              <SafeImage
                mediaKey="instruments"
                altOverride="Oscilloscope and Digital Multimeter on Shahin_Tech Virtual Electronics Lab Bench"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Card 2: 25 Calculators (col-span-1) */}
          <button
            type="button"
            onClick={() => setActiveSection('calculators')}
            className="group text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 hover:border-blue-500/80 transition-colors flex flex-col justify-between gap-5"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                <Calculator className="w-5 h-5" />
              </div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Shahin_Tech · 25 Precision Calculators
              </p>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {isEn ? '25 Electronics Calculators' : '২৫টি ইলেকট্রনিক্স ক্যালকুলেটর'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {isEn
                  ? "Ohm's Law, 4/5/6-band resistor color visualizer, LED current limiting resistor, LM317, NE555 timer, battery runtime, reactance, and IPC PCB trace width calculators."
                  : "Ohm's Law, ৪/৫/৬-ব্যান্ড রেজিস্টর কালার কোড, LED রেজিস্টর, LM317, NE555 টাইমার, ব্যাটারি ব্যাকআপ, রিঅ্যাকট্যান্স ও PCB ট্রেস প্রস্থ ক্যালকুলেটর।"}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400">
              {isEn ? 'Open Calculators' : 'ক্যালকুলেটর খুলুন'}
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          {/* Card 3: Circuit Design Studio (col-span-1) */}
          <button
            type="button"
            onClick={() => setActiveSection('studio')}
            className="group text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 hover:border-blue-500/80 transition-colors flex flex-col justify-between gap-5"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                <Waypoints className="w-5 h-5" />
              </div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Shahin_Tech · Schematic Editor
              </p>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {isEn ? 'Circuit Design Studio' : 'সার্কিট ডিজাইন স্টুডিও'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {isEn
                  ? 'Draft grid-snapped schematics, start from Beginner to Advanced templates, save designs to the cloud, export SVG diagrams, and compare two schematics side by side.'
                  : 'গ্রিড-স্ন্যাপড স্কিম্যাটিক আঁকুন, টেমপ্লেট লোড করুন, ক্লাউডে সংরক্ষণ করুন, SVG এক্সপোর্ট করুন এবং দুটি সার্কিট পাশাপাশি তুলনা করুন।'}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400">
              {isEn ? 'Open Studio' : 'স্টুডিও খুলুন'}
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          {/* Marquee Card 4: PCB Repair & Practical Projects (col-span-2) */}
          <div className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-5 bg-slate-100 dark:bg-slate-950 min-h-[200px]">
              <SafeImage
                mediaKey="pcbRepair"
                altOverride="PCB Soldering, Troubleshooting and Practical Electronics Workshop by Shahin_Tech"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-7 p-6 flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Shahin_Tech Practical Training · Projects, Repair & Certification
                </p>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {isEn
                    ? 'Practical Projects, PCB Repair & Certification'
                    : 'প্র্যাকটিক্যাল প্রজেক্ট, পিসিবি রিপেয়ার ও সার্টিফিকেশন'}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {isEn
                    ? 'Follow real hardware project dossiers (BOM, pinouts & wiring), master an 8-step PCB troubleshooting workflow, browse verified component datasheets, and pass the Final Exam to earn your certificate.'
                    : 'বাস্তব প্রজেক্ট গাইড (BOM, পিনআউট ও ওয়্যারিং), ৮-ধাপের প্রফেশনাল ট্রাবলশুটিং চেকলিস্ট, ভেরিফায়েড ডেটাশিট লাইব্রেরি এবং অফিশিয়াল ফাইনাল পরীক্ষা দিয়ে অর্জন করুন ভেরিফায়েড সার্টিফিকেট।'}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveSection('projects')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-blue-500 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors whitespace-nowrap"
                >
                  <FolderKanban className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  {isEn ? 'Project Lab' : 'প্রজেক্ট ল্যাব'}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSection('troubleshooting')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-blue-500 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors whitespace-nowrap"
                >
                  <Wrench className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  {isEn ? 'Troubleshooting Lab' : 'ট্রাবলশুটিং ল্যাব'}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSection('quiz')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-blue-500 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors whitespace-nowrap"
                >
                  <ClipboardCheck className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  {isEn ? 'Exams & Certificates' : 'পরীক্ষা ও সার্টিফিকেট'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ABOUT SHAHIN_TECH & ENGR MUHAMMAD SHAHIN */}
      <section
        id="about-shahin-tech"
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 md:p-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                03. Official Brand & Founder · Shahin_Tech
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white text-balance">
                {isEn
                  ? 'About Shahin_Tech & Engr Muhammad Shahin'
                  : 'Shahin_Tech এবং Engr Muhammad Shahin পরিচিতি'}
              </h2>
            </div>

            <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {isEn ? (
                <>
                  <strong>Basic Electronics</strong> is an official engineering education initiative under office brand{' '}
                  <strong>Shahin_Tech</strong>, created and developed by <strong>Engr Muhammad Shahin</strong>. Our
                  mission is to help learners, electricians, engineering students, and repair technicians master circuit
                  design, simulation, and PCB troubleshooting from absolute zero to professional confidence in both
                  English and Bangla.
                </>
              ) : (
                <>
                  <strong>Basic Electronics</strong> হলো অফিস ব্র্যান্ড <strong>Shahin_Tech</strong>-এর একটি পূর্ণাঙ্গ
                  ইঞ্জিনিয়ারিং শিক্ষা উদ্যোগ, যার নির্মাতা ও ডেভেলপার <strong>Engr Muhammad Shahin</strong>। বাংলাভাষী
                  শিক্ষার্থী ও টেকনিশিয়ানরা যেন কোনো ভাষার বাধা ছাড়াই আন্তর্জাতিক মানের সঠিক ইলেকট্রনিক্স ও পিসিবি
                  ইঞ্জিনিয়ারিং শিখতে পারেন—সেই লক্ষ্যেই এই ওয়েবসাইটটি তৈরি করা হয়েছে।
                </>
              )}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
                <p className="text-xs font-semibold text-slate-900 dark:text-white">
                  {isEn ? 'Datasheet-Verified Content' : 'ডেটাশিট-ভেরিফায়েড কনটেন্ট'}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {isEn
                    ? 'Every pinout, electrical rating, and formula is verified against official TI, ON Semi, Infineon, IEC, and IPC engineering standards.'
                    : 'প্রতিটি পিনআউট, রেটিং ও সূত্র TI, ON Semi, Infineon, IEC এবং IPC স্ট্যান্ডার্ড অনুসারে যাচাইকৃত।'}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
                <p className="text-xs font-semibold text-slate-900 dark:text-white">
                  {isEn ? 'Safe Low-Voltage Practice' : 'নিরাপদ লো-ভোল্টেজ প্র্যাকটিস'}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {isEn
                    ? 'Beginner projects strictly use safe 5V–12V DC supplies and isolated lab practices—never exposed AC mains.'
                    : 'নতুন শিক্ষার্থীদের সুরক্ষায় সর্বদা 5V–12V DC এবং আইসোলেটেড ল্যাব প্র্যাকটিস অনুসরণ করা হয়েছে।'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-600 dark:text-slate-400">
              <span className="font-semibold text-slate-900 dark:text-white">
                Developer: Engr Muhammad Shahin
              </span>
              <span aria-hidden="true">·</span>
              <span>Office Brand: Shahin_Tech</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setActiveSection('about')}
                className="font-semibold text-blue-600 dark:text-blue-400 hover:underline"
              >
                {isEn ? 'Read More' : 'বিস্তারিত পড়ুন'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 aspect-[4/3] bg-slate-100 dark:bg-slate-950">
              <SafeImage
                mediaKey="semiconductor"
                altOverride="Semiconductor IC Circuit Board — Shahin_Tech Basic Electronics"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex items-center justify-between px-1 text-xs text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                Verified Academic Quality
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Award className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Merit Certification
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ ACCORDION & VALIDATED CONTACT FORM */}
      <section id="faq-contact" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* FAQ Column */}
        <div id="faq" className="lg:col-span-6 space-y-5">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
              Shahin_Tech Support · 04. Frequently Asked Questions
            </p>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              {isEn ? 'Frequently Asked Questions (FAQ)' : 'সাধারণ প্রশ্নোত্তর (FAQ)'}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {isEn
                ? 'Common student questions about the curriculum, virtual lab, cloud sync, and verified certificates.'
                : 'কোর্স, ভার্চুয়াল ল্যাব, ক্লাউড সিঙ্ক ও সার্টিফিকেট সম্পর্কে শিক্ষার্থীদের সাধারণ প্রশ্ন।'}
            </p>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
            {WEBSITE_FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={item.questionEn}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">
                      {isEn ? item.questionEn : item.questionBn}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-blue-600 dark:text-blue-400' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {isEn ? item.answerEn : item.answerBn}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Validated Contact Form Column */}
        <div id="contact" className="lg:col-span-6 space-y-5">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
              Shahin_Tech Desk · 05. Contact & Student Inquiry
            </p>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              {isEn ? 'Contact & Support Form' : 'যোগাযোগ ও পরামর্শ ফর্ম (Contact Us)'}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {isEn ? (
                <>
                  Reach out to the <strong>Shahin_Tech</strong> team and <strong>Engr Muhammad Shahin</strong> for
                  course guidance, project questions, or technical support.
                </>
              ) : (
                <>
                  কোর্স, প্রজেক্ট বা টেকনিক্যাল সহায়তার জন্য <strong>Shahin_Tech</strong> টিম ও{' '}
                  <strong>Engr Muhammad Shahin</strong>-এর কাছে বার্তা পাঠান।
                </>
              )}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            {latestReceipt && (
              <div className="rounded-lg border border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 p-4 space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-800 dark:text-emerald-300">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    {isEn
                      ? `Your message has been recorded (${latestReceipt.refId})`
                      : `আপনার বার্তা সফলভাবে গৃহীত হয়েছে (${latestReceipt.refId})`}
                  </span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  {isEn ? (
                    <>
                      Thank you, <strong>{latestReceipt.name}</strong>. Topic: {latestReceipt.topic}. You can also
                      send a direct copy via your email client below.
                    </>
                  ) : (
                    <>
                      ধন্যবাদ <strong>{latestReceipt.name}</strong>। বিষয়: {latestReceipt.topic}। চাইলে নিচের বাটনে
                      ক্লিক করে সরাসরি ইমেইল ক্লায়েন্টেও কপি পাঠাতে পারেন।
                    </>
                  )}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={`mailto:shahinelectronics66@gmail.com?subject=${encodeURIComponent(
                      `[Basic Electronics · Shahin_Tech] ${latestReceipt.topic} (${latestReceipt.refId})`
                    )}&body=${encodeURIComponent(
                      `Name: ${latestReceipt.name}\nContact: ${latestReceipt.contact}\nTopic: ${latestReceipt.topic}\n\nMessage:\n${latestReceipt.message}`
                    )}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    {isEn ? 'Open in Email App' : 'ইমেইলে পাঠান'}
                  </a>
                  <button
                    type="button"
                    onClick={() => setLatestReceipt(null)}
                    className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                  >
                    {isEn ? 'Write another message' : 'নতুন বার্তা লিখুন'}
                  </button>
                </div>
              </div>
            )}

            <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    {isEn ? 'Full Name *' : 'আপনার নাম (Full Name) *'}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isEn ? 'e.g. Tanvir Ahmed' : 'যেমন: তানভীর আহমেদ'}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-blue-600"
                  />
                  {formErrors.name && (
                    <p className="text-xs text-red-600 dark:text-red-400">{formErrors.name}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-info"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    {isEn ? 'Email or Phone Number *' : 'ইমেইল বা মোবাইল নম্বর *'}
                  </label>
                  <input
                    id="contact-info"
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder={isEn ? 'name@email.com or +8801XXXXXXXXX' : 'name@email.com বা 01XXXXXXXXX'}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-blue-600"
                  />
                  {formErrors.contact && (
                    <p className="text-xs text-red-600 dark:text-red-400">{formErrors.contact}</p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-topic"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {isEn ? 'Select Topic' : 'বিষয় নির্বাচন করুন (Topic)'}
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-blue-600"
                >
                  <option value="Course & Syllabus Guidance">
                    {isEn ? 'Course & Syllabus Guidance' : 'কোর্স ও সিলেবাস গাইডলাইন'}
                  </option>
                  <option value="Circuit & Project Support">
                    {isEn ? 'Circuit & Project Support' : 'সার্কিট ও প্রজেক্ট সহায়তা'}
                  </option>
                  <option value="PCB Repair & Troubleshooting">
                    {isEn ? 'PCB Repair & Troubleshooting' : 'পিসিবি রিপেয়ার ও ট্রাবলশুটিং'}
                  </option>
                  <option value="Certificate & Exam Inquiry">
                    {isEn ? 'Certificate & Exam Inquiry' : 'পরীক্ষা ও সার্টিফিকেট তথ্য'}
                  </option>
                  <option value="Business & Shahin_Tech Office">
                    {isEn ? 'Shahin_Tech Official Inquiry' : 'Shahin_Tech অফিসিয়াল যোগাযোগ'}
                  </option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {isEn ? 'Your Message *' : 'আপনার বার্তা (Message) *'}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    isEn
                      ? 'Write your question, project details, or feedback here...'
                      : 'আপনার প্রশ্ন, প্রজেক্টের বিবরণ বা মতামত এখানে লিখুন...'
                  }
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-blue-600 resize-y"
                />
                {formErrors.message && (
                  <p className="text-xs text-red-600 dark:text-red-400">{formErrors.message}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Official Brand: Shahin_Tech · Engr Muhammad Shahin
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Send className="w-4 h-4" />
                  {isEn ? 'Send Message' : 'বার্তা পাঠান'}
                </button>
              </div>
            </form>

            {recentInquiries.length > 0 && (
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {isEn
                    ? `Your Recent Inquiries (${recentInquiries.length})`
                    : `আপনার সাম্প্রতিক পাঠানো বার্তা (${recentInquiries.length})`}
                </p>
                <div className="space-y-1.5">
                  {recentInquiries.slice(0, 2).map((inq) => (
                    <div
                      key={inq.refId}
                      className="text-xs text-slate-600 dark:text-slate-400 flex items-center justify-between gap-2"
                    >
                      <span className="truncate">
                        <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                          {inq.refId}
                        </span>{' '}
                        · {inq.topic}
                      </span>
                      <span className="shrink-0 tabular-nums text-[11px] text-slate-400">
                        {inq.submittedAt}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 6. BOTTOM CONVERSION BANNER */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900 dark:bg-slate-900 text-white p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold text-blue-400">
            Basic Electronics · Shahin_Tech
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-white text-balance">
            {isEn
              ? 'Start Your Electronics Engineering Journey Today'
              : 'আজই আপনার ইলেকট্রনিক্স শেখার যাত্রা শুরু করুন'}
          </h2>
          <p className="text-sm text-slate-300">
            {isEn
              ? 'Follow the 12-level guided roadmap, practice safely in the Virtual Lab, and pass the official Final Exam to earn your verified Shahin_Tech certificate.'
              : '১২-ধাপের গাইডেড রোডম্যাপ অনুসরণ করুন, ভার্চুয়াল ল্যাবে অনুশীলন করুন এবং ফাইনাল পরীক্ষায় উত্তীর্ণ হয়ে Shahin_Tech সার্টিফিকেট অর্জন করুন।'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => openLesson(resumeLesson.id)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors whitespace-nowrap"
          >
            <Compass className="w-4 h-4" />
            {isEn ? 'Start Learning Now' : 'এখনই শেখা শুরু করুন'}
          </button>
          <button
            type="button"
            onClick={() => setActiveSection('dashboard')}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-slate-700 hover:border-slate-500 text-slate-200 text-sm font-medium transition-colors whitespace-nowrap"
          >
            {isEn ? 'Student Dashboard' : 'স্টুডেন্ট ড্যাশবোর্ড'}
          </button>
        </div>
      </section>
    </div>
  );
}
