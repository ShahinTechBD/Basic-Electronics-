/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUp,
  Award,
  BarChart3,
  BookMarked,
  BookOpen,
  Calculator,
  ClipboardCheck,
  Compass,
  Cpu,
  FolderKanban,
  Home,
  Info,
  Languages,
  LayoutDashboard,
  LogIn,
  LogOut,
  Mail,
  Menu,
  Moon,
  Search,
  Settings,
  ShieldAlert,
  Sun,
  Waypoints,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import { AcademyProvider, useAcademy } from './context/AcademyContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { WebsiteHomeView } from './views/WebsiteHomeView';
import { DashboardView, PathwayView } from './views/DashboardView';
import { CurriculumView } from './views/CurriculumView';
import { CalculatorsView } from './views/CalculatorsView';
import { SimulatorView } from './views/SimulatorView';
import { CircuitStudioView } from './views/CircuitStudioView';
import { ProjectsView } from './views/ProjectsView';
import { WorkshopPcbRepairView } from './views/WorkshopPcbRepairView';
import { ReferenceLibraryView } from './views/ReferenceLibraryView';
import { QuizCenterView } from './views/QuizCenterView';
import {
  AboutDeveloperView,
  CertificatesView,
  ProgressView,
  SettingsView,
} from './views/ProgressCertSettingsView';
import { ALL_LESSONS, ALL_MODULES } from './data/curriculumPart3';
import {
  COMPONENT_ENCYCLOPEDIA,
  ELECTRONICS_DICTIONARY,
  FORMULA_HANDBOOK,
} from './data/componentsAndReference';
import { PRACTICAL_PROJECTS, TROUBLESHOOTING_CASES } from './data/projectsAndRepair';
import type { NavSection } from './types/academy';

interface NavItem {
  id: NavSection;
  labelEn: string;
  labelBn: string;
  icon: typeof LayoutDashboard;
}

const NAV_GROUPS: { groupLabel: string; items: NavItem[] }[] = [
  {
    groupLabel: 'Website & Learning',
    items: [
      { id: 'home', labelEn: 'Home', labelBn: 'ওয়েবসাইট হোম', icon: Home },
      { id: 'dashboard', labelEn: 'Dashboard', labelBn: 'স্টুডেন্ট ড্যাশবোর্ড', icon: LayoutDashboard },
      { id: 'pathway', labelEn: '12-Level Path', labelBn: '১২-ধাপের রোডম্যাপ', icon: Compass },
      { id: 'curriculum', labelEn: '17 Modules', labelBn: 'বেসিক টু অ্যাডভান্সড', icon: BookOpen },
      { id: 'components', labelEn: 'Components', labelBn: 'কম্পোনেন্ট ও পিনআউট', icon: Cpu },
      { id: 'reference', labelEn: 'Reference', labelBn: 'ফর্মুলা ও ডিকশনারি', icon: BookMarked },
    ],
  },
  {
    groupLabel: 'Interactive Labs & Tools',
    items: [
      { id: 'simulator', labelEn: 'Virtual Lab', labelBn: 'ভার্চুয়াল সিমুলেটর', icon: Zap },
      { id: 'calculators', labelEn: 'Calculators', labelBn: '২৫টি ক্যালকুলেটর', icon: Calculator },
      { id: 'studio', labelEn: 'Circuit Studio', labelBn: 'সার্কিট ডিজাইন', icon: Waypoints },
      { id: 'projects', labelEn: 'Projects', labelBn: 'প্র্যাকটিক্যাল প্রজেক্ট', icon: FolderKanban },
    ],
  },
  {
    groupLabel: 'Workshop, Repair & Exam',
    items: [
      { id: 'workshop', labelEn: 'Workshop & PCB', labelBn: 'ইনস্ট্রুমেন্ট ও পিসিবি', icon: Wrench },
      { id: 'troubleshooting', labelEn: 'Troubleshooting', labelBn: 'রিপেয়ার ও ফল্ট ল্যাব', icon: ShieldAlert },
      { id: 'quiz', labelEn: 'Quiz & Exam', labelBn: 'পরীক্ষা কেন্দ্র', icon: ClipboardCheck },
      { id: 'safety', labelEn: 'Safety', labelBn: 'ইলেকট্রিক্যাল সেফটি', icon: ShieldAlert },
    ],
  },
  {
    groupLabel: 'Student & Info',
    items: [
      { id: 'progress', labelEn: 'Progress', labelBn: 'আমার অগ্রগতি', icon: BarChart3 },
      { id: 'certificates', labelEn: 'Certificates', labelBn: 'সার্টিফিকেট', icon: Award },
      { id: 'settings', labelEn: 'Settings', labelBn: 'সেটিংস ও ক্লাউড', icon: Settings },
      { id: 'about', labelEn: 'About', labelBn: 'পরিচিতি', icon: Info },
    ],
  },
];

