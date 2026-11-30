import * as React from 'react';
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
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
      <div className="flex items-center gap-3">
        {isActive ? (
          <Badge variant="success" className="text-xs px-2.5 py-1">
            <Check className="mr-1.5 size-3.5" /> Your active exam
          </Badge>
        ) : (
          <Button
            size="sm"
            variant="outline-brand"
            onClick={handleMakeActive}
            className="gap-1.5 text-xs shadow-xs"
          >
            <Sparkles className="size-3.5" />
            Make this my exam
          </Button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <a href={`/mock/instructions?examSlug=${examSlug}&paperSlug=${defaultPaperSlug}`}>
          <Button size="lg" className="gap-2 shadow-[var(--sh-green)]">
            <Timer className="size-4" />
            Start full mock test
          </Button>
        </a>
        <a href="/plan">
          <Button size="lg" variant="outline-brand" className="gap-2">
            <CalendarCheck2 className="size-4" />
            Today's study plan
          </Button>
        </a>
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
