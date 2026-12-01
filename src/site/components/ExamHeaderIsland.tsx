import * as React from 'react';
import { routes } from '../lib/routes';
import { useExam } from '../../mobile/context/ExamContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SiteProviders } from '../providers/SiteProviders';
import { toast } from 'sonner';
import { CalendarCheck2, Check, Sparkles, Timer } from 'lucide-react';

interface ExamHeaderIslandProps {
  examSlug: string;
  name: string;
  defaultPaperSlug: string;
}

function HeaderIslandInner({ examSlug, name, defaultPaperSlug }: ExamHeaderIslandProps) {
  const { activeExam, setActiveExam } = useExam();
  const isActive = activeExam.slug === examSlug;

  const handleMakeActive = async () => {
    try {
      await setActiveExam(examSlug);
      toast.success(`Active exam set to ${name}`);
    } catch {
      toast.error('Failed to set active exam');
    }
  };

  return (
    <div className="flex w-full flex-col gap-2.5 md:w-[230px]">
      <a href={routes.app.mockInstructions({ examSlug, paperSlug: defaultPaperSlug })} className="block">
        <Button size="lg" className="w-full gap-2 shadow-[var(--sh-cta)]">
          <Timer className="size-4" />
          Start full mock test
        </Button>
      </a>
      <a href="/plan" className="block">
        <Button size="lg" variant="outline-brand" className="w-full gap-2">
          <CalendarCheck2 className="size-4" />
          Today's study plan
        </Button>
      </a>
      <div className="flex justify-center pt-0.5">
        {isActive ? (
          <Badge variant="success" className="text-xs px-2.5 py-1">
            <Check className="mr-1.5 size-3.5" /> Your active exam
          </Badge>
        ) : (
          <button
            type="button"
            onClick={handleMakeActive}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand)] hover:underline"
          >
            <Sparkles className="size-3.5" />
            Make this my exam
          </button>
        )}
      </div>
    </div>
  );
}

export function ExamHeaderIsland(props: ExamHeaderIslandProps) {
  return (
    <SiteProviders>
      <HeaderIslandInner {...props} />
    </SiteProviders>
  );
}
