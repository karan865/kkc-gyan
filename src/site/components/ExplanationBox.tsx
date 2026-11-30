import * as React from 'react';
import { RichText } from './RichText';
import { Badge } from '@/components/ui/badge';
import { Lightbulb } from 'lucide-react';

interface ExplanationBoxProps {
  explanationEn?: string;
  explanationHi?: string;
  showEnglish?: boolean;
  showHindi?: boolean;
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  className?: string;
}

export function ExplanationBox({
  explanationEn,
  explanationHi,
  showEnglish = true,
  showHindi = false,
  correctAnswer,
  className = '',
}: ExplanationBoxProps) {
  return (
    <div
      role="region"
      aria-label="Answer explanation"
      className={`rounded-[18px] border border-blue-200 bg-blue-50/60 p-5 dark:border-blue-950/60 dark:bg-blue-950/20 ${className}`}
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="grid size-7 place-items-center rounded-lg bg-blue-600 text-white">
          <Lightbulb className="size-4" />
        </span>
        <h4 className="font-display text-sm font-bold text-blue-950 dark:text-blue-100">
          Explanation &amp; Solution
        </h4>
        <Badge variant="success" className="ml-auto text-[11px] font-semibold">
          Correct Answer: {correctAnswer}
        </Badge>
      </div>

      <div className="space-y-2 text-xs md:text-sm text-[var(--text-2)] leading-relaxed">
        {showEnglish && explanationEn && (
          <RichText text={explanationEn} className="leading-relaxed" />
        )}
        {showHindi && explanationHi && (
          <RichText text={explanationHi} lang="hi" className="hi leading-relaxed" />
        )}
      </div>
    </div>
  );
}
