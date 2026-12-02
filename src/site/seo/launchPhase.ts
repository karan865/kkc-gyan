export type PageType =
  | 'home' | 'exams' | 'exam-hub' | 'exam-family-hub' | 'trust' | 'editorial'
  | 'exam-mock' | 'exam-sectional' | 'sample-paper' | 'common-mock-hub' | 'common-sectional' | 'ssc-mock-hub'
  | 'practice-hub' | 'subject-practice' | 'pyq-hub' | 'pyq-year' | 'pyq-year-subject' | 'pyq-year-subject-page-n'
  | 'daily-quiz' | 'daily-quiz-hub' | 'tool-hub' | 'tool-preset'
  | 'questions-hub' | 'questions-subject-hub' | 'questions-topic' | 'q-page'
  | 'jharkhand-gk-hub' | 'jharkhand-gk-topic' | 'hindi' | 'books' | 'embed-info'
  | 'fact-page' | 'update-page' | 'marks-calculator' | 'current-affairs' | 'mobile-app' | 'notes';

export const LAUNCH_PHASE: 1 | 2 | 3 = 1;

export const PHASE_TYPES: Record<1 | 2 | 3, PageType[]> = {
  1: [
    'home', 'exams', 'exam-hub', 'trust', 'editorial', 'exam-mock', 'exam-sectional', 'sample-paper',
    'common-mock-hub', 'practice-hub', 'subject-practice', 'pyq-hub', 'pyq-year', 'pyq-year-subject',
    'pyq-year-subject-page-n', 'daily-quiz', 'daily-quiz-hub', 'tool-hub', 'tool-preset', 'questions-hub',
    'questions-topic', 'jharkhand-gk-hub', 'jharkhand-gk-topic', 'fact-page',
  ],
  2: [
    'home', 'exams', 'exam-hub', 'exam-family-hub', 'trust', 'editorial', 'exam-mock', 'exam-sectional', 'sample-paper',
    'common-mock-hub', 'practice-hub', 'subject-practice', 'pyq-hub', 'pyq-year', 'pyq-year-subject',
    'pyq-year-subject-page-n', 'daily-quiz', 'daily-quiz-hub', 'tool-hub', 'tool-preset', 'questions-hub',
    'questions-subject-hub', 'questions-topic', 'jharkhand-gk-hub', 'jharkhand-gk-topic', 'hindi', 'books',
    'fact-page', 'update-page', 'mobile-app', 'notes',
  ],
  3: [
    'home', 'exams', 'exam-hub', 'exam-family-hub', 'trust', 'editorial', 'exam-mock', 'exam-sectional', 'sample-paper',
    'common-mock-hub', 'common-sectional', 'ssc-mock-hub', 'practice-hub', 'subject-practice', 'pyq-hub',
    'pyq-year', 'pyq-year-subject', 'pyq-year-subject-page-n', 'daily-quiz', 'daily-quiz-hub', 'tool-hub',
    'tool-preset', 'questions-hub', 'questions-subject-hub', 'questions-topic', 'q-page', 'jharkhand-gk-hub',
    'jharkhand-gk-topic', 'hindi', 'books', 'embed-info', 'fact-page', 'update-page', 'marks-calculator',
    'current-affairs', 'mobile-app', 'notes',
  ],
};

export const phaseAllows = (type: PageType): boolean => PHASE_TYPES[LAUNCH_PHASE].includes(type);

export function pageTypeForPath(path: string): PageType | null {
  const p = path.endsWith('/') ? path : `${path}/`;
  if (p === '/') return 'home';
  if (p === '/exams/') return 'exams';
  if (['/about/', '/contact/', '/privacy-policy/', '/terms/', '/disclaimer/'].includes(p)) return 'trust';
  if (p === '/editorial-policy/') return 'editorial';
  if (p === '/mobile-app/') return 'mobile-app';
  if (p === '/mock-test/') return 'common-mock-hub';
  if (p === '/mock-test/cbt-exam-demo/') return 'common-sectional';
  if (/^\/mock-test\/(english|maths|reasoning|general-awareness)\/$/.test(p)) return 'common-sectional';
  if (p === '/ssc/mock-test/') return 'ssc-mock-hub';
  // /ssc/ lists exam families (one live exam today) and has no indexable inbound links: held to phase 2.
  if (p === '/ssc/') return 'exam-family-hub';
  if (p === '/jpsc/') return 'exam-hub';
  if (p === '/ssc/exam-calendar/' || p === '/jpsc/exam-calendar/') return 'fact-page';
  if (p === '/daily-quiz/') return 'daily-quiz-hub';
  if (p.startsWith('/daily-quiz/')) return 'daily-quiz';
  if (p === '/tools/') return 'tool-hub';
  if (p.startsWith('/tools/marks-calculator/')) return 'marks-calculator';
  if (p.startsWith('/tools/') && p !== '/tools/') return p.split('/').filter(Boolean).length > 2 ? 'tool-preset' : 'tool-hub';
  if (p === '/questions/') return 'questions-hub';
  if (p.startsWith('/questions/')) return 'questions-topic';
  if (p.startsWith('/q/')) return 'q-page';
  if (p === '/jharkhand-gk/') return 'jharkhand-gk-hub';
  if (p.startsWith('/jharkhand-gk/')) return 'jharkhand-gk-topic';
  if (p.startsWith('/hi/')) return 'hindi';
  if (p === '/embed-quiz/' || p.startsWith('/embed/')) return 'embed-info';
  if (p.startsWith('/current-affairs/')) return 'current-affairs';
  const seg = p.split('/').filter(Boolean);
  if (seg.length >= 2 && ['syllabus', 'exam-pattern', 'eligibility', 'cut-off', 'salary', 'how-to-apply', 'exam-calendar'].includes(seg[1])) return 'fact-page';
  if (seg.length >= 2 && seg[1] === 'books') return 'books';
  if (seg.length >= 2 && seg[1] === 'practice') return seg.length > 2 ? 'subject-practice' : 'practice-hub';
  if (seg.length >= 2 && seg[1] === 'previous-year-papers') {
    if (seg.length === 2) return 'pyq-hub';
    if (seg.length === 3) return 'pyq-year';
    return seg.length > 4 ? 'pyq-year-subject-page-n' : 'pyq-year-subject';
  }
  if (seg.length >= 2 && seg[1] === 'mock-test') {
    if (seg[2] === 'sample-paper') return 'sample-paper';
    if (seg.length === 2) return 'exam-mock';
    return 'exam-sectional';
  }
  if (seg.length >= 2 && seg[1] === 'daily-quiz') return 'daily-quiz';
  if (seg.length === 1) return 'exam-hub';
  return null;
}

