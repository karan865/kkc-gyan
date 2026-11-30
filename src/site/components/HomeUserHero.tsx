import * as React from 'react';
import { SiteProviders } from '../providers/SiteProviders';
import { ExamPickerDialog } from '../layout/ExamPickerDialog';
import { streakApi } from '../../mobile/services/api/streakApi';
import { studyPlanApi } from '../../mobile/services/api/studyPlanApi';
import { Button } from '@/components/ui/button';
import { CalendarCheck2, LayoutDashboard, Timer } from 'lucide-react';

function UserHeroContent() {
  const [hasSavedExam, setHasSavedExam] = React.useState<boolean>(false);
  const [streakDays, setStreakDays] = React.useState<number>(0);
  const [planDone, setPlanDone] = React.useState<number>(0);
  const [planGoal, setPlanGoal] = React.useState<number>(35);
  const [pickerOpen, setPickerOpen] = React.useState<boolean>(false);

  React.useEffect(() => {
    try {
      const storedSlug = typeof window !== 'undefined' ? localStorage.getItem('@selected_exam_slug') : null;
      if (storedSlug) {
        setHasSavedExam(true);
        Promise.all([
          streakApi.getStudyStreak().catch(() => null),
          studyPlanApi.getTodayStudyPlan(storedSlug).catch(() => null),
        ]).then(([streak, plan]) => {
          if (streak) {
            setStreakDays(streak.currentStreak || 0);
          }
          if (plan) {
            setPlanDone(plan.completedQuestions || 0);
            setPlanGoal(plan.goalQuestions || 35);
          }
        });
      }
    } catch {
      // Ignored
    }
  }, []);

  return (
    <div className="min-h-[140px] transition-opacity duration-300">
      {hasSavedExam ? (
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-50/80 px-3.5 py-1.5 text-sm font-semibold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
            <span>Welcome back</span>
            <span className="text-emerald-500">•</span>
            <span>
              {planDone} of {planGoal} done today
            </span>
            {streakDays > 0 && (
              <>
                <span className="text-emerald-500">•</span>
                <span>🔥 {streakDays}-day streak</span>
              </>
            )}
          </div>
          <p className="max-w-[480px] text-base text-[var(--text-2)] leading-relaxed">
            Your daily plan is waiting. Keep up your momentum or take a timed full mock test.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a href="/plan">
              <Button size="lg" className="gap-2 shadow-[var(--sh-green)]">
                <CalendarCheck2 className="size-4" />
                Continue today's plan
              </Button>
            </a>
            <a href="/home">
              <Button variant="outline-brand" size="lg" className="gap-2">
                <LayoutDashboard className="size-4" />
                My Dashboard
              </Button>
            </a>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <p className="max-w-[480px] text-base text-[var(--text-2)] leading-relaxed">
            4,568 bilingual questions with explanations, full-length real-exam mock tests and a smart daily plan. Free, no sign-up — your progress stays on your device.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              size="lg"
              onClick={() => setPickerOpen(true)}
              className="gap-2 shadow-[var(--sh-green)]"
            >
              Start preparing for free
            </Button>
            <a href="/mock">
              <Button variant="outline-brand" size="lg" className="gap-2">
                <Timer className="size-4" />
                Try a mock test
              </Button>
            </a>
          </div>
        </div>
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
