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
import { ExamChip } from '../components/ExamChip';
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
  Globe,
  HelpCircle,
  Menu,
  Moon,
  Search,
  Settings,
  Sun,
  UserRound,
} from 'lucide-react';
import { LogoMark } from '../components/LogoMark';
import { BRAND } from '../lib/brand';
import { routes } from '../lib/routes';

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
    `nav-link ${activePage === name ? 'on ' : ''}relative flex items-center px-1.5 xl:px-2.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-150 rounded-lg hover:bg-[var(--surface-2)] ${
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
      <header className="site-header sticky top-0 z-40 h-[68px] w-full bg-white/94 backdrop-blur-md dark:bg-[#0f1626]/94">
        <div className="mx-auto flex h-full w-full max-w-[1640px] items-center justify-between gap-2 xl:gap-3 px-4 sm:px-6 lg:px-6 xl:px-8">
          {/* Left: Brand Logo */}
          <div className="flex items-center gap-2 xl:gap-4 min-w-0">
            <a href="/" className="logo group flex items-center gap-2.5 shrink-0">
              <LogoMark size={38} />
              <span className="font-display text-lg font-extrabold tracking-tight text-[var(--text)] whitespace-nowrap">
                {BRAND.logo[0]} <span className="text-[var(--brand)]">{BRAND.logo[1]}</span>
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

              <a href={routes.app.mocks()} className={navClass('mock')}>
                Mock Tests
              </a>

              <a href={routes.app.plan()} className={`${navClass('plan')} gap-1.5`}>
                <span>Study Plan</span>
                {counts.streak > 0 && (
                  <Badge variant="brand" className="h-5 px-1.5 text-xs">
                    <Flame className="mr-0.5 size-3 text-orange-500 fill-orange-500" />
                    {counts.streak}
                  </Badge>
                )}
              </a>

              <a href={routes.app.revision()} className={`${navClass('revision')} gap-1.5`}>
                <span>Revision</span>
                {counts.revisionDue > 0 && (
                  <Badge variant="danger" className="h-5 px-1.5 text-xs">
                    {counts.revisionDue}
                  </Badge>
                )}
              </a>

              <a href={routes.app.performance()} className={navClass('analytics')}>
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
                    <a href={routes.app.bookmarks()} className="flex cursor-pointer items-center gap-2">
                      <Bookmark className="size-4 text-amber-500" /> Bookmarks
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <a href={routes.app.settings()} className="flex cursor-pointer items-center gap-2">
                      <Settings className="size-4 text-slate-500" /> Settings
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <a href={routes.app.settings('data')} className="flex cursor-pointer items-center gap-2">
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
            {/* Below 1536px: search icon button (the full bar needs the width) */}
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open search dialog"
              className="flex 2xl:hidden size-9.5 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-3)] transition-colors hover:border-[var(--brand)] hover:text-[var(--text)] cursor-pointer"
            >
              <Search className="size-4" />
            </button>

            {/* 1536px+: search bar with full text & shortcut */}
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open search dialog"
              className="header-search hidden 2xl:flex h-9.5 w-[clamp(200px,17vw,320px)] items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 text-left transition-all hover:border-[var(--brand)] hover:ring-4 hover:ring-[var(--brand-50)] group cursor-pointer"
            >
              <Search className="size-4 shrink-0 text-[var(--text-3)] group-hover:text-[var(--brand)] transition-colors" />
              <span className="flex-1 truncate text-left text-sm font-normal text-[var(--text-3)] group-hover:text-[var(--text)] whitespace-nowrap select-none">
                Search exams, topics...
              </span>
              <kbd className="kbd ml-auto inline-flex items-center gap-0.5 rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2 py-0.5 text-xs font-semibold text-[var(--text-3)] whitespace-nowrap shrink-0 shadow-xs select-none">
                Ctrl K
              </kbd>
            </button>

            {/* Language Switcher Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label="Change language"
                  className="flex h-9.5 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--brand)] hover:bg-[var(--surface-2)] shrink-0 cursor-pointer"
                >
                  <Globe className="size-4 text-[var(--brand)] shrink-0" />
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

            <ExamChip
              exams={[
                { slug: 'ssc-cgl', name: 'SSC CGL' },
                { slug: 'jpsc', name: 'JPSC' },
              ]}
            />

            {/* Primary Action Button: My Dashboard */}
            <a
              href={routes.app.dashboard()}
              onClick={handleDashboardClick}
              className="btn-primary hidden sm:inline-flex shrink-0"
            >
              <Button variant="default" size="default" className="font-bold shadow-[var(--sh-cta)] whitespace-nowrap rounded-[12px] gap-2">
                <UserRound className="size-4" />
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
          window.location.href = routes.app.dashboard();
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
