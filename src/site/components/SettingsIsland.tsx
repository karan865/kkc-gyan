import * as React from 'react';
import { SiteProviders } from '../providers/SiteProviders';
import { useExam } from '../../mobile/context/ExamContext';
import { useLanguage } from '../../mobile/context/LanguageContext';
import {
  exportProgress,
  importProgress,
  setAttempts,
  setRevisions,
  setMarkedMap,
  setMockSessions,
  setPlans,
  setStreakRecord,
} from '../../engine/storage';
import { Breadcrumb } from './Breadcrumb';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  AlertTriangle,
  Check,
  Download,
  GraduationCap,
  Keyboard,
  Languages,
  Monitor,
  Moon,
  Palette,
  ShieldCheck,
  Sun,
  Timer,
  Trash2,
  Upload,
} from 'lucide-react';
import { toast } from 'sonner';

export function SettingsIsland() {
  return (
    <SiteProviders>
      <SettingsInner />
    </SiteProviders>
  );
}

function SettingsInner() {
  const { activeExam, setActiveExam } = useExam();
  const { language, setLanguage } = useLanguage();

  const [theme, setTheme] = React.useState<'light' | 'dark' | 'system'>('system');
  const [textSize, setTextSize] = React.useState<'sm' | 'md' | 'lg'>('md');
  const [saveMode, setSaveMode] = React.useState<'strict' | 'auto'>('strict');
  const [fullscreenPref, setFullscreenPref] = React.useState(true);
  const [timerWarningsPref, setTimerWarningsPref] = React.useState(true);

  const [showResetModal, setShowResetModal] = React.useState(false);
  const [isResetting, setIsResetting] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    // Read theme
    try {
      const storedTheme = localStorage.getItem('theme') as any;
      if (storedTheme === 'light' || storedTheme === 'dark' || storedTheme === 'system') {
        setTheme(storedTheme);
      }

      const storedMode = localStorage.getItem('pref:examAnswerMode');
      if (storedMode === 'auto') setSaveMode('auto');

      const fs = localStorage.getItem('pref:examFullscreen');
      if (fs !== null) setFullscreenPref(fs === 'true');

      const tw = localStorage.getItem('pref:examTimerWarnings');
      if (tw !== null) setTimerWarningsPref(tw === 'true');

      const ts = localStorage.getItem('pref:textSize') as any;
      if (ts === 'sm' || ts === 'md' || ts === 'lg') setTextSize(ts);
    } catch {}
  }, []);

  const handleThemeChange = (newTheme: 'light' | 'dark' | 'system') => {
    setTheme(newTheme);
    try {
      localStorage.setItem('theme', newTheme);
      if (newTheme === 'dark') {
        document.documentElement.classList.add('dark');
        document.documentElement.setAttribute('data-theme', 'dark');
      } else if (newTheme === 'light') {
        document.documentElement.classList.remove('dark');
        document.documentElement.setAttribute('data-theme', 'light');
      } else {
        const isSysDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.documentElement.classList.toggle('dark', isSysDark);
        document.documentElement.setAttribute('data-theme', isSysDark ? 'dark' : 'light');
      }
    } catch {}
  };

  const handleSaveModeChange = (mode: 'strict' | 'auto') => {
    setSaveMode(mode);
    try {
      localStorage.setItem('pref:examAnswerMode', mode);
      toast.success(
        mode === 'strict'
          ? 'Exam mode: Answers recorded only on Save & Next'
          : 'Auto-save mode: Option clicks recorded immediately'
      );
    } catch {}
  };

  const handleToggleFullscreen = () => {
    const next = !fullscreenPref;
    setFullscreenPref(next);
    try {
      localStorage.setItem('pref:examFullscreen', next.toString());
    } catch {}
  };

  const handleToggleTimerWarnings = () => {
    const next = !timerWarningsPref;
    setTimerWarningsPref(next);
    try {
      localStorage.setItem('pref:examTimerWarnings', next.toString());
    } catch {}
  };

  const handleTextSizeChange = (sz: 'sm' | 'md' | 'lg') => {
    setTextSize(sz);
    try {
      localStorage.setItem('pref:textSize', sz);
      document.documentElement.style.fontSize = sz === 'sm' ? '15px' : sz === 'lg' ? '17px' : '16px';
    } catch {}
  };

  // Export JSON backup
  const handleExportBackup = async () => {
    try {
      const jsonStr = await exportProgress();
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const dateStr = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `ssc-cgl-practice-backup-${dateStr}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success('Backup file downloaded successfully!');
    } catch {
      toast.error('Failed to generate backup.');
    }
  };

  // Import JSON backup
  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      await importProgress(text);
      toast.success('Progress successfully restored from backup! Refreshing page…');
      setTimeout(() => {
        window.location.reload();
      }, 1200);
    } catch (err: any) {
      toast.error('Invalid backup file. Could not restore progress.');
    }
  };

  // Reset Progress
  const handleResetConfirm = async () => {
    setIsResetting(true);
    try {
      await setAttempts([]);
      await setRevisions({});
      await setMarkedMap({});
      await setMockSessions({});
      await setPlans({});
      await setStreakRecord({
        currentStreak: 0,
        longestStreak: 0,
        lastCompletedDate: null,
        totalCompletedDays: 0,
      });

      // Clear local storage keys
      try {
        const keysToRemove = Object.keys(localStorage).filter(
          (k) => k.startsWith('mock:') || k.startsWith('v1:') || k.startsWith('pref:')
        );
        keysToRemove.forEach((k) => localStorage.removeItem(k));
      } catch {}

      toast.success('All progress successfully reset.');
      setTimeout(() => {
        window.location.href = '/home';
      }, 1000);
    } catch {
      toast.error('Failed to reset progress.');
      setIsResetting(false);
      setShowResetModal(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* 1. Breadcrumb */}
      <Breadcrumb
        items={[
          { label: 'Home', href: '/home' },
          { label: 'Settings' },
        ]}
      />

      {/* 2. Page Head */}
      <div className="border-b border-[var(--border)] pb-4">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text)]">
          Settings & Local Data
        </h1>
        <p className="text-xs sm:text-sm text-[var(--text-3)] mt-1">
          Everything is stored locally on your device in IndexedDB and localStorage. No account or network connection required.
        </p>
      </div>

      {/* 3. Settings Cards Stack */}
      <div className="space-y-6">
        {/* Card 1: Exam Preference */}
        <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--sh-card)] space-y-4">
          <div className="flex items-center gap-2 font-display text-base font-bold text-[var(--text)]">
            <GraduationCap className="size-5 text-[var(--brand)]" />
            Target Examination
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <div>
              <div className="font-bold text-sm text-[var(--text)]">Active Exam Scope</div>
              <div className="text-xs text-[var(--text-3)] mt-0.5">
                Syllabus topics, practice sessions, full mock tests, and analytics will focus on this exam.
              </div>
            </div>

            <div className="flex items-center rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-1 text-xs shrink-0">
              <button
                onClick={() => setActiveExam('ssc-cgl')}
                className={`px-3.5 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 ${
                  activeExam.slug === 'ssc-cgl'
                    ? 'bg-white dark:bg-slate-800 text-[var(--brand)] shadow-xs'
                    : 'text-[var(--text-3)] hover:text-[var(--text)]'
                }`}
              >
                <span>🏆</span> SSC CGL
              </button>
              <button
                onClick={() => setActiveExam('jpsc')}
                className={`px-3.5 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 ${
                  activeExam.slug === 'jpsc'
                    ? 'bg-white dark:bg-slate-800 text-[var(--brand)] shadow-xs'
                    : 'text-[var(--text-3)] hover:text-[var(--text)]'
                }`}
              >
                <span>🏛️</span> JPSC
              </button>
            </div>
          </div>
        </div>

        {/* Card 2: Appearance & Language */}
        <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--sh-card)] space-y-5">
          <div className="flex items-center gap-2 font-display text-base font-bold text-[var(--text)]">
            <Palette className="size-5 text-[var(--brand)]" />
            Appearance & Language
          </div>

          <div className="divide-y divide-[var(--border)]">
            {/* Theme */}
            <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="font-bold text-sm text-[var(--text)]">Color Theme</div>
                <div className="text-xs text-[var(--text-3)] mt-0.5">
                  Choose between high-contrast light mode, dark mode, or follow your operating system.
                </div>
              </div>

              <div className="flex items-center rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-1 text-xs shrink-0">
                <button
                  onClick={() => handleThemeChange('light')}
                  className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition-colors ${
                    theme === 'light' ? 'bg-white dark:bg-slate-800 text-[var(--text)] shadow-xs' : 'text-[var(--text-3)]'
                  }`}
                >
                  <Sun className="size-3.5" /> Light
                </button>
                <button
                  onClick={() => handleThemeChange('dark')}
                  className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition-colors ${
                    theme === 'dark' ? 'bg-white dark:bg-slate-800 text-[var(--text)] shadow-xs' : 'text-[var(--text-3)]'
                  }`}
                >
                  <Moon className="size-3.5" /> Dark
                </button>
                <button
                  onClick={() => handleThemeChange('system')}
                  className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition-colors ${
                    theme === 'system' ? 'bg-white dark:bg-slate-800 text-[var(--text)] shadow-xs' : 'text-[var(--text-3)]'
                  }`}
                >
                  <Monitor className="size-3.5" /> System
                </button>
              </div>
            </div>

            {/* Language */}
            <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="font-bold text-sm text-[var(--text)]">Question Language Preference</div>
                <div className="text-xs text-[var(--text-3)] mt-0.5">
                  Bilingual questions can display both languages simultaneously or English / Hindi individually.
                </div>
              </div>

              <div className="flex items-center rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-1 text-xs shrink-0">
                <button
                  onClick={() => setLanguage('both')}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                    language === 'both' ? 'bg-white dark:bg-slate-800 text-[var(--text)] shadow-xs' : 'text-[var(--text-3)]'
                  }`}
                >
                  Both
                </button>
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                    language === 'en' ? 'bg-white dark:bg-slate-800 text-[var(--text)] shadow-xs' : 'text-[var(--text-3)]'
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => setLanguage('hi')}
                  className={`px-3 py-1.5 rounded-lg font-semibold font-hindi transition-colors ${
                    language === 'hi' ? 'bg-white dark:bg-slate-800 text-[var(--text)] shadow-xs' : 'text-[var(--text-3)]'
                  }`}
                >
                  हिन्दी
                </button>
              </div>
            </div>

            {/* Font Size */}
            <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="font-bold text-sm text-[var(--text)]">Question Text Size</div>
                <div className="text-xs text-[var(--text-3)] mt-0.5">
                  Adjust typography scale for comfortable screen reading.
                </div>
              </div>

              <div className="flex items-center rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-1 text-xs shrink-0">
                <button
                  onClick={() => handleTextSizeChange('sm')}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                    textSize === 'sm' ? 'bg-white dark:bg-slate-800 text-[var(--text)] shadow-xs' : 'text-[var(--text-3)]'
                  }`}
                >
                  A−
                </button>
                <button
                  onClick={() => handleTextSizeChange('md')}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                    textSize === 'md' ? 'bg-white dark:bg-slate-800 text-[var(--text)] shadow-xs' : 'text-[var(--text-3)]'
                  }`}
                >
                  A
                </button>
                <button
                  onClick={() => handleTextSizeChange('lg')}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                    textSize === 'lg' ? 'bg-white dark:bg-slate-800 text-[var(--text)] shadow-xs' : 'text-[var(--text-3)]'
                  }`}
                >
                  A+
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Mock Test Preferences */}
        <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--sh-card)] space-y-5">
          <div className="flex items-center gap-2 font-display text-base font-bold text-[var(--text)]">
            <Timer className="size-5 text-[var(--brand)]" />
            Mock Test Simulation Preferences
          </div>

          <div className="divide-y divide-[var(--border)]">
            {/* Answer saving mode */}
            <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="font-bold text-sm text-[var(--text)]">Default Answer Saving Mode</div>
                <div className="text-xs text-[var(--text-3)] mt-0.5">
                  Real Exam requires clicking Save & Next to record answers. Auto-Save records every click immediately.
                </div>
              </div>

              <div className="flex items-center rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-1 text-xs shrink-0">
                <button
                  onClick={() => handleSaveModeChange('strict')}
                  className={`px-3.5 py-1.5 rounded-lg font-bold transition-colors ${
                    saveMode === 'strict'
                      ? 'bg-white dark:bg-slate-800 text-[var(--brand)] shadow-xs'
                      : 'text-[var(--text-3)]'
                  }`}
                >
                  Real Exam (Strict)
                </button>
                <button
                  onClick={() => handleSaveModeChange('auto')}
                  className={`px-3.5 py-1.5 rounded-lg font-bold transition-colors ${
                    saveMode === 'auto'
                      ? 'bg-white dark:bg-slate-800 text-[var(--brand)] shadow-xs'
                      : 'text-[var(--text-3)]'
                  }`}
                >
                  Auto-Save
                </button>
              </div>
            </div>

            {/* Auto Fullscreen Switch */}
            <div className="py-3.5 flex items-center justify-between gap-4">
              <div>
                <div className="font-bold text-sm text-[var(--text)]">Auto Fullscreen on Test Launch</div>
                <div className="text-xs text-[var(--text-3)] mt-0.5">
                  Automatically request browser full-screen mode when entering the CBT exam arena.
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={fullscreenPref}
                onClick={handleToggleFullscreen}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  fullscreenPref ? 'bg-[var(--brand)]' : 'bg-slate-300 dark:bg-slate-700'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block size-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                    fullscreenPref ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Timer Warnings Switch */}
            <div className="py-3.5 flex items-center justify-between gap-4">
              <div>
                <div className="font-bold text-sm text-[var(--text)]">Timer Warning Announcements</div>
                <div className="text-xs text-[var(--text-3)] mt-0.5">
                  Display high-visibility warning notifications when 5 minutes and 1 minute remain in a section.
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={timerWarningsPref}
                onClick={handleToggleTimerWarnings}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  timerWarningsPref ? 'bg-[var(--brand)]' : 'bg-slate-300 dark:bg-slate-700'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block size-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                    timerWarningsPref ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Card 4: Local Data Backup & Reset */}
        <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--sh-card)] space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-display text-base font-bold text-[var(--text)]">
              <ShieldCheck className="size-5 text-emerald-600" />
              Your Local Data
            </div>
            <Badge variant="success" className="text-xs gap-1">
              <Check className="size-3" /> Stored on this device
            </Badge>
          </div>

          <div className="divide-y divide-[var(--border)]">
            {/* Backup */}
            <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="font-bold text-sm text-[var(--text)]">Export Data Backup</div>
                <div className="text-xs text-[var(--text-3)] mt-0.5">
                  Download a JSON archive of your attempts, revision queue, bookmarks, mock sessions, and study streaks.
                </div>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={handleExportBackup}
                className="gap-1.5 text-xs font-semibold shrink-0"
              >
                <Download className="size-4 text-[var(--brand)]" />
                Export Backup
              </Button>
            </div>

            {/* Restore */}
            <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="font-bold text-sm text-[var(--text)]">Restore from Backup</div>
                <div className="text-xs text-[var(--text-3)] mt-0.5">
                  Import a previously exported JSON backup file to restore your progress on this or another browser.
                </div>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleFileSelected}
                className="hidden"
              />

              <Button
                variant="outline"
                size="sm"
                onClick={handleImportClick}
                className="gap-1.5 text-xs font-semibold shrink-0"
              >
                <Upload className="size-4 text-emerald-600" />
                Import Backup
              </Button>
            </div>

            {/* Reset */}
            <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="font-bold text-sm text-rose-600 dark:text-rose-400">Reset All Learning Progress</div>
                <div className="text-xs text-[var(--text-3)] mt-0.5">
                  Permanently erase all question attempts, streak history, mock sessions, and revision queues from this browser.
                </div>
              </div>

              <Button
                variant="destructive"
                size="sm"
                onClick={() => setShowResetModal(true)}
                className="gap-1.5 text-xs font-semibold shrink-0"
              >
                <Trash2 className="size-4" />
                Reset Progress
              </Button>
            </div>
          </div>
        </div>

        {/* Card 5: Keyboard Shortcuts Guide */}
        <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--sh-card)] space-y-4">
          <div className="flex items-center gap-2 font-display text-base font-bold text-[var(--text)]">
            <Keyboard className="size-5 text-[var(--brand)]" />
            Global Keyboard Shortcuts Reference
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs text-[var(--text-2)]">
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-[var(--surface-2)]">
              <span>Command Palette Search</span>
              <kbd className="px-2 py-0.5 rounded bg-white dark:bg-slate-800 border border-[var(--border)] font-mono font-bold">Ctrl K</kbd>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-[var(--surface-2)]">
              <span>Keyboard Help Dialog</span>
              <kbd className="px-2 py-0.5 rounded bg-white dark:bg-slate-800 border border-[var(--border)] font-mono font-bold">?</kbd>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-[var(--surface-2)]">
              <span>Select Question Option</span>
              <kbd className="px-2 py-0.5 rounded bg-white dark:bg-slate-800 border border-[var(--border)] font-mono font-bold">1 – 4</kbd>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-[var(--surface-2)]">
              <span>Save & Next Question</span>
              <kbd className="px-2 py-0.5 rounded bg-white dark:bg-slate-800 border border-[var(--border)] font-mono font-bold">Enter</kbd>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-[var(--surface-2)]">
              <span>Mark Question for Review</span>
              <kbd className="px-2 py-0.5 rounded bg-white dark:bg-slate-800 border border-[var(--border)] font-mono font-bold">M</kbd>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-[var(--surface-2)]">
              <span>Clear Option Response</span>
              <kbd className="px-2 py-0.5 rounded bg-white dark:bg-slate-800 border border-[var(--border)] font-mono font-bold">C</kbd>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <p className="text-[11px] text-[var(--text-3)] text-center pt-2">
          SSC CGL Practice · 4,568 bilingual questions · data version 15333c1127f4 · Independent exam-prep simulation, not affiliated with SSC or JPSC.
        </p>
      </div>

      {/* Reset Confirmation Modal */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-2xl border border-rose-300 dark:border-rose-900 bg-[var(--surface)] p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-rose-600">
              <AlertTriangle className="size-6 shrink-0" />
              <h3 className="font-display text-lg font-bold">Confirm Full Reset?</h3>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-2)] leading-relaxed">
              This action will permanently delete all your question attempts, mock test scores, study streaks, and spaced revision progress from this device. <b>This cannot be undone.</b>
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <Button variant="ghost" onClick={() => setShowResetModal(false)}>
                Cancel
              </Button>
              <Button
                variant="destructive"
                disabled={isResetting}
                onClick={handleResetConfirm}
              >
                {isResetting ? 'Erasing Data…' : 'Yes, Delete Everything'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
