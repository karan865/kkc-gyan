import * as React from 'react';
import { RichText } from './RichText';
import { Badge } from '@/components/ui/badge';
import { Bookmark } from 'lucide-react';
import type { Difficulty } from '../../mobile/types/question';

interface QuestionCardProps {
  number: number;
  total?: number;
  topicName?: string;
  difficulty?: Difficulty;
  marks?: number;
  negativeMarks?: number;
  questionEn: string;
  questionHi?: string;
  showEnglish?: boolean;
  showHindi?: boolean;
  isBookmarked?: boolean;
  onToggleBookmark?: () => void;
  className?: string;
}

export function QuestionCard({
  number,
  total,
  topicName,
  difficulty,
  marks = 2,
  negativeMarks = 0.5,
  questionEn,
  questionHi,
  showEnglish = true,
  showHindi = false,
  isBookmarked = false,
  onToggleBookmark,
  className = '',
}: QuestionCardProps) {
  return (
    <div
      className={`rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--sh-card)] ${className}`}
    >
      {/* Question Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-[var(--border)]">
        <div className="flex items-center gap-2">
          <Badge variant="brand" className="font-bold">
            Question {number} {total ? `of ${total}` : ''}
          </Badge>
          {topicName && (
            <span className="text-xs font-semibold text-[var(--text-3)] hidden sm:inline">
              &middot; {topicName}
            </span>
          )}
          {difficulty && (
            <Badge
              variant={
                difficulty === 'Easy'
                  ? 'success'
                  : difficulty === 'Medium'
                    ? 'warning'
                    : 'danger'
              }
              className="text-[10.5px]"
            >
              {difficulty}
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-700 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-900">
            +{marks.toFixed(2)}
          </span>
          {negativeMarks > 0 && (
            <span className="rounded-md bg-rose-50 px-2 py-0.5 text-xs font-bold text-rose-700 border border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-900">
              -{negativeMarks.toFixed(2)}
            </span>
          )}
          {onToggleBookmark && (
            <button
              type="button"
              onClick={onToggleBookmark}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
              className={`p-1.5 rounded-lg border transition-colors ${
                isBookmarked
                  ? 'border-amber-300 bg-amber-50 text-amber-600 dark:bg-amber-950/40'
                  : 'border-[var(--border)] text-[var(--text-3)] hover:text-amber-500 hover:border-amber-200'
              }`}
            >
              <Bookmark className={`size-4 ${isBookmarked ? 'fill-amber-500' : ''}`} />
            </button>
          )}
        </div>
      </div>

      {/* Question Text */}
      <div className="space-y-3">
        {showEnglish && questionEn && (
          <RichText
            text={questionEn}
            className="text-[16px] sm:text-[17px] font-semibold text-[var(--text)] leading-[1.65]"
          />
        )}
        {showHindi && questionHi && (
          <RichText
            text={questionHi}
            lang="hi"
            className="hi text-[15px] sm:text-[16px] font-medium text-[var(--text-2)] leading-[1.75]"
          />
        )}
      </div>
    </div>
  );
}
