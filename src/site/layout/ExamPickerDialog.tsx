import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useExam } from '../../mobile/context/ExamContext';
import { toast } from 'sonner';
import { Check, ChevronRight } from 'lucide-react';

interface ExamPickerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectExam?: (slug: string) => void;
}

export function ExamPickerDialog({ open, onOpenChange, onSelectExam }: ExamPickerDialogProps) {
  const { availableExams, activeExam, setActiveExam } = useExam();

  const handleSelect = async (slug: string) => {
    await setActiveExam(slug);
    const chosen = availableExams.find((e) => e.slug === slug);
    toast.success(`Active exam set to ${chosen?.name || slug}`);
    onOpenChange(false);
    if (onSelectExam) {
      onSelectExam(slug);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[560px] rounded-[24px] p-6">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <span className="grid size-9 place-items-center rounded-xl bg-[var(--brand-50)] text-lg">
              🎯
            </span>
            <div>
              <DialogTitle className="text-xl font-bold">Choose your exam</DialogTitle>
              <DialogDescription className="text-sm text-[var(--text-2)]">
                Pick your primary target. Subjects, mock tests and study plans will adapt automatically.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="mt-4 grid gap-3">
          {availableExams.map((exam) => {
            const isActive = activeExam.slug === exam.slug;
            return (
              <div
                key={exam.slug}
                onClick={() => handleSelect(exam.slug)}
                className={`group flex cursor-pointer items-center justify-between gap-4 rounded-[16px] border p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--sh-card-hover)] ${
                  isActive
                    ? 'border-[var(--brand)] bg-[var(--brand-50)]'
                    : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--brand-200)]'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className="grid size-12 place-items-center rounded-2xl text-2xl shadow-xs transition-transform duration-200 group-hover:scale-105"
                    style={{ background: exam.bgLight || 'var(--brand-50)' }}
                  >
                    {exam.icon}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-base font-bold text-[var(--text)]">
                        {exam.name}
                      </h3>
                      {isActive && (
                        <Badge variant="brand" className="text-[10.5px]">
                          <Check className="mr-1 size-3" /> Active
                        </Badge>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-[var(--text-2)] line-clamp-1">
                      {exam.description || exam.tagline}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant={isActive ? 'default' : 'outline-brand'}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelect(exam.slug);
                    }}
                  >
                    {isActive ? 'Selected' : 'Select'}
                  </Button>
                </div>
              </div>
            );
          })}

          <div className="mt-2 flex items-center justify-between rounded-[14px] border border-dashed border-[var(--border)] p-3 text-xs text-[var(--text-3)]">
            <span className="flex items-center gap-2">
              <span>📘</span> More exams (SSC CHSL, JSSC CGL, BPSC) coming soon
            </span>
            <span className="font-semibold text-[var(--text-3)]">Phase 3</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
