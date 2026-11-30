import * as React from 'react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useExam } from '../../mobile/context/ExamContext';
import { useLanguage } from '../../mobile/context/LanguageContext';
import { useTheme } from '../providers/ThemeProvider';
import {
  Award,
  BookOpen,
  Bookmark,
  CalendarCheck2,
  ChevronRight,
  Flame,
  Languages,
  LayoutDashboard,
  Moon,
  RotateCcw,
  Settings,
  Sun,
  Timer,
  X,
} from 'lucide-react';

interface MobileMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  counts: { streak: number; revisionDue: number; planPending: number };
  onOpenExamPicker: () => void;
}

export function MobileMenu({
  open,
  onOpenChange,
  counts,
  onOpenExamPicker,
}: MobileMenuProps) {
  const { activeExam } = useExam();
  const { language, setLanguage } = useLanguage();
  const { resolvedTheme, toggleTheme } = useTheme();

  const handleNav = (url: string) => {
    onOpenChange(false);
    window.location.href = url;
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="flex w-[320px] flex-col p-0">
        <SheetHeader className="border-b border-[var(--border)] p-4 text-left">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="grid size-8 place-items-center rounded-lg bg-[var(--brand-50)] text-base">
                🎯
              </span>
              <SheetTitle className="text-base font-bold text-[var(--text)]">
                SSC CGL <span className="text-[var(--brand)]">Practice</span>
              </SheetTitle>
            </div>
          </div>
          <SheetDescription className="text-xs text-[var(--text-3)]">
            Active exam: <span className="font-semibold text-[var(--text)]">{activeExam.name}</span>
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-4 py-3">
          {/* Active Exam Switcher pill */}
          <div
            onClick={() => {
              onOpenChange(false);
              onOpenExamPicker();
            }}
            className="flex cursor-pointer items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-2.5 transition-colors hover:border-[var(--brand-200)]"
          >
            <div className="flex items-center gap-2">
              <span className="text-lg">{activeExam.icon}</span>
              <div>
                <p className="text-xs font-semibold text-[var(--text)]">{activeExam.name}</p>
                <p className="text-[11px] text-[var(--text-3)]">Tap to switch exam</p>
              </div>
            </div>
            <ChevronRight className="size-4 text-[var(--text-3)]" />
          </div>

          {/* Primary Nav Links */}
          <div className="mt-4 flex flex-col gap-1">
            <button
              onClick={() => handleNav('/home')}
              className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-semibold text-[var(--text)] hover:bg-[var(--surface-2)]"
            >
              <span className="flex items-center gap-2.5">
                <LayoutDashboard className="size-4 text-[var(--brand)]" /> My Dashboard
              </span>
            </button>

            <button
              onClick={() => handleNav(`/exam/${activeExam.slug}/#syllabus`)}
              className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-semibold text-[var(--text)] hover:bg-[var(--surface-2)]"
            >
              <span className="flex items-center gap-2.5">
                <BookOpen className="size-4 text-emerald-600" /> Practice
              </span>
            </button>

            <button
              onClick={() => handleNav('/mock')}
              className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-semibold text-[var(--text)] hover:bg-[var(--surface-2)]"
            >
              <span className="flex items-center gap-2.5">
                <Timer className="size-4 text-emerald-600" /> Mock Tests
              </span>
              <Badge variant="free" className="text-[10px]">FREE</Badge>
            </button>

            <button
              onClick={() => handleNav('/plan')}
              className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-semibold text-[var(--text)] hover:bg-[var(--surface-2)]"
            >
              <span className="flex items-center gap-2.5">
                <CalendarCheck2 className="size-4 text-indigo-600" /> Study Plan
              </span>
              {counts.streak > 0 && (
                <Badge variant="brand" className="text-[10.5px]">
                  <Flame className="mr-0.5 size-3 text-orange-400" /> {counts.streak}
                </Badge>
              )}
            </button>

            <button
              onClick={() => handleNav('/revision')}
              className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-semibold text-[var(--text)] hover:bg-[var(--surface-2)]"
            >
              <span className="flex items-center gap-2.5">
                <RotateCcw className="size-4 text-orange-600" /> Revision
              </span>
              {counts.revisionDue > 0 && (
                <Badge variant="danger" className="text-[10.5px]">
                  {counts.revisionDue} due
                </Badge>
              )}
            </button>

            <button
              onClick={() => handleNav('/performance')}
              className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-semibold text-[var(--text)] hover:bg-[var(--surface-2)]"
            >
              <span className="flex items-center gap-2.5">
                <Award className="size-4 text-blue-600" /> Analytics
              </span>
            </button>

            <button
              onClick={() => handleNav('/bookmarks')}
              className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-semibold text-[var(--text)] hover:bg-[var(--surface-2)]"
            >
              <span className="flex items-center gap-2.5">
                <Bookmark className="size-4 text-amber-600" /> Bookmarks
              </span>
            </button>

            <button
              onClick={() => handleNav('/settings')}
              className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-semibold text-[var(--text)] hover:bg-[var(--surface-2)]"
            >
              <span className="flex items-center gap-2.5">
                <Settings className="size-4 text-slate-500" /> Settings
              </span>
            </button>
          </div>
        </div>

        {/* Footer controls: Language and Theme */}
        <div className="border-t border-[var(--border)] p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 rounded-lg border border-[var(--border)] p-1 text-xs font-semibold">
              <button
                onClick={() => setLanguage('both')}
                className={`rounded px-2 py-1 ${language === 'both' ? 'bg-[var(--brand)] text-white' : 'text-[var(--text-2)]'}`}
              >
                Both
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`rounded px-2 py-1 ${language === 'en' ? 'bg-[var(--brand)] text-white' : 'text-[var(--text-2)]'}`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('hi')}
                className={`rounded px-2 py-1 ${language === 'hi' ? 'bg-[var(--brand)] text-white' : 'text-[var(--text-2)]'}`}
              >
                हिं
              </button>
            </div>

            <Button variant="ghost" size="sm" onClick={toggleTheme} className="gap-1.5">
              {resolvedTheme === 'dark' ? <Sun className="size-4 text-amber-400" /> : <Moon className="size-4" />}
              <span>{resolvedTheme === 'dark' ? 'Light' : 'Dark'}</span>
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
