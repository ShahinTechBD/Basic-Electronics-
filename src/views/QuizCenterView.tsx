import { useEffect, useState } from 'react';
import { Award, BookOpen, CheckCircle2, ClipboardCheck, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_EXAMS } from '../data/quizzesData';
import { useAcademy } from '../context/AcademyContext';
import { SchematicDiagram } from '../components/SchematicDiagram';
import type { QuizExam } from '../types/academy';

export function QuizCenterView() {
  const { language, selectedQuizId, recordQuizAttempt, openLesson, quizAttempts } = useAcademy();
  const isEn = language === 'en';
  const [activeExam, setActiveExam] = useState<QuizExam | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedQuizId) {
      const found = QUIZ_EXAMS.find((q) => q.id === selectedQuizId);
      if (found) {
        setActiveExam(found);
        setAnswers({});
        setSubmitted(false);
      }
    }
  }, [selectedQuizId]);

  const startExam = (exam: QuizExam) => {
    setActiveExam(exam);
    setAnswers({});
    setSubmitted(false);
  };

  const handleSubmit = async () => {
    if (!activeExam) return;
    setSubmitted(true);

    let correctCount = 0;
    const weakSet = new Set<string>();
    activeExam.questions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) {
        correctCount++;
      } else {
        weakSet.add(q.topic);
      }
    });

    const totalCount = activeExam.questions.length;
    const score = Math.round((correctCount / Math.max(1, totalCount)) * 100);

    await recordQuizAttempt({
      quizId: activeExam.id,
      quizTitle: activeExam.titleEn,
      category: activeExam.category,
      score,
      correctCount,
      totalCount,
      weakTopics: Array.from(weakSet),
    });
  };

  if (!activeExam) {
    return (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            Shahin_Tech · Quiz & Examination Center · Topic MCQ, Component ID, Diagram, Numerical & Final Exam
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            {isEn ? 'Quiz & Examination Center' : 'কুইজ এবং পরীক্ষা কেন্দ্র (Examination Center)'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {isEn
              ? 'Get instant grading, detailed explanations, weak topic analysis, and direct revision lesson links after every assessment.'
              : 'প্রতিটি পরীক্ষার শেষে আপনার প্রাপ্ত নম্বর, ভুল উত্তরের বাংলা ব্যাখ্যা, দুর্বল টপিক এবং রিভিশন লেসনের সাজেশন পাবেন।'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {QUIZ_EXAMS.map((exam) => {
            const past = quizAttempts.filter((a) => a.quizId === exam.id);
            const best = past.length > 0 ? Math.max(...past.map((p) => p.score)) : null;
            return (
              <div
                key={exam.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>{exam.category} · {exam.difficulty}</span>
                    <span className="font-mono tabular-nums">{exam.questions.length} Qs</span>
                  </div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    {exam.titleEn}
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{exam.titleBn}</p>
                </div>

                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                  <div className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
                    {best !== null ? `Best: ${best}%` : `Pass: ${exam.passPercent}%`}
                  </div>
                  <button
                    type="button"
                    onClick={() => startExam(exam)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white whitespace-nowrap"
                  >
                    <ClipboardCheck className="w-3.5 h-3.5" />
                    Start Exam
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Active Exam or Results Screen
  const totalCount = activeExam.questions.length;
  const correctCount = activeExam.questions.filter((q) => answers[q.id] === q.correctIndex).length;
  const scorePercent = Math.round((correctCount / Math.max(1, totalCount)) * 100);
  const passed = scorePercent >= activeExam.passPercent;
  const missedQuestions = activeExam.questions.filter((q) => answers[q.id] !== q.correctIndex);
  const uniqueRevisionLessons = Array.from(new Set(missedQuestions.map((m) => m.lessonId)));

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">
            {activeExam.category} · Pass Mark {activeExam.passPercent}%
          </p>
          <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
            {isEn ? activeExam.titleEn : activeExam.titleBn}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setActiveExam(null)}
          className="px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          All Exams
        </button>
      </div>

      {/* Results Summary Card */}
      {submitted && (
        <div
          className={`rounded-xl border p-6 space-y-4 ${
            passed
              ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-900'
              : 'bg-amber-50/70 dark:bg-amber-950/30 border-amber-300 dark:border-amber-900'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Award className={`w-8 h-8 ${passed ? 'text-emerald-600' : 'text-amber-600'}`} />
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {passed ? 'অভিনন্দন! আপনি উত্তীর্ণ হয়েছেন (PASSED)' : 'আরও অনুশীলন প্রয়োজন (NEEDS REVISION)'}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300 font-mono tabular-nums">
                  Obtained Marks: {correctCount} / {totalCount} ({scorePercent}%) · Wrong: {totalCount - correctCount}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => startExam(activeExam)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-blue-600 text-white"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Retake Exam
            </button>
          </div>

          {missedQuestions.length > 0 && (
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                Weak Topics & Suggested Revision Lessons:
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                {Array.from(new Set(missedQuestions.map((m) => m.topic))).join('  ·  ')}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {uniqueRevisionLessons.map((lid) => (
                  <button
                    key={lid}
                    type="button"
                    onClick={() => openLesson(lid)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-blue-700 dark:text-blue-400 hover:border-blue-500"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Revise Lesson ({lid})
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Question List */}
      <div className="space-y-5">
        {activeExam.questions.map((q, idx) => {
          const picked = answers[q.id];
          const isCorrect = picked === q.correctIndex;
          return (
            <div
              key={q.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4"
            >
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span>
                  Question {idx + 1} of {totalCount} · {q.topic}
                </span>
                {submitted && (
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      isCorrect ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
                    }`}
                  >
                    {isCorrect ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                    {isCorrect ? 'Correct' : 'Incorrect'}
                  </span>
                )}
              </div>

              {q.schematic && <SchematicDiagram kind={q.schematic} compact />}

              <p className="text-sm font-semibold text-slate-900 dark:text-white leading-relaxed">
                {q.question}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((opt, oIdx) => {
                  const isPicked = picked === oIdx;
                  let style =
                    'border-slate-200 dark:border-slate-700 hover:border-blue-500 text-slate-800 dark:text-slate-200';
                  if (!submitted && isPicked) {
                    style = 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200 font-semibold';
                  } else if (submitted) {
                    if (oIdx === q.correctIndex) {
                      style = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200 font-semibold';
                    } else if (isPicked) {
                      style = 'border-red-500 bg-red-50 dark:bg-red-950/30 text-red-900 dark:text-red-200';
                    }
                  }
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                      className={`text-left px-3.5 py-2.5 text-xs rounded-lg border transition-colors ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950 p-3 rounded-lg">
                  <strong>ব্যাখ্যা (Explanation):</strong> {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!submitted && (
        <div className="flex items-center justify-between pt-2">
          <span className="text-xs text-slate-500 font-mono tabular-nums">
            Answered: {Object.keys(answers).length} / {totalCount}
          </span>
          <button
            type="button"
            disabled={Object.keys(answers).length < totalCount}
            onClick={() => void handleSubmit()}
            className="px-6 py-2.5 text-sm font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white"
          >
            Submit Examination
          </button>
        </div>
      )}
    </div>
  );
}
