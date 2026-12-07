import type { ExamConfig, ExamPageKey } from '../../data/exams/types';
import { examPageDecision } from '../seo/indexing';
import { routes } from './routes';
import { hasVerifiedPyq } from './bank';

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
  const overviewItem: ExamSubnavItem = {
    key: 'hub',
    label: 'Overview',
    href: routes.examHub(exam.slug),
  };
  const practiceItem: ExamSubnavItem | null = examPageDecision(exam, 'practice').index
    ? {
        key: 'practice',
        label: 'Practice',
        href: routes.examPage(exam.slug, 'practice'),
      }
    : null;

  const items: ExamSubnavItem[] =
    exam.slug === 'jpsc' && practiceItem ? [practiceItem, overviewItem] : [overviewItem];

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
  if (examPageDecision(exam, 'eligibility').index) {
    items.push({
      key: 'eligibility',
      label: 'Eligibility',
      href: routes.examPage(exam.slug, 'eligibility'),
    });
  }
  if (examPageDecision(exam, 'cut-off').index) {
    items.push({
      key: 'cut-off',
      label: 'Cut-off',
      href: routes.examPage(exam.slug, 'cut-off'),
    });
  }
  if (practiceItem && exam.slug !== 'jpsc') {
    items.push(practiceItem);
  }
  if (examPageDecision(exam, 'previous-year-papers').index && hasVerifiedPyq(exam.slug)) {
    items.push({
      key: 'previous-year-papers',
      label: 'PYQs',
      href: routes.examPage(exam.slug, 'previous-year-papers'),
    });
  }
  if (examPageDecision(exam, 'mock-test').index) {
    items.push({
      key: 'mock-test',
      label: 'Mock Tests',
      href: routes.examPage(exam.slug, 'mock-test'),
    });
  }
  if (examPageDecision(exam, 'daily-quiz').index) {
    items.push({
      key: 'daily-quiz',
      label: 'Daily Quiz',
      href: routes.examPage(exam.slug, 'daily-quiz'),
    });
  }
  return items;
}