const ALL_NAV_ITEMS = NAV_GROUPS.flatMap((g) => g.items);

function GlobalSearchModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { openLesson, setActiveSection, language } = useAcademy();
  const isEn = language === 'en';
  const [queryText, setQueryText] = useState('');

  useEffect(() => {
    if (!open) setQueryText('');
  }, [open]);

  const results = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    if (!q) return [];

    const matches: {
      id: string;
      type: string;
      title: string;
      subtitle: string;
      action: () => void;
    }[] = [];

    for (const lesson of ALL_LESSONS) {
      if (
        lesson.titleEn.toLowerCase().includes(q) ||
        lesson.titleBn.toLowerCase().includes(q) ||
        lesson.definitionEn.toLowerCase().includes(q) ||
        lesson.definitionBn.toLowerCase().includes(q)
      ) {
        matches.push({
          id: `lesson-${lesson.id}`,
          type: 'Lesson',
          title: lesson.titleBn,
          subtitle: `${lesson.titleEn} · ${lesson.level}`,
          action: () => {
            openLesson(lesson.id);
            onClose();
          },
        });
      }
      if (matches.length >= 8) break;
    }

    for (const mod of ALL_MODULES) {
      if (
        mod.titleEn.toLowerCase().includes(q) ||
        mod.titleBn.toLowerCase().includes(q) ||
        mod.topicsChecklist.some((t) => t.toLowerCase().includes(q))
      ) {
        const first = mod.lessons[0];
        matches.push({
          id: `mod-${mod.id}`,
          type: `Module ${String(mod.number).padStart(2, '0')}`,
          title: mod.titleBn,
          subtitle: mod.titleEn,
          action: () => {
            if (first) openLesson(first.id);
            else setActiveSection('curriculum');
            onClose();
          },
        });
      }
      if (matches.length >= 14) break;
    }

    for (const comp of COMPONENT_ENCYCLOPEDIA) {
      if (
        comp.name.toLowerCase().includes(q) ||
        comp.summaryBn.toLowerCase().includes(q) ||
        comp.datasheetRef.toLowerCase().includes(q)
      ) {
        matches.push({
          id: `comp-${comp.id}`,
          type: 'Component',
          title: comp.name,
          subtitle: `${comp.category} · ${comp.packageType}`,
          action: () => {
            setActiveSection('components');
            onClose();
          },
        });
      }
    }

    for (const form of FORMULA_HANDBOOK) {
      if (
        form.name.toLowerCase().includes(q) ||
        form.formula.toLowerCase().includes(q) ||
        form.noteBn.toLowerCase().includes(q)
      ) {
        matches.push({
          id: `form-${form.name}`,
          type: 'Formula',
          title: `${form.name}: ${form.formula}`,
          subtitle: form.noteBn,
          action: () => {
            setActiveSection('reference');
            onClose();
          },
        });
      }
    }

    for (const entry of ELECTRONICS_DICTIONARY) {
      if (
        entry.term.toLowerCase().includes(q) ||
        entry.definitionBn.toLowerCase().includes(q) ||
        entry.definitionEn.toLowerCase().includes(q)
      ) {
        matches.push({
          id: `dict-${entry.term}`,
          type: 'Dictionary',
          title: entry.term,
          subtitle: entry.definitionBn,
          action: () => {
            setActiveSection('reference');
            onClose();
          },
        });
      }
    }

    for (const proj of PRACTICAL_PROJECTS) {
      if (
        proj.titleEn.toLowerCase().includes(q) ||
        proj.titleBn.toLowerCase().includes(q)
      ) {
        matches.push({
          id: `proj-${proj.id}`,
          type: 'Project',
          title: proj.titleBn,
          subtitle: `${proj.titleEn} · ${proj.tier}`,
          action: () => {
            setActiveSection('projects');
            onClose();
          },
        });
      }
    }

    for (const fault of TROUBLESHOOTING_CASES) {
      if (
        fault.titleEn.toLowerCase().includes(q) ||
        fault.titleBn.toLowerCase().includes(q)
      ) {
        matches.push({
          id: `fault-${fault.id}`,
          type: 'Repair',
          title: fault.titleBn,
          subtitle: fault.titleEn,
          action: () => {
            setActiveSection('troubleshooting');
            onClose();
          },
        });
      }
    }

    return matches.slice(0, 20);
  }, [queryText, openLesson, setActiveSection, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-start justify-center p-4 pt-16 sm:pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            placeholder={
              isEn
                ? 'Search lessons, components (7805, 555, BC547), formulas, projects or faults...'
                : 'লেসন, কম্পোনেন্ট (7805, 555, BC547), ফর্মুলা, প্রজেক্ট বা ফল্ট খুঁজুন...'
            }
            className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {!queryText.trim() ? (
            <div className="p-6 text-center space-y-2">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                {isEn
                  ? 'Quick Search across Basic Electronics (Shahin_Tech)'
                  : 'Basic Electronics (Shahin_Tech) ওয়েবসাইটে দ্রুত খুঁজুন'}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isEn
                  ? "Examples: Ohm's Law, Resistor, MOSFET, NE555, LM7805, Buck Converter, Multimeter, Short Circuit"
                  : "উদাহরণ: Ohm's Law, Resistor, MOSFET, NE555, LM7805, Buck Converter, Multimeter, Short Circuit"}
              </p>
            </div>
          ) : results.length === 0 ? (
            <div className="p-6 text-center text-sm text-slate-500 dark:text-slate-400">
              {isEn
                ? `No results matched "${queryText}". Try a different keyword.`
                : `“${queryText}” এর সাথে কোনো ফলাফল মেলেনি। অন্য কীওয়ার্ড দিয়ে চেষ্টা করুন।`}
            </div>
          ) : (
            <div className="space-y-1">
              {results.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.action}
                  className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                  <span className="text-[11px] font-medium text-blue-600 dark:text-blue-400 shrink-0 mt-0.5">
                    {item.type}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function AcademyWebsiteShell() {
  const {
    activeSection,
    setActiveSection,
    theme,
    toggleTheme,
    language,
    setLanguage,
    user,
    displayName,
    loginWithGoogle,
    logout,
    lastLessonId,
    openLesson,
    completedLessonsCount,
    completionPercent,
  } = useAcademy();

  const isEn = language === 'en';

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Keyboard shortcuts: Ctrl/Cmd+K for search, Escape to close overlays
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Scroll to top when switching main view
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeSection]);

  const navigateTo = (id: NavSection) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  const jumpToHomeAnchor = (anchorId: string) => {
    setMobileMenuOpen(false);
    if (activeSection !== 'home') {
      setActiveSection('home');
      setTimeout(() => {
        document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderActiveView = () => {
    switch (activeSection) {
      case 'home':
        return <WebsiteHomeView />;
      case 'dashboard':
        return <DashboardView />;
      case 'pathway':
        return <PathwayView />;
      case 'curriculum':
        return <CurriculumView />;
      case 'components':
        return <ReferenceLibraryView key="components" initialTab="components" />;
      case 'reference':
        return <ReferenceLibraryView key="reference" initialTab="formulas" />;
      case 'simulator':
        return <SimulatorView />;
      case 'studio':
        return <CircuitStudioView />;
      case 'calculators':
        return <CalculatorsView />;
      case 'projects':
        return <ProjectsView />;
      case 'workshop':
        return <WorkshopPcbRepairView key="workshop" initialTab="instruments" />;
      case 'troubleshooting':
        return <WorkshopPcbRepairView key="troubleshooting" initialTab="troubleshooting" />;
      case 'safety':
        return <WorkshopPcbRepairView key="safety" initialTab="safety" />;
      case 'quiz':
        return <QuizCenterView />;
      case 'progress':
        return <ProgressView />;
      case 'certificates':
        return <CertificatesView />;
      case 'settings':
        return <SettingsView />;
      case 'about':
        return <AboutDeveloperView />;
      default:
        return <WebsiteHomeView />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      {/* STRICT 3-ZONE STICKY WEBSITE TOP BAR */}
      <header className="h-16 sticky top-0 z-30 bg-white/95 dark:bg-slate-950/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto h-full px-4 md:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Single clean wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="text-lg font-bold tracking-tight text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
          >
            Basic Electronics
          </button>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Primary website navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className={`hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'home'
                  ? 'text-blue-600 dark:text-blue-400 font-semibold underline underline-offset-8 decoration-2'
                  : ''
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => navigateTo('curriculum')}
              className={`hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'curriculum' || activeSection === 'pathway'
                  ? 'text-blue-600 dark:text-blue-400 font-semibold underline underline-offset-8 decoration-2'
                  : ''
              }`}
            >
              Courses
            </button>
            <button
              type="button"
              onClick={() => navigateTo('simulator')}
              className={`hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'simulator' || activeSection === 'studio'
                  ? 'text-blue-600 dark:text-blue-400 font-semibold underline underline-offset-8 decoration-2'
                  : ''
              }`}
            >
              Virtual Lab
            </button>
            <button
              type="button"
              onClick={() => navigateTo('calculators')}
              className={`hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'calculators'
                  ? 'text-blue-600 dark:text-blue-400 font-semibold underline underline-offset-8 decoration-2'
                  : ''
              }`}
            >
              Calculators
            </button>
            <button
              type="button"
              onClick={() => jumpToHomeAnchor('contact')}
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </button>
          </nav>

          {/* Zone 3: 1 Primary CTA + Mobile Menu Button */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => openLesson(lastLessonId)}
              className="hidden sm:inline-flex items-center px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              {completedLessonsCount > 0 ? 'Continue Learning' : 'Start Learning'}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open website menu"
              className="md:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* NON-STICKY ACADEMY DIRECTORY & UTILITY BAR */}
      <div className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-2.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Quick-access horizontal strip for all academy sections */}
          <div className="flex items-center gap-1 overflow-x-auto pb-1 lg:pb-0">
            {ALL_NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {item.labelEn}
                </button>
              );
            })}
          </div>

          {/* Utility controls: Language Switcher, Global Search, Theme Toggle, Google Sign-In */}
          <div className="flex items-center justify-between lg:justify-end gap-2 shrink-0 border-t lg:border-t-0 border-slate-100 dark:border-slate-800 pt-2 lg:pt-0">
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 lg:hidden">
              Shahin_Tech
            </span>
            <div className="flex items-center gap-2">
              {/* Bilingual Language Toggle */}
              <div
                role="group"
                aria-label="Language switcher"
                className="inline-flex items-center p-0.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 shrink-0"
              >
                <button
                  type="button"
                  onClick={() => setLanguage('bn')}
                  className={`px-2 py-1 text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap ${
                    !isEn
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  বাংলা
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`px-2 py-1 text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap ${
                    isEn
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  EN
                </button>
              </div>

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-blue-500 text-xs text-slate-600 dark:text-slate-300 transition-colors whitespace-nowrap shrink-0"
              >
                <Search className="w-3.5 h-3.5 text-slate-400" />
                <span>{isEn ? 'Search' : 'খুঁজুন'}</span>
                <span className="hidden xl:inline font-mono text-[10px] text-slate-400">
                  Ctrl K
                </span>
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle Dark or Light mode"
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors shrink-0"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {user ? (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => navigateTo('settings')}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 hover:border-blue-500 text-xs font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap shrink-0"
                  >
                    <span className="w-4 h-4 rounded bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold">
                      {displayName.slice(0, 1).toUpperCase()}
                    </span>
                    <span className="max-w-[100px] truncate">{displayName}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void logout()}
                    title="Sign Out"
                    aria-label="Sign Out"
                    className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-red-600 hover:border-red-300 dark:hover:border-red-900 transition-colors shrink-0"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => void loginWithGoogle()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 hover:border-blue-500 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors whitespace-nowrap shrink-0"
                >
                  <LogIn className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  <span>Sign In</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE SLIDE-OVER NAVIGATION DRAWER */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden bg-slate-950/60 backdrop-blur-xs"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-80 max-w-[85vw] h-full bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-16 px-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 shrink-0">
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  Basic Electronics
                </p>
                <p className="text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                  Shahin_Tech
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
              {NAV_GROUPS.map((group) => (
                <div key={group.groupLabel} className="space-y-1">
                  <p className="px-2.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                    {group.groupLabel}
                  </p>
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeSection === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => navigateTo(item.id)}
                        className={`w-full flex items-center gap-2.5 px-2.5 py-2.5 rounded-lg text-left transition-colors ${
                          isActive
                            ? 'bg-blue-600 text-white'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? 'text-white' : 'text-slate-400'
                          }`}
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold leading-tight truncate">
                            {item.labelEn}
                          </p>
                          <p
                            className={`text-[11px] leading-tight truncate mt-0.5 ${
                              isActive ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            {item.labelBn}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-3 shrink-0">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400">
                  <Languages className="w-3.5 h-3.5" />
                  {isEn ? 'Language' : 'ভাষা'}
                </span>
                <div className="inline-flex items-center p-0.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
                  <button
                    type="button"
                    onClick={() => setLanguage('bn')}
                    className={`px-2.5 py-1 text-[11px] font-semibold rounded-md ${
                      !isEn ? 'bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    বাংলা
                  </button>
                  <button
                    type="button"
                    onClick={() => setLanguage('en')}
                    className={`px-2.5 py-1 text-[11px] font-semibold rounded-md ${
                      isEn ? 'bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400">
                  {isEn ? 'Course Progress' : 'কোর্স অগ্রগতি'}
                </span>
                <span className="font-semibold text-slate-900 dark:text-white tabular-nums">
                  {completionPercent}%
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-blue-600 rounded-full"
                  style={{ width: `${completionPercent}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Shahin_Tech · Engr Muhammad Shahin
              </p>
            </div>
          </div>
        </div>
      )}

      {/* MAIN PAGE CONTENT */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-10">
        {renderActiveView()}
      </main>

      {/* MULTI-COLUMN WEBSITE FOOTER */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Brand & Office Info */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-base font-bold text-slate-900 dark:text-white leading-tight">
                    Basic Electronics
                  </p>
                  <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 leading-tight">
                    Official Office Brand: Shahin_Tech
                  </p>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 max-w-sm">
                {isEn
                  ? 'Learn Electronics from Zero to Advanced Professional Level. Complete bilingual electronics academy, virtual circuit laboratory, 25 precision calculators, and PCB repair training platform.'
                  : 'Learn Electronics from Zero to Advanced Professional Level. সহজ বাংলা ও সঠিক ইংরেজি ইঞ্জিনিয়ারিং পরিভাষায় সম্পূর্ণ ইলেকট্রনিক্স শিক্ষা ওয়েবসাইট, ভার্চুয়াল ল্যাব এবং পিসিবি রিপেয়ার একাডেমি।'}
              </p>
              <div className="space-y-1 text-xs">
                <p className="font-semibold text-slate-900 dark:text-white">
                  Developer: Engr Muhammad Shahin
                </p>
                <a
                  href="mailto:shahinelectronics66@gmail.com"
                  className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <Mail className="w-3.5 h-3.5" />
                  shahinelectronics66@gmail.com
                </a>
              </div>
            </div>

            {/* Curriculum Links */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-xs font-bold text-slate-900 dark:text-white">
                Courses & Curriculum
              </h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('home')}
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    Website Home (হোমপেজ)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('dashboard')}
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    Student Dashboard (ড্যাশবোর্ড)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('pathway')}
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    12-Level Guided Pathway
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('curriculum')}
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    17-Module Electronics Course
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('components')}
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    Components & Verified Pinouts
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('reference')}
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    Formulas, Dictionary & E12 Values
                  </button>
                </li>
              </ul>
            </div>

            {/* Interactive Labs & Tools */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-xs font-bold text-slate-900 dark:text-white">
                Interactive Labs & Tools
              </h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('simulator')}
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    Virtual Electronics Simulator
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('calculators')}
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    25 Precision Calculators
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('studio')}
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    Circuit Design Studio
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('projects')}
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    Practical Project Laboratory
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('workshop')}
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    Practical Workshop & PCB Design
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('troubleshooting')}
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    8-Step Troubleshooting Lab
                  </button>
                </li>
              </ul>
            </div>

            {/* Exams, Safety & Support */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-xs font-bold text-slate-900 dark:text-white">
                Academy & Support
              </h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('quiz')}
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    Quiz & Final Exam
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('certificates')}
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    Verified Certificates
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('safety')}
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    Electrical Safety
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToHomeAnchor('faq')}
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    FAQ (প্রশ্নোত্তর)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToHomeAnchor('contact')}
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    Contact Shahin_Tech
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('about')}
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    About Developer
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <p className="text-slate-500 dark:text-slate-400 text-center sm:text-left">
              © {new Date().getFullYear()}{' '}
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                Basic Electronics
              </span>{' '}
              · Office Brand:{' '}
              <span className="font-semibold text-blue-600 dark:text-blue-400">Shahin_Tech</span> ·
              Developed by Engr Muhammad Shahin
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              Back to Top
            </button>
          </div>
        </div>
      </footer>

      {/* Global Search Modal */}
      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AcademyProvider>
        <AcademyWebsiteShell />
      </AcademyProvider>
    </ErrorBoundary>
  );
}
