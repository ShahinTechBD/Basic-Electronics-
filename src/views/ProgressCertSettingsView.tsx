import { useState } from 'react';
import {
  Award,
  Bookmark,
  CheckCircle2,
  Cloud,
  Download,
  Languages,
  Lock,
  LogIn,
  LogOut,
  Moon,
  RotateCcw,
  Sun,
  UserCheck,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { ALL_LESSONS } from '../data/curriculumPart3';

export function ProgressView() {
  const {
    language,
    completedLessonsCount,
    totalLessonsCount,
    completionPercent,
    lessonStates,
    quizAttempts,
    savedCircuits,
    safetyAcknowledged,
    bestFinalExamScore,
    openLesson,
    setActiveSection,
  } = useAcademy();

  const isEn = language === 'en';
  const bookmarkedLessons = ALL_LESSONS.filter((l) => lessonStates[l.id]?.bookmarked);
  const notedLessons = ALL_LESSONS.filter((l) => (lessonStates[l.id]?.note || '').trim().length > 0);

  const avgQuiz =
    quizAttempts.length > 0
      ? Math.round(quizAttempts.reduce((acc, q) => acc + q.score, 0) / quizAttempts.length)
      : 0;

  const badges = [
    {
      title: 'Safety Certified',
      desc: isEn
        ? 'Completed the Electrical Safety Academy pledge'
        : 'Electrical Safety Academy নিয়ম মেনে নেওয়ার শপথ',
      earned: safetyAcknowledged,
    },
    {
      title: 'First Lesson Complete',
      desc: isEn ? 'Completed your first electronics lesson' : 'প্রথম ইলেকট্রনিক্স লেসন সম্পন্ন',
      earned: completedLessonsCount >= 1,
    },
    {
      title: 'Circuit Builder',
      desc: isEn
        ? 'Saved a schematic in Circuit Design Studio'
        : 'Circuit Design Studio-তে নিজস্ব সার্কিট সংরক্ষণ',
      earned: savedCircuits.length >= 1,
    },
    {
      title: 'Assessment Achiever',
      desc: isEn ? 'Scored at least 70% on any quiz or exam' : 'যেকোনো পরীক্ষায় অন্তত ৭০% নম্বর অর্জন',
      earned: quizAttempts.some((a) => a.score >= 70),
    },
    {
      title: 'Electronics Graduate',
      desc: isEn
        ? 'Achieved 80%+ course completion & 75%+ Final Exam'
        : '৮০%+ কোর্স ও ফাইনাল পরীক্ষায় ৭৫%+ অর্জন',
      earned: completionPercent >= 80 && bestFinalExamScore >= 75,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
          Shahin_Tech · Student Analytics, Bookmarks, Notes & Achievement Badges
        </p>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mt-1">
          {isEn ? 'My Learning Progress' : 'আমার অগ্রগতি (My Learning Progress)'}
        </h1>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Course Completion</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-blue-600 dark:text-blue-400 mt-1">
            {completionPercent}%
          </p>
          <p className="text-xs text-slate-500 mt-1 font-mono tabular-nums">
            {completedLessonsCount} / {totalLessonsCount} lessons
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Average Exam Score</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white mt-1">
            {avgQuiz}%
          </p>
          <p className="text-xs text-slate-500 mt-1 font-mono tabular-nums">
            {quizAttempts.length} attempts
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Saved Schematics</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white mt-1">
            {savedCircuits.length}
          </p>
          <button
            type="button"
            onClick={() => setActiveSection('studio')}
            className="text-xs text-blue-600 dark:text-blue-400 hover:underline mt-1"
          >
            Open Studio →
          </button>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Final Exam Best</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-emerald-600 dark:text-emerald-400 mt-1">
            {bestFinalExamScore}%
          </p>
          <p className="text-xs text-slate-500 mt-1">75% required for certificate</p>
        </div>
      </div>

      {/* Achievement Badges */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">Achievement Badges</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {badges.map((b) => (
            <div
              key={b.title}
              className={`p-4 rounded-xl border ${
                b.earned
                  ? 'border-blue-500/60 bg-blue-50/40 dark:bg-blue-950/20'
                  : 'border-slate-200 dark:border-slate-800 opacity-60'
              }`}
            >
              <div className="flex items-center justify-between">
                <Award className={`w-5 h-5 ${b.earned ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`} />
                <span className="text-[11px] font-semibold text-slate-500">
                  {b.earned ? 'Earned' : 'Locked'}
                </span>
              </div>
              <div className="text-xs font-bold text-slate-900 dark:text-white mt-2">{b.title}</div>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bookmarks, Notes & Quiz History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            Bookmarked Lessons ({bookmarkedLessons.length}) & Notes ({notedLessons.length})
          </h2>
          {bookmarkedLessons.length === 0 && notedLessons.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              এখনও কোনো লেসন বুকমার্ক বা নোট সংরক্ষণ করা হয়নি। যেকোনো লেসনের ভেতর থেকে Bookmark বা Note যোগ করুন।
            </p>
          ) : (
            <div className="space-y-2">
              {Array.from(new Set([...bookmarkedLessons, ...notedLessons])).map((les) => (
                <button
                  key={les.id}
                  type="button"
                  onClick={() => openLesson(les.id)}
                  className="w-full text-left p-3 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-500 transition-colors"
                >
                  <div className="text-xs font-semibold text-slate-900 dark:text-white">{les.titleBn}</div>
                  {lessonStates[les.id]?.note && (
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                      Note: {lessonStates[les.id].note}
                    </p>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Quiz & Exam History ({quizAttempts.length})
          </h2>
          {quizAttempts.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              এখনও কোনো পরীক্ষা দেওয়া হয়নি। Quiz Center থেকে প্রথম পরীক্ষা দিন।
            </p>
          ) : (
            <div className="divide-y divide-slate-200 dark:divide-slate-800 max-h-64 overflow-y-auto">
              {quizAttempts.map((att) => (
                <div key={att.id} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                  <div className="min-w-0">
                    <div className="font-semibold text-slate-900 dark:text-white truncate">{att.quizTitle}</div>
                    <div className="text-[11px] text-slate-500">
                      {att.category} · {att.correctCount}/{att.totalCount}
                    </div>
                  </div>
                  <span
                    className={`font-mono tabular-nums font-bold ${
                      att.score >= 70 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
                    }`}
                  >
                    {att.score}%
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function CertificatesView() {
  const {
    language,
    displayName,
    completionPercent,
    bestFinalExamScore,
    certificates,
    issueCertificateIfEligible,
    openQuiz,
    setActiveSection,
  } = useAcademy();

  const isEn = language === 'en';
  const [studentNameInput, setStudentNameInput] = useState(displayName);
  const [statusMsg, setStatusMsg] = useState('');

  const eligible = completionPercent >= 80 && bestFinalExamScore >= 75;
  const activeCert = certificates[0] || null;

  const handleClaim = async () => {
    const res = await issueCertificateIfEligible(studentNameInput);
    setStatusMsg(res.message);
  };

  const downloadCertificateSvg = () => {
    if (!activeCert) return;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="700" viewBox="0 0 1000 700">
      <rect width="1000" height="700" fill="#0f172a"/>
      <rect x="28" y="28" width="944" height="644" fill="#ffffff" stroke="#2563eb" stroke-width="6"/>
      <rect x="44" y="44" width="912" height="612" fill="none" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="500" y="115" text-anchor="middle" font-family="sans-serif" font-size="24" font-weight="700" fill="#0f172a">BASIC ELECTRONICS</text>
      <text x="500" y="142" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="700" fill="#2563eb">OFFICIAL OFFICE BRAND: SHAHIN_TECH</text>
      <text x="500" y="192" text-anchor="middle" font-family="serif" font-size="40" font-weight="700" fill="#0f172a">Certificate of Achievement</text>
      <text x="500" y="248" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#475569">This certifies that</text>
      <text x="500" y="315" text-anchor="middle" font-family="sans-serif" font-size="38" font-weight="700" fill="#0f172a">${activeCert.studentName.replace(/[<>&"]/g, '')}</text>
      <line x1="250" y1="335" x2="750" y2="335" stroke="#2563eb" stroke-width="2"/>
      <text x="500" y="385" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#334155">has successfully completed the structured curriculum and final assessment for</text>
      <text x="500" y="425" text-anchor="middle" font-family="sans-serif" font-size="24" font-weight="700" fill="#1e293b">${activeCert.trackTitle}</text>
      <text x="500" y="470" text-anchor="middle" font-family="monospace" font-size="16" fill="#475569">Completion: ${activeCert.completionPercent}%  |  Final Exam Score: ${activeCert.examScore}%</text>
      <text x="230" y="575" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="700" fill="#0f172a">Engr Muhammad Shahin</text>
      <text x="230" y="600" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#64748b">Developer · Basic Electronics (Shahin_Tech)</text>
      <text x="770" y="575" text-anchor="middle" font-family="monospace" font-size="15" font-weight="700" fill="#0f172a">${activeCert.certificateCode}</text>
      <text x="770" y="600" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#64748b">Issued: ${new Date(activeCert.issuedAtIso).toLocaleDateString()}</text>
    </svg>`;
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Basic_Electronics_Shahin_Tech_Certificate_${activeCert.certificateCode}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
          Shahin_Tech · Verified Course Completion Certificates · No Unearned Qualifications
        </p>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mt-1">
          {isEn ? 'Earned Certificates' : 'সার্টিফিকেট (Earned Certificates)'}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          {isEn
            ? 'Verified certificates are issued strictly after completing at least 80% of lessons and scoring 75%+ on the official Final Examination.'
            : 'সার্টিফিকেট শুধুমাত্র প্রকৃত কোর্স সমাপ্তি (৮০%+) এবং ফাইনাল সার্টিফিকেশন পরীক্ষায় উত্তীর্ণ (৭৫%+) হওয়ার পরই ইস্যু করা হয়।'}
        </p>
      </div>

      {/* Requirement Checklist */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-slate-500">Requirement 1 · Curriculum</p>
            <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
              Complete ≥ 80% of Lessons
            </p>
            <p className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-400 mt-1">
              Current: {completionPercent}%
            </p>
          </div>
          {completionPercent >= 80 ? (
            <CheckCircle2 className="w-7 h-7 text-emerald-500 shrink-0" />
          ) : (
            <button
              type="button"
              onClick={() => setActiveSection('curriculum')}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 text-white whitespace-nowrap"
            >
              Study Now
            </button>
          )}
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-slate-500">Requirement 2 · Final Exam</p>
            <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
              Score ≥ 75% on Final Exam
            </p>
            <p className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-400 mt-1">
              Best Score: {bestFinalExamScore}%
            </p>
          </div>
          {bestFinalExamScore >= 75 ? (
            <CheckCircle2 className="w-7 h-7 text-emerald-500 shrink-0" />
          ) : (
            <button
              type="button"
              onClick={() => openQuiz('quiz-final-exam')}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 text-white whitespace-nowrap"
            >
              Take Final Exam
            </button>
          )}
        </div>
      </div>

      {/* Certificate Claim or Rendered Earned Certificate */}
      {activeCert ? (
        <div className="bg-white dark:bg-slate-900 border-2 border-blue-600 rounded-xl p-8 text-center space-y-5">
          <p className="text-xs font-bold tracking-wider text-blue-600 dark:text-blue-400">
            BASIC ELECTRONICS · SHAHIN_TECH
          </p>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
            Certificate of Completion
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">This certifies that</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white border-b-2 border-blue-600 inline-block pb-1 px-6">
            {activeCert.studentName}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto">
            has successfully completed the structured curriculum and passed the official Final Examination for{' '}
            <strong>{activeCert.trackTitle}</strong>.
          </p>
          <p className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
            Course Completion: {activeCert.completionPercent}% · Final Exam Score: {activeCert.examScore}% · ID: {activeCert.certificateCode}
          </p>
          <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="text-left">
              <div className="font-bold text-slate-900 dark:text-white">Engr Muhammad Shahin</div>
              <div className="text-slate-500">Developer · Basic Electronics (Shahin_Tech)</div>
            </div>
            <button
              type="button"
              onClick={downloadCertificateSvg}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Download className="w-4 h-4" />
              Download Certificate (SVG)
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-white font-bold">
            {eligible ? <Award className="w-5 h-5 text-emerald-500" /> : <Lock className="w-5 h-5 text-slate-400" />}
            {eligible ? 'You Are Eligible to Claim Your Certificate' : 'Certificate Locked Until Requirements Met'}
          </div>
          {eligible ? (
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                maxLength={100}
                value={studentNameInput}
                onChange={(e) => setStudentNameInput(e.target.value)}
                placeholder="আপনার পূর্ণ নাম লিখুন"
                className="flex-1 px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
              />
              <button
                type="button"
                onClick={() => void handleClaim()}
                className="px-5 py-2 text-sm font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white whitespace-nowrap"
              >
                Issue Official Certificate
              </button>
            </div>
          ) : (
            <p className="text-xs text-slate-600 dark:text-slate-400">
              আমরা কখনোই অযৌক্তিক বা ভুয়া সার্টিফিকেট দিই না। উপরের দুটি শর্ত (৮০% লেসন ও ৭৫% ফাইনাল এক্সাম) পূরণ হলেই সার্টিফিকেট আনলক হবে।
            </p>
          )}
          {statusMsg && <p className="text-xs font-medium text-blue-600 dark:text-blue-400">{statusMsg}</p>}
        </div>
      )}
    </div>
  );
}

export function SettingsView() {
  const {
    theme,
    toggleTheme,
    language,
    setLanguage,
    displayName,
    updateDisplayName,
    user,
    syncing,
    authError,
    loginWithGoogle,
    logout,
    resetLocalProgress,
  } = useAcademy();
  const isEn = language === 'en';
  const [nameInput, setNameInput] = useState(displayName);
  const [savedNotice, setSavedNotice] = useState('');

  const handleNameSave = async () => {
    await updateDisplayName(nameInput);
    setSavedNotice(isEn ? 'Profile name updated.' : 'প্রোফাইল নাম আপডেট হয়েছে।');
    setTimeout(() => setSavedNotice(''), 2500);
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
          Shahin_Tech · Preferences & Cloud Sync
        </p>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mt-1">
          {isEn ? 'Settings' : 'সেটিংস (Settings)'}
        </h1>
      </div>

      {/* Language Preference */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <Languages className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              {isEn ? 'Website Language (English / Bangla)' : 'ওয়েবসাইটের ভাষা (বাংলা / English)'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {isEn
                ? 'Switch interface language anytime between English and Bangla.'
                : 'যেকোনো সময় ইংরেজি এবং বাংলা ভাষার মধ্যে পরিবর্তন করুন।'}
            </p>
          </div>
        </div>
        <div className="inline-flex items-center p-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 shrink-0 self-start sm:self-center">
          <button
            type="button"
            onClick={() => setLanguage('bn')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              !isEn ? 'bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            বাংলা (Bangla)
          </button>
          <button
            type="button"
            onClick={() => setLanguage('en')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              isEn ? 'bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            English
          </button>
        </div>
      </section>

      {/* Cloud Account */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Cloud className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Firebase Cloud Progress Sync
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {user
                  ? `Signed in as ${user.email || user.displayName} ${syncing ? '(Syncing...)' : '(Synced)'}`
                  : isEn
                    ? 'All features work offline in local mode; sign in with Google to sync progress across devices.'
                    : 'সাইন-ইন না করেও লোকাল মোডে সব ফিচার ব্যবহার করা যাবে; একাধিক ডিভাইসে সিঙ্ক করতে Google দিয়ে সাইন-ইন করুন।'}
              </p>
            </div>
          </div>
          {user ? (
            <button
              type="button"
              onClick={() => void logout()}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void loginWithGoogle()}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white whitespace-nowrap"
            >
              <LogIn className="w-4 h-4" />
              Sign in with Google
            </button>
          )}
        </div>
        {authError && <p className="text-xs text-red-600 dark:text-red-400">{authError}</p>}
      </section>

      {/* Profile Name */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <UserCheck className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          Student Display Name
        </h2>
        <div className="flex gap-3">
          <input
            type="text"
            maxLength={100}
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            className="flex-1 px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
          />
          <button
            type="button"
            onClick={() => void handleNameSave()}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-blue-600 text-white whitespace-nowrap"
          >
            Save Name
          </button>
        </div>
        {savedNotice && <p className="text-xs text-emerald-600 dark:text-emerald-400">{savedNotice}</p>}
      </section>

      {/* Theme Mode */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">Appearance (Dark / Light Mode)</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {isEn ? 'Current theme:' : 'বর্তমান থিম:'} {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
          </p>
        </div>
        <button
          type="button"
          onClick={toggleTheme}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          Switch to {theme === 'dark' ? 'Light' : 'Dark'}
        </button>
      </section>

      {/* Reset Local Cache */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">Reset Local Progress</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {isEn
              ? 'Reset locally cached learning progress in this browser (cloud data remains safe).'
              : 'এই ব্রাউজারের লোকাল লার্নিং ডেটা রিসেট করুন (ক্লাউড ডেটা মুছবে না)।'}
          </p>
        </div>
        <button
          type="button"
          onClick={resetLocalProgress}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg border border-red-300 dark:border-red-900 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Local Data
        </button>
      </section>
    </div>
  );
}

export function AboutDeveloperView() {
  const { language } = useAcademy();
  const isEn = language === 'en';

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
          Official Academy Information · Shahin_Tech
        </p>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mt-1">
          Basic Electronics
        </h1>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
        <div className="pb-4 border-b border-slate-200 dark:border-slate-800 space-y-1">
          <p className="text-xs text-slate-500 dark:text-slate-400">Official Developer & Founder</p>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Engr Muhammad Shahin</h2>
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            Office Brand: <span className="text-blue-600 dark:text-blue-400">Shahin_Tech</span> · App Name: Basic Electronics
          </p>
          <p className="text-sm text-blue-600 dark:text-blue-400 font-medium pt-1">
            Learn Electronics from Zero to Advanced Professional Level.
          </p>
        </div>

        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {isEn ? (
            <>
              <strong>Basic Electronics</strong> (Official Office Brand: <strong>Shahin_Tech</strong>, Developer:{' '}
              <strong>Engr Muhammad Shahin</strong>) is built for students, electricians, technicians, PCB repair
              engineers, and DIY builders. Our goal is to guide complete beginners step by step from zero foundational
              knowledge to professional circuit analysis, simulation, hardware projects, and troubleshooting in both
              English and Bangla.
            </>
          ) : (
            <>
              <strong>Basic Electronics</strong> (অফিশিয়াল ব্র্যান্ড: <strong>Shahin_Tech</strong>, ডেভেলপার:{' '}
              <strong>Engr Muhammad Shahin</strong>) তৈরি করা হয়েছে বাংলাদেশের এবং বাংলাভাষী সকল শিক্ষার্থী,
              ইলেকট্রিশিয়ান, টেকনিশিয়ান, পিসিবি রিপেয়ার ইঞ্জিনিয়ার ও DIY নির্মাতাদের জন্য। আমাদের লক্ষ্য হলো—যার
              ইলেকট্রনিক্স সম্পর্কে কোনো পূর্বজ্ঞান নেই, সে যেন সহজ বাংলায় ও সঠিক ইংরেজি ইঞ্জিনিয়ারিং পরিভাষায় ধাপে
              ধাপে শূন্য থেকে প্রফেশনাল লেভেল পর্যন্ত সার্কিট বোঝা, ডিজাইন, সিমুলেশন, প্রজেক্ট তৈরি এবং ট্রাবলশুটিংয়ে
              দক্ষ হয়ে উঠতে পারে।
            </>
          )}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2">
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
            <div className="font-bold text-slate-900 dark:text-white">8-in-1 Engineering Academy</div>
            <p className="text-slate-600 dark:text-slate-400">
              17-Module Curriculum · Virtual Circuit Lab · Circuit Design Studio · 25 Precision Calculators · Practical Workshop · PCB Engineering · Troubleshooting Lab · Verified Certification
            </p>
          </div>
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
            <div className="font-bold text-slate-900 dark:text-white">Quality & Safety Commitment</div>
            <p className="text-slate-600 dark:text-slate-400">
              {isEn
                ? 'All formulas, pinouts, and specifications are verified against official datasheets (TI, ON Semi, Infineon, IPC, IEC) with strict low-voltage laboratory safety standards.'
                : 'সমস্ত ফর্মুলা, পিনআউট এবং স্পেসিফিকেশন নির্ভরযোগ্য অফিশিয়াল ডেটাশিট (TI, ON Semi, Infineon, IPC, IEC) অনুযায়ী যাচাইকৃত এবং নিরাপদ লো-ভোল্টেজ ল্যাব প্র্যাকটিস অনুসরণ করে।'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
