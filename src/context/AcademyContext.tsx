import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
  signInWithGoogle,
  signOutUser,
} from '../lib/firebase';
import { ALL_LESSONS } from '../data/curriculumPart3';
import type {
  CertificateRecord,
  LessonProgressState,
  NavSection,
  QuizAttemptRecord,
  SavedCircuitDesign,
} from '../types/academy';

const STORAGE_KEY = 'shahin_tech_electronics_state_v1';

interface LocalPersistedState {
  theme: 'light' | 'dark';
  language: 'bn' | 'en';
  displayName: string;
  lastLessonId: string;
  safetyAcknowledged: boolean;
  lessonStates: Record<string, LessonProgressState>;
  quizAttempts: QuizAttemptRecord[];
  savedCircuits: SavedCircuitDesign[];
  certificates: CertificateRecord[];
}

const DEFAULT_STATE: LocalPersistedState = {
  theme: 'light',
  language: 'bn',
  displayName: 'Guest Student',
  lastLessonId: 'm1-l1',
  safetyAcknowledged: false,
  lessonStates: {},
  quizAttempts: [],
  savedCircuits: [],
  certificates: [],
};

function readLocalState(): LocalPersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<LocalPersistedState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      lessonStates: parsed.lessonStates || {},
      quizAttempts: Array.isArray(parsed.quizAttempts) ? parsed.quizAttempts : [],
      savedCircuits: Array.isArray(parsed.savedCircuits) ? parsed.savedCircuits : [],
      certificates: Array.isArray(parsed.certificates) ? parsed.certificates : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function sanitizeId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 80);
  return cleaned || `item-${Date.now()}`;
}

interface AcademyContextValue {
  // Navigation
  activeSection: NavSection;
  setActiveSection: (s: NavSection) => void;
  selectedLessonId: string;
  openLesson: (lessonId: string) => void;
  selectedQuizId: string | null;
  openQuiz: (quizId: string) => void;

  // Theme & Language
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  language: 'bn' | 'en';
  setLanguage: (lang: 'bn' | 'en') => void;
  toggleLanguage: () => void;

