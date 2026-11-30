import * as React from 'react';
import { SiteProviders } from '../providers/SiteProviders';
import { useExam } from '../../mobile/context/ExamContext';
import { useLanguage } from '../../mobile/context/LanguageContext';
import { useTheme } from '../providers/ThemeProvider';
import { useSiteCounts } from '../hooks/useSiteCounts';
import { MegaMenu } from './MegaMenu';
import { MobileMenu } from './MobileMenu';
import { CommandPalette } from './CommandPalette';
import { ExamPickerDialog } from './ExamPickerDialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Bookmark,
  ChevronDown,
  Download,
  Flame,
  HelpCircle,
  Languages,
  Menu,
  Moon,
  Search,
  Settings,
  Sun,
} from 'lucide-react';

interface SiteHeaderProps {
  activePage?: string;
}

function SiteHeaderInner({ activePage = '' }: SiteHeaderProps) {
  const { activeExam, isFirstTime } = useExam();
  const { language, setLanguage } = useLanguage();
  const { resolvedTheme, toggleTheme } = useTheme();
  const counts = useSiteCounts();

  const [megaOpen, setMegaOpen] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [paletteOpen, setPaletteOpen] = React.useState(false);
  const [examPickerOpen, setExamPickerOpen] = React.useState(false);

  const megaTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMegaMouseEnter = () => {
    if (megaTimeoutRef.current) clearTimeout(megaTimeoutRef.current);
    setMegaOpen(true);
  };

  const handleMegaMouseLeave = () => {
    megaTimeoutRef.current = setTimeout(() => {
      setMegaOpen(false);
    }, 150);
  };

  const navClass = (name: string) =>
    `relative flex items-center px-1.5 xl:px-3 py-2 text-[13px] xl:text-[14px] font-semibold whitespace-nowrap transition-colors duration-150 rounded-lg hover:bg-[var(--surface-2)] ${
      activePage === name ? 'text-[var(--brand)]' : 'text-[var(--text-2)] hover:text-[var(--text)]'
    }`;

  const langLabel = language === 'both' ? 'EN+हिं' : language === 'en' ? 'EN' : 'हिन्दी';

  const handleDashboardClick = (e: React.MouseEvent) => {
    if (isFirstTime) {
      e.preventDefault();
      setExamPickerOpen(true);
    }
  };

  return (
    <>
      <header className="site-header sticky top-0 z-40 h-[68px] w-full border-b border-[var(--border)] bg-white/94 backdrop-blur-md dark:bg-[#0f1626]/94">
        <div className="container flex h-full items-center justify-between">
          {/* Left: Brand Logo */}
          <div className="flex items-center gap-3 xl:gap-6 shrink-0">
            <a href="/" className="logo group flex items-center gap-2.5 shrink-0">
              <span className="grid size-9.5 place-items-center rounded-xl bg-gradient-to-br from-[#2563eb] to-[#06b6d4] text-lg text-white shadow-xs transition-transform duration-200 group-hover:rotate-[-8deg] group-hover:scale-105">
                🎯
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-[var(--text)] whitespace-nowrap">
                SSC CGL <span className="text-[var(--brand)]">Practice</span>
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-0.5">
              {/* Exams Mega Menu Trigger */}
              <div
                className="relative"
                onMouseEnter={handleMegaMouseEnter}
                onMouseLeave={handleMegaMouseLeave}
              >
                <button
                  type="button"
                  onClick={() => setMegaOpen(!megaOpen)}
                  aria-expanded={megaOpen}
                  className={`${navClass('exams')} gap-1.5`}
                >
                  <span>Exams</span>
                  <ChevronDown className="size-3.5 opacity-70" />
                </button>
                {megaOpen && <MegaMenu onClose={() => setMegaOpen(false)} />}
              </div>

              <a href={`/exam/${activeExam.slug}/#syllabus`} className={navClass('practice')}>
                Practice
              </a>

              <a href="/mock" className={navClass('mock')}>
                Mock Tests
              </a>

              <a href="/plan" className={`${navClass('plan')} gap-1.5`}>
                <span>Study Plan</span>
                {counts.streak > 0 && (
                  <Badge variant="brand" className="h-5 px-1.5 text-[10.5px]">
                    <Flame className="mr-0.5 size-3 text-orange-500 fill-orange-500" />
                    {counts.streak}
                  </Badge>
                )}
              </a>

              <a href="/revision" className={`${navClass('revision')} gap-1.5`}>
                <span>Revision</span>
                {counts.revisionDue > 0 && (
                  <Badge variant="danger" className="h-5 px-1.5 text-[10.5px]">
                    {counts.revisionDue}
                  </Badge>
                )}
              </a>

              <a href="/performance" className={navClass('analytics')}>
                Analytics
              </a>

              {/* More Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button type="button" className={`${navClass('more')} gap-1`}>
                    <span>More</span>
                    <ChevronDown className="size-3.5 opacity-70" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-52 rounded-[16px] p-1.5">
                  <DropdownMenuItem asChild>
                    <a href="/bookmarks" className="flex cursor-pointer items-center gap-2">
                      <Bookmark className="size-4 text-amber-500" /> Bookmarks
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <a href="/settings" className="flex cursor-pointer items-center gap-2">
                      <Settings className="size-4 text-slate-500" /> Settings
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <a href="/settings#data" className="flex cursor-pointer items-center gap-2">
                      <Download className="size-4 text-blue-500" /> Backup progress
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <a href="/#how" className="flex cursor-pointer items-center gap-2">
                      <HelpCircle className="size-4 text-emerald-500" /> How it works
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={toggleTheme} className="flex cursor-pointer items-center gap-2">
                    {resolvedTheme === 'dark' ? (
                      <Sun className="size-4 text-amber-400" />
                    ) : (
                      <Moon className="size-4 text-slate-600" />
                    )}
                    <span>{resolvedTheme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </nav>
          </div>

          {/* Right: Search, Language, Dashboard button & Mobile hamburger */}
          <div className="flex items-center gap-2 xl:gap-3 shrink-0">
            {/* Tablet & Laptop (below xl) / Mobile search icon button */}
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open search dialog"
              className="flex xl:hidden size-9.5 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-3)] transition-colors hover:border-[var(--brand)] hover:text-[var(--text)] cursor-pointer"
            >
              <Search className="size-4" />
            </button>

            {/* Desktop (xl: 1280px+) search bar with full text & shortcut */}
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open search dialog"
              className="header-search hidden xl:flex h-9.5 w-[275px] items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3 text-left transition-all hover:border-[var(--brand)] hover:bg-[var(--surface)] hover:shadow-xs group cursor-pointer"
            >
              <Search className="size-4 shrink-0 text-[var(--text-3)] group-hover:text-[var(--brand)] transition-colors" />
              <span className="flex-1 truncate text-left text-[13px] font-normal text-[var(--text-3)] group-hover:text-[var(--text)] whitespace-nowrap select-none">
                Search exams, topics...
              </span>
              <kbd className="kbd ml-auto inline-flex items-center gap-0.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[10.5px] font-semibold text-[var(--text-3)] whitespace-nowrap shrink-0 shadow-xs select-none">
                Ctrl K
              </kbd>
            </button>

            {/* Language Switcher Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label="Change language"
                  className="flex h-9.5 items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-2.5 text-xs font-semibold text-[var(--text)] transition-colors hover:bg-[var(--surface-2)] shrink-0 cursor-pointer"
                >
                  <Languages className="size-4 text-[var(--brand)] shrink-0" />
                  <span className="hidden sm:inline whitespace-nowrap">{langLabel}</span>
                  <ChevronDown className="size-3 opacity-60 shrink-0" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-36 rounded-[14px]">
                <DropdownMenuItem
                  onClick={() => setLanguage('both')}
                  className={language === 'both' ? 'font-bold text-[var(--brand)]' : ''}
                >
                  Both (EN + हिं)
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setLanguage('en')}
                  className={language === 'en' ? 'font-bold text-[var(--brand)]' : ''}
                >
                  English
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setLanguage('hi')}
                  className={language === 'hi' ? 'font-bold text-[var(--brand)]' : ''}
                >
                  हिन्दी
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Primary Action Button: My Dashboard */}
            <a
              href="/home"
              onClick={handleDashboardClick}
              className="btn-primary hidden sm:inline-flex shrink-0"
            >
              <Button variant="default" size="sm" className="font-semibold shadow-[var(--sh-green)] whitespace-nowrap">
                My Dashboard
              </Button>
            </a>

            {/* Mobile Hamburger Button */}
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden shrink-0"
            >
              <Menu className="size-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Overlays */}
      <MobileMenu
        open={mobileOpen}
        onOpenChange={setMobileOpen}
        counts={counts}
        onOpenExamPicker={() => setExamPickerOpen(true)}
      />

      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />

      <ExamPickerDialog
        open={examPickerOpen}
        onOpenChange={setExamPickerOpen}
        onSelectExam={() => {
          window.location.href = '/home';
        }}
      />
    </>
  );
}

export function SiteHeader(props: SiteHeaderProps) {
  return (
    <SiteProviders>
      <SiteHeaderInner {...props} />
    </SiteProviders>
  );
}
