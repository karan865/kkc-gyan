import * as React from 'react';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command';
import { searchContent, type SearchResultItem } from '../lib/search';
import { getFocusExam } from '../lib/examFocus';
import {
  Award,
  BookOpen,
  Bookmark,
  CalendarCheck2,
  FileText,
  Home,
  Landmark,
  LayoutDashboard,
  ListChecks,
  Moon,
  Play,
  RotateCcw,
  Search,
  Settings,
  Sun,
  Timer,
} from 'lucide-react';
import { useTheme } from '../providers/ThemeProvider';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const [query, setQuery] = React.useState('');
  const [items, setItems] = React.useState<SearchResultItem[]>([]);
  // Exam Focus: search only the chosen exam by default; the toggle searches all exams.
  const [focusExam, setFocusExamState] = React.useState<string | null>(null);
  const [allExams, setAllExams] = React.useState(false);
  React.useEffect(() => {
    if (open) setFocusExamState(getFocusExam());
  }, [open]);
  const { toggleTheme } = useTheme();

  React.useEffect(() => {
    let active = true;
    void searchContent(query, allExams ? null : focusExam).then((res) => {
      if (active) setItems(res);
    });
    return () => {
      active = false;
    };
  }, [query, focusExam, allExams]);

  // Global shortcut listeners for Ctrl/Cmd K and /
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === '/' && !open) {
        e.preventDefault();
        onOpenChange(true);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  const handleSelect = (url: string) => {
    onOpenChange(false);
    window.location.href = url;
  };

  const renderIcon = (icon?: string) => {
    switch (icon) {
      case 'home':
        return <Home className="mr-2 size-4 text-[var(--brand)]" />;
      case 'layout-dashboard':
        return <LayoutDashboard className="mr-2 size-4 text-[var(--brand)]" />;
      case 'timer':
        return <Timer className="mr-2 size-4 text-emerald-600" />;
      case 'calendar-check-2':
        return <CalendarCheck2 className="mr-2 size-4 text-indigo-600" />;
      case 'rotate-ccw':
        return <RotateCcw className="mr-2 size-4 text-orange-600" />;
      case 'bookmark':
        return <Bookmark className="mr-2 size-4 text-amber-600" />;
      case 'settings':
        return <Settings className="mr-2 size-4 text-slate-500" />;
      case 'award':
        return <Award className="mr-2 size-4 text-blue-600" />;
      case 'landmark':
        return <Landmark className="mr-2 size-4 text-emerald-700" />;
      case 'book-open':
        return <BookOpen className="mr-2 size-4 text-[var(--brand)]" />;
      case 'list-checks':
        return <ListChecks className="mr-2 size-4 text-violet-600" />;
      case 'play':
        return <Play className="mr-2 size-4 text-emerald-600" />;
      default:
        return <FileText className="mr-2 size-4 text-slate-400" />;
    }
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput
        placeholder="Type to search exams, subjects, topics, actions..."
        value={query}
        onValueChange={setQuery}
      />
      {focusExam && (
        <label className="flex items-center gap-2 border-b border-[var(--border)] px-4 py-2 text-xs text-[var(--text-3)]">
          <input type="checkbox" checked={allExams} onChange={(e) => setAllExams(e.target.checked)} />
          Search all exams (now: only your exam)
        </label>
      )}
      <CommandList className="max-h-[380px] p-2">
        <CommandEmpty>No results found for &ldquo;{query}&rdquo;.</CommandEmpty>

        <CommandGroup heading="Quick Navigation & Actions">
          {items
            .filter((i) => i.type === 'page' || i.type === 'action')
            .map((item) => (
              <CommandItem
                key={item.id}
                onSelect={() => handleSelect(item.url)}
                className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2"
              >
                <div className="flex items-center">
                  {renderIcon(item.icon)}
                  <div>
                    <p className="text-sm font-semibold text-[var(--text)]">{item.title}</p>
                    <p className="text-sm text-[var(--text-3)]">{item.subtitle}</p>
                  </div>
                </div>
                <span className="text-xs font-medium text-[var(--text-3)] uppercase">
                  {item.type}
                </span>
              </CommandItem>
            ))}
        </CommandGroup>

        {items.some((i) => i.type === 'exam' || i.type === 'subject' || i.type === 'topic') && (
          <>
            <CommandSeparator className="my-2" />
            <CommandGroup heading="Exams, Subjects & Topics">
              {items
                .filter((i) => i.type === 'exam' || i.type === 'subject' || i.type === 'topic')
                .map((item) => (
                  <CommandItem
                    key={item.id}
                    onSelect={() => handleSelect(item.url)}
                    className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2"
                  >
                    <div className="flex items-center">
                      {renderIcon(item.icon)}
                      <div>
                        <p className="text-sm font-semibold text-[var(--text)]">{item.title}</p>
                        <p className="text-sm text-[var(--text-3)]">{item.subtitle}</p>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-[var(--text-3)] uppercase">
                      {item.type}
                    </span>
                  </CommandItem>
                ))}
            </CommandGroup>
          </>
        )}

        <CommandSeparator className="my-2" />
        <CommandGroup heading="Theme">
          <CommandItem
            onSelect={() => {
              toggleTheme();
              onOpenChange(false);
            }}
            className="flex cursor-pointer items-center rounded-lg px-3 py-2"
          >
            <Sun className="mr-2 size-4 text-amber-500 dark:hidden" />
            <Moon className="mr-2 hidden size-4 text-blue-400 dark:block" />
            <span className="text-sm font-semibold text-[var(--text)]">Toggle Theme (Light / Dark)</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