  // Auth & Profile
  user: User | null;
  authReady: boolean;
  syncing: boolean;
  authError: string | null;
  displayName: string;
  updateDisplayName: (name: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;

  // Progress & Data
  lastLessonId: string;
  safetyAcknowledged: boolean;
  acknowledgeSafety: () => Promise<void>;
  lessonStates: Record<string, LessonProgressState>;
  toggleLessonComplete: (lessonId: string, moduleId: string) => Promise<void>;
  toggleLessonBookmark: (lessonId: string, moduleId: string) => Promise<void>;
  saveLessonNote: (lessonId: string, moduleId: string, note: string) => Promise<void>;

  quizAttempts: QuizAttemptRecord[];
  recordQuizAttempt: (attempt: Omit<QuizAttemptRecord, 'id' | 'createdAtIso'>) => Promise<void>;

  savedCircuits: SavedCircuitDesign[];
  saveCircuitDesign: (design: Omit<SavedCircuitDesign, 'updatedAtIso'>) => Promise<void>;
  deleteCircuitDesign: (circuitId: string) => Promise<void>;

  certificates: CertificateRecord[];
  issueCertificateIfEligible: (studentName: string) => Promise<{ ok: boolean; message: string }>;

  completionPercent: number;
  completedLessonsCount: number;
  totalLessonsCount: number;
  bestFinalExamScore: number;
  resetLocalProgress: () => void;
}

const AcademyContext = createContext<AcademyContextValue | null>(null);

export function AcademyProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<LocalPersistedState>(() => readLocalState());
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    () => readLocalState().lastLessonId || 'm1-l1'
  );
  const [selectedQuizId, setSelectedQuizId] = useState<string | null>(null);

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Sync HTML .dark class and lang attribute
  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.lang = state.language === 'en' ? 'en' : 'bn';
  }, [state.theme, state.language]);

  // Persist local cache whenever state updates
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const completedLessonsCount = useMemo(
    () => Object.values(state.lessonStates).filter((l) => l.completed).length,
    [state.lessonStates]
  );

  const totalLessonsCount = ALL_LESSONS.length;

  const completionPercent = useMemo(() => {
    if (totalLessonsCount === 0) return 0;
    return Math.round((completedLessonsCount / totalLessonsCount) * 100);
  }, [completedLessonsCount, totalLessonsCount]);

  const bestFinalExamScore = useMemo(() => {
    const finals = state.quizAttempts.filter((a) => a.quizId === 'quiz-final-exam');
    if (finals.length === 0) return 0;
    return Math.max(...finals.map((f) => f.score));
  }, [state.quizAttempts]);

  // Ensure parent user document exists in Firestore (Master Gate)
  const ensureUserProfileDoc = useCallback(
    async (firebaseUser: User, current: LocalPersistedState) => {
      const uid = firebaseUser.uid;
      const profilePath = `users/${uid}`;
      const profileRef = doc(db, 'users', uid);
      try {
        const snap = await getDoc(profileRef);
        if (!snap.exists()) {
          const safeName = (firebaseUser.displayName || current.displayName || 'Student').slice(0, 100);
          await setDoc(profileRef, {
            uid,
            displayName: safeName,
            lastLessonId: sanitizeId(current.lastLessonId || 'm1-l1'),
            theme: current.theme,
            safetyAcknowledged: current.safetyAcknowledged,
            completedLessonsCount: Object.values(current.lessonStates).filter((l) => l.completed).length,
            completedQuizzesCount: current.quizAttempts.length,
            averageQuizScore:
              current.quizAttempts.length > 0
                ? Math.round(
                    current.quizAttempts.reduce((acc, q) => acc + q.score, 0) /
                      current.quizAttempts.length
                  )
                : 0,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          return safeName;
        }
        return (snap.data()?.displayName as string) || firebaseUser.displayName || 'Student';
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, profilePath);
      }
    },
    []
  );

  // Hydrate cloud state on login (bounded one-time reads for quota efficiency)
  const loadCloudData = useCallback(
    async (firebaseUser: User) => {
      setSyncing(true);
      const uid = firebaseUser.uid;
      try {
        const currentLocal = readLocalState();
        const resolvedName = await ensureUserProfileDoc(firebaseUser, currentLocal);

        const profileSnap = await getDoc(doc(db, 'users', uid));
        const profileData = profileSnap.exists() ? profileSnap.data() : null;

        const [lessonsSnap, quizzesSnap, circuitsSnap, certsSnap] = await Promise.all([
          getDocs(
            query(
              collection(db, 'users', uid, 'lessonStates'),
              where('userId', '==', uid),
              limit(200)
            )
          ),
          getDocs(
            query(
              collection(db, 'users', uid, 'quizAttempts'),
              where('userId', '==', uid),
              orderBy('createdAt', 'desc'),
              limit(50)
            )
          ),
          getDocs(
            query(
              collection(db, 'users', uid, 'circuits'),
              where('userId', '==', uid),
              orderBy('updatedAt', 'desc'),
              limit(30)
            )
          ),
          getDocs(
            query(
              collection(db, 'users', uid, 'certificates'),
              where('userId', '==', uid),
              limit(10)
            )
          ),
        ]);

        const mergedLessons: Record<string, LessonProgressState> = { ...currentLocal.lessonStates };
        lessonsSnap.forEach((d) => {
          const data = d.data();
          mergedLessons[d.id] = {
            lessonId: String(data.lessonId || d.id),
            moduleId: String(data.moduleId || ''),
            completed: Boolean(data.completed),
            bookmarked: Boolean(data.bookmarked),
            note: String(data.note || ''),
            updatedAtIso: data.updatedAt?.toDate?.()?.toISOString?.() || new Date().toISOString(),
          };
        });

        const cloudQuizzes: QuizAttemptRecord[] = quizzesSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            quizId: String(data.quizId || ''),
            quizTitle: String(data.quizTitle || ''),
            category: String(data.category || ''),
            score: Number(data.score || 0),
            correctCount: Number(data.correctCount || 0),
            totalCount: Number(data.totalCount || 1),
            weakTopics: Array.isArray(data.weakTopics) ? data.weakTopics.map(String) : [],
            createdAtIso: data.createdAt?.toDate?.()?.toISOString?.() || new Date().toISOString(),
          };
        });

        const cloudCircuits: SavedCircuitDesign[] = circuitsSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            name: String(data.name || 'Untitled Circuit'),
            difficulty: (data.difficulty as SavedCircuitDesign['difficulty']) || 'beginner',
            description: String(data.description || ''),
            components: Array.isArray(data.components) ? data.components : [],
            wires: Array.isArray(data.wires) ? data.wires : [],
            updatedAtIso: data.updatedAt?.toDate?.()?.toISOString?.() || new Date().toISOString(),
          };
        });

        const cloudCerts: CertificateRecord[] = certsSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            studentName: String(data.studentName || resolvedName),
            trackTitle: String(data.trackTitle || 'Basic Electronics Professional Track'),
            completionPercent: Number(data.completionPercent || 100),
            examScore: Number(data.examScore || 75),
            certificateCode: String(data.certificateCode || d.id),
            issuedAtIso: data.issuedAt?.toDate?.()?.toISOString?.() || new Date().toISOString(),
          };
        });

        setState((prev) => ({
          ...prev,
          displayName: String(profileData?.displayName || resolvedName || prev.displayName),
          lastLessonId: String(profileData?.lastLessonId || prev.lastLessonId),
          theme: profileData?.theme === 'dark' || profileData?.theme === 'light' ? profileData.theme : prev.theme,
          safetyAcknowledged: Boolean(profileData?.safetyAcknowledged || prev.safetyAcknowledged),
          lessonStates: mergedLessons,
          quizAttempts: cloudQuizzes.length > 0 ? cloudQuizzes : prev.quizAttempts,
          savedCircuits: cloudCircuits.length > 0 ? cloudCircuits : prev.savedCircuits,
          certificates: cloudCerts.length > 0 ? cloudCerts : prev.certificates,
        }));
      } catch (err) {
        console.error('Cloud hydration error:', err);
      } finally {
        setSyncing(false);
      }
    },
    [ensureUserProfileDoc]
  );

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
      if (firebaseUser) {
        void loadCloudData(firebaseUser);
      }
    });
    return unsub;
  }, [loadCloudData]);

  const loginWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sign-in cancelled or failed.';
      setAuthError(msg);
    }
  }, []);

  const logout = useCallback(async () => {
    setAuthError(null);
    await signOutUser();
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => {
      const nextTheme = prev.theme === 'dark' ? 'light' : 'dark';
      if (user) {
        void updateDoc(doc(db, 'users', user.uid), {
          theme: nextTheme,
          displayName: prev.displayName.slice(0, 100) || 'Student',
          updatedAt: serverTimestamp(),
        }).catch((err) => console.error('Theme sync error:', err));
      }
      return { ...prev, theme: nextTheme };
    });
  }, [user]);

  const setLanguage = useCallback((lang: 'bn' | 'en') => {
    setState((prev) => ({ ...prev, language: lang }));
  }, []);

  const toggleLanguage = useCallback(() => {
    setState((prev) => ({ ...prev, language: prev.language === 'bn' ? 'en' : 'bn' }));
  }, []);

  const updateDisplayName = useCallback(
    async (rawName: string) => {
      const trimmed = rawName.trim().slice(0, 100);
      if (!trimmed) return;
      setState((prev) => ({ ...prev, displayName: trimmed }));
      if (user) {
        const path = `users/${user.uid}`;
        try {
          await updateDoc(doc(db, 'users', user.uid), {
            displayName: trimmed,
            theme: state.theme,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, path);
        }
      }
    },
    [user, state.theme]
  );

  const openLesson = useCallback(
    (lessonId: string) => {
      const safeId = sanitizeId(lessonId);
      setSelectedLessonId(safeId);
      setActiveSection('curriculum');
      setState((prev) => ({ ...prev, lastLessonId: safeId }));
      if (user) {
        void updateDoc(doc(db, 'users', user.uid), {
          lastLessonId: safeId,
          updatedAt: serverTimestamp(),
        }).catch((err) => console.error('Last lesson sync error:', err));
      }
    },
    [user]
  );

  const openQuiz = useCallback((quizId: string) => {
    setSelectedQuizId(quizId);
    setActiveSection('quiz');
  }, []);

  const acknowledgeSafety = useCallback(async () => {
    setState((prev) => ({ ...prev, safetyAcknowledged: true }));
    if (user) {
      const path = `users/${user.uid}`;
      try {
        await updateDoc(doc(db, 'users', user.uid), {
          safetyAcknowledged: true,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, path);
      }
    }
  }, [user]);

  const upsertLessonState = useCallback(
    async (
      lessonId: string,
      moduleId: string,
      updater: (existing: LessonProgressState) => LessonProgressState
    ) => {
      const safeLessonId = sanitizeId(lessonId);
      const safeModuleId = sanitizeId(moduleId);

      let nextRecord!: LessonProgressState;
      let nextCompletedCount = 0;

      setState((prev) => {
        const existing: LessonProgressState = prev.lessonStates[safeLessonId] || {
          lessonId: safeLessonId,
          moduleId: safeModuleId,
          completed: false,
          bookmarked: false,
          note: '',
          updatedAtIso: new Date().toISOString(),
        };
        nextRecord = {
          ...updater(existing),
          lessonId: safeLessonId,
          moduleId: safeModuleId,
          note: updater(existing).note.slice(0, 3000),
          updatedAtIso: new Date().toISOString(),
        };
        const nextMap = { ...prev.lessonStates, [safeLessonId]: nextRecord };
        nextCompletedCount = Object.values(nextMap).filter((l) => l.completed).length;
        return { ...prev, lessonStates: nextMap, lastLessonId: safeLessonId };
      });

      if (user && nextRecord) {
        const path = `users/${user.uid}/lessonStates/${safeLessonId}`;
        try {
          await setDoc(doc(db, 'users', user.uid, 'lessonStates', safeLessonId), {
            userId: user.uid,
            lessonId: safeLessonId,
            moduleId: safeModuleId,
            completed: nextRecord.completed,
            bookmarked: nextRecord.bookmarked,
            note: nextRecord.note.slice(0, 3000),
            updatedAt: serverTimestamp(),
          });
          await updateDoc(doc(db, 'users', user.uid), {
            completedLessonsCount: nextCompletedCount,
            lastLessonId: safeLessonId,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, path);
        }
      }
    },
    [user]
  );

  const toggleLessonComplete = useCallback(
    async (lessonId: string, moduleId: string) => {
      await upsertLessonState(lessonId, moduleId, (ex) => ({
        ...ex,
        completed: !ex.completed,
      }));
    },
    [upsertLessonState]
  );

  const toggleLessonBookmark = useCallback(
    async (lessonId: string, moduleId: string) => {
      await upsertLessonState(lessonId, moduleId, (ex) => ({
        ...ex,
        bookmarked: !ex.bookmarked,
      }));
    },
    [upsertLessonState]
  );

  const saveLessonNote = useCallback(
    async (lessonId: string, moduleId: string, note: string) => {
      await upsertLessonState(lessonId, moduleId, (ex) => ({
        ...ex,
        note: note.slice(0, 3000),
      }));
    },
    [upsertLessonState]
  );

  const recordQuizAttempt = useCallback(
    async (attempt: Omit<QuizAttemptRecord, 'id' | 'createdAtIso'>) => {
      const attemptId = sanitizeId(`att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`);
      const sanitizedWeak = attempt.weakTopics.slice(0, 15).map((t) => t.slice(0, 120));
      const newRecord: QuizAttemptRecord = {
        ...attempt,
        id: attemptId,
        quizId: sanitizeId(attempt.quizId),
        quizTitle: attempt.quizTitle.slice(0, 160),
        category: attempt.category.slice(0, 64),
        weakTopics: sanitizedWeak,
        createdAtIso: new Date().toISOString(),
      };

      let nextCount = 0;
      let nextAvg = 0;

      setState((prev) => {
        const nextList = [newRecord, ...prev.quizAttempts].slice(0, 50);
        nextCount = nextList.length;
        nextAvg = Math.round(nextList.reduce((acc, q) => acc + q.score, 0) / nextList.length);
        return { ...prev, quizAttempts: nextList };
      });

      if (user) {
        const path = `users/${user.uid}/quizAttempts/${attemptId}`;
        try {
          await setDoc(doc(db, 'users', user.uid, 'quizAttempts', attemptId), {
            userId: user.uid,
            quizId: newRecord.quizId,
            quizTitle: newRecord.quizTitle,
            category: newRecord.category,
            score: Math.min(100, Math.max(0, newRecord.score)),
            correctCount: newRecord.correctCount,
            totalCount: Math.max(1, newRecord.totalCount),
            weakTopics: sanitizedWeak,
            createdAt: serverTimestamp(),
          });
          await updateDoc(doc(db, 'users', user.uid), {
            completedQuizzesCount: nextCount,
            averageQuizScore: nextAvg,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, path);
        }
      }
    },
    [user]
  );

  const saveCircuitDesign = useCallback(
    async (design: Omit<SavedCircuitDesign, 'updatedAtIso'>) => {
      const safeId = sanitizeId(design.id || `cir-${Date.now()}`);
      const boundedComponents = design.components.slice(0, 60);
      const boundedWires = design.wires.slice(0, 120);
      const record: SavedCircuitDesign = {
        ...design,
        id: safeId,
        name: (design.name.trim() || 'Untitled Schematic').slice(0, 120),
        description: design.description.slice(0, 600),
        components: boundedComponents,
        wires: boundedWires,
        updatedAtIso: new Date().toISOString(),
      };

      let isUpdate = false;
      setState((prev) => {
        isUpdate = prev.savedCircuits.some((c) => c.id === safeId);
        const filtered = prev.savedCircuits.filter((c) => c.id !== safeId);
        return { ...prev, savedCircuits: [record, ...filtered].slice(0, 30) };
      });

      if (user) {
        const path = `users/${user.uid}/circuits/${safeId}`;
        const ref = doc(db, 'users', user.uid, 'circuits', safeId);
        try {
          if (isUpdate) {
            await updateDoc(ref, {
              name: record.name,
              difficulty: record.difficulty,
              description: record.description,
              components: boundedComponents,
              wires: boundedWires,
              updatedAt: serverTimestamp(),
            });
          } else {
            await setDoc(ref, {
              userId: user.uid,
              name: record.name,
              difficulty: record.difficulty,
              description: record.description,
              components: boundedComponents,
              wires: boundedWires,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, path);
        }
      }
    },
    [user]
  );

  const deleteCircuitDesign = useCallback(
    async (circuitId: string) => {
      const safeId = sanitizeId(circuitId);
      setState((prev) => ({
        ...prev,
        savedCircuits: prev.savedCircuits.filter((c) => c.id !== safeId),
      }));
      if (user) {
        const path = `users/${user.uid}/circuits/${safeId}`;
        try {
          await deleteDoc(doc(db, 'users', user.uid, 'circuits', safeId));
        } catch (err) {
          handleFirestoreError(err, OperationType.DELETE, path);
        }
      }
    },
    [user]
  );

  const issueCertificateIfEligible = useCallback(
    async (rawStudentName: string): Promise<{ ok: boolean; message: string }> => {
      if (completionPercent < 80) {
        return {
          ok: false,
          message: `সার্টিফিকেট অর্জনের জন্য অন্তত ৮০% লেসন সম্পন্ন করতে হবে (বর্তমান: ${completionPercent}%)।`,
        };
      }
      if (bestFinalExamScore < 75) {
        return {
          ok: false,
          message: `অফিশিয়াল ফাইনাল পরীক্ষায় অন্তত ৭৫% নম্বর পেতে হবে (বর্তমান সর্বোচ্চ: ${bestFinalExamScore}%)।`,
        };
      }

      const studentName = (rawStudentName.trim() || state.displayName || 'Student').slice(0, 100);
      const certId = 'cert-basic-electronics-pro';
      const certCode = `STBE-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

      const newCert: CertificateRecord = {
        id: certId,
        studentName,
        trackTitle: 'Basic to Advanced Electronics Engineering',
        completionPercent,
        examScore: bestFinalExamScore,
        certificateCode: certCode,
        issuedAtIso: new Date().toISOString(),
      };

      setState((prev) => ({
        ...prev,
        certificates: [newCert, ...prev.certificates.filter((c) => c.id !== certId)],
      }));

      if (user) {
        const path = `users/${user.uid}/certificates/${certId}`;
        try {
          await setDoc(doc(db, 'users', user.uid, 'certificates', certId), {
            userId: user.uid,
            studentName: newCert.studentName,
            trackTitle: newCert.trackTitle,
            completionPercent: newCert.completionPercent,
            examScore: newCert.examScore,
            certificateCode: newCert.certificateCode,
            issuedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, path);
        }
      }

      return {
        ok: true,
        message: 'অভিনন্দন! আপনার যাচাইকৃত সার্টিফিকেট ইস্যু করা হয়েছে।',
      };
    },
    [completionPercent, bestFinalExamScore, state.displayName, user]
  );

  const resetLocalProgress = useCallback(() => {
    setState((prev) => ({
      ...DEFAULT_STATE,
      theme: prev.theme,
      language: prev.language,
      displayName: prev.displayName,
    }));
  }, []);

  const value: AcademyContextValue = {
    activeSection,
    setActiveSection,
    selectedLessonId,
    openLesson,
    selectedQuizId,
    openQuiz,
    theme: state.theme,
    toggleTheme,
    language: state.language,
    setLanguage,
    toggleLanguage,
    user,
    authReady,
    syncing,
    authError,
    displayName: state.displayName,
    updateDisplayName,
    loginWithGoogle,
    logout,
    lastLessonId: state.lastLessonId,
    safetyAcknowledged: state.safetyAcknowledged,
    acknowledgeSafety,
    lessonStates: state.lessonStates,
    toggleLessonComplete,
    toggleLessonBookmark,
    saveLessonNote,
    quizAttempts: state.quizAttempts,
    recordQuizAttempt,
    savedCircuits: state.savedCircuits,
    saveCircuitDesign,
    deleteCircuitDesign,
    certificates: state.certificates,
    issueCertificateIfEligible,
    completionPercent,
    completedLessonsCount,
    totalLessonsCount,
    bestFinalExamScore,
    resetLocalProgress,
  };

  return <AcademyContext.Provider value={value}>{children}</AcademyContext.Provider>;
}

export function useAcademy() {
  const ctx = useContext(AcademyContext);
  if (!ctx) throw new Error('useAcademy must be used inside AcademyProvider');
  return ctx;
}
