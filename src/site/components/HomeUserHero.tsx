import * as React from 'react';
import { routes } from '../lib/routes';
import { SiteProviders } from '../providers/SiteProviders';
import { ExamPickerDialog } from '../layout/ExamPickerDialog';
import { ArrowRight, BarChart3, PlayCircle } from 'lucide-react';

/**
 * Hero CTAs (V2 reference): returning users get "Continue Today's Plan" + "My Dashboard";
 * first-time users (no saved exam) get "Start Preparing for Free" (opens the exam picker) +
 * "Try a Mock Test". Only the two buttons render, so the hero matches the reference layout.
 */
const primaryCls =
  'hero-cta inline-flex items-center justify-center gap-[0.6em] rounded-[14px] px-[1.5em] font-bold text-white ' +
  'bg-[image:var(--grad-cta)] shadow-[var(--sh-cta)] transition-all duration-300 hover:-translate-y-0.5 ' +
  'hover:bg-[image:var(--grad-cta-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)]';
const secondaryCls =
  'hero-cta inline-flex items-center justify-center gap-[0.6em] rounded-[14px] px-[1.5em] font-bold ' +
  'border-[1.5px] border-[var(--brand)] bg-[var(--surface)] text-[var(--brand)] transition-all duration-300 ' +
  'hover:-translate-y-0.5 hover:bg-[var(--brand-50)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)]';

function UserHeroContent() {
  // null = not decided yet (keeps the slot size without flashing the wrong labels)
  const [hasSavedExam, setHasSavedExam] = React.useState<boolean | null>(null);
  const [pickerOpen, setPickerOpen] = React.useState<boolean>(false);

  React.useEffect(() => {
    try {
      setHasSavedExam(Boolean(localStorage.getItem('@selected_exam_slug')));
    } catch {
      setHasSavedExam(false);
    }
  }, []);

  return (
    <div className={`flex flex-wrap items-center gap-[clamp(12px,1.2vw,20px)] transition-opacity duration-300 ${hasSavedExam === null ? 'opacity-0' : 'opacity-100'}`}>
      {hasSavedExam ? (
        <>
          <a href="/plan" className={primaryCls}>
            <PlayCircle className="size-[1.3em]" strokeWidth={2} />
            <span>Continue Today's Plan</span>
            <ArrowRight className="size-[1.05em]" />
          </a>
          <a href={routes.app.dashboard()} className={secondaryCls}>
            <BarChart3 className="size-[1.25em]" strokeWidth={2.5} />
            <span>My Dashboard</span>
          </a>
        </>
      ) : (
        <>
          <button type="button" onClick={() => setPickerOpen(true)} className={primaryCls}>
            <PlayCircle className="size-[1.3em]" strokeWidth={2} />
            <span>Start Preparing for Free</span>
            <ArrowRight className="size-[1.05em]" />
          </button>
          <a href="/mock" className={secondaryCls}>
            <BarChart3 className="size-[1.25em]" strokeWidth={2.5} />
            <span>Try a Mock Test</span>
          </a>
        </>
      )}

      <ExamPickerDialog
        open={pickerOpen}
        onOpenChange={setPickerOpen}
        onSelectExam={() => {
          window.location.href = '/home';
        }}
      />
    </div>
  );
}

export function HomeUserHero() {
  return (
    <SiteProviders>
      <UserHeroContent />
    </SiteProviders>
  );
}
