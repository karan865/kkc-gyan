import type { ExamConfig, ExamPageKey } from '../../data/exams/types';
import { routes } from './routes';

export interface ExamSubnavItem {
  key: ExamPageKey;
  label: string;
  href: string;
}

/**
 * Registry of indexable child pages per exam.
 * Later stages (S06–S10) add entries here as pages are built.
 */
export function examPagesFor(exam: ExamConfig): ExamSubnavItem[] {
  return [
    {
      key: 'hub',
      label: 'Overview',
      href: routes.examHub(exam.slug),
    },
  ];
}
