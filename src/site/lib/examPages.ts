import type { ExamConfig, ExamPageKey } from '../../data/exams/types';
import { examPageDecision } from '../seo/indexing';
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
  const items: ExamSubnavItem[] = [
    {
      key: 'hub',
      label: 'Overview',
      href: routes.examHub(exam.slug),
    },
  ];
  if (examPageDecision(exam, 'syllabus').index) {
    items.push({
      key: 'syllabus',
      label: 'Syllabus',
      href: routes.examPage(exam.slug, 'syllabus'),
    });
  }
  if (examPageDecision(exam, 'exam-pattern').index) {
    items.push({
      key: 'exam-pattern',
      label: 'Exam Pattern',
      href: routes.examPage(exam.slug, 'exam-pattern'),
    });
  }
  return items;
}
