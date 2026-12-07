import { loadHierarchy } from '../../engine/data';
import { routes } from './routes';

export interface SearchResultItem {
  id: string;
  type: 'exam' | 'subject' | 'topic' | 'page' | 'action';
  title: string;
  subtitle: string;
  url: string;
  badge?: string;
  icon?: string;
  /** Exam this result belongs to (exams/subjects/topics); undefined = common page or action */
  exam?: string;
}

const STATIC_PAGES: SearchResultItem[] = [
  { id: 'p-home', type: 'page', title: 'Home', subtitle: 'Marketing & overview', url: routes.home(), icon: 'home' },
  { id: 'p-dash', type: 'page', title: 'My Dashboard', subtitle: 'Daily goal, streak & overview', url: routes.app.dashboard(), icon: 'layout-dashboard' },
  { id: 'p-mock', type: 'page', title: 'Mock Tests', subtitle: 'Full-length CBT mock tests', url: routes.app.mocks(), icon: 'timer' },
  { id: 'p-plan', type: 'page', title: "Today's Study Plan", subtitle: 'Targeted daily checklist', url: routes.app.plan(), icon: 'calendar-check-2' },
  { id: 'p-rev', type: 'page', title: 'Revision Queue', subtitle: 'Spaced repetition mistakes', url: routes.app.revision(), icon: 'rotate-ccw' },
  { id: 'p-perf', type: 'page', title: 'Performance Analytics', subtitle: 'Topic mastery & accuracy', url: routes.app.performance(), icon: 'chart-column' },
  { id: 'p-bm', type: 'page', title: 'Bookmarks & Marked Questions', subtitle: 'Saved question notebook', url: routes.app.bookmarks(), icon: 'bookmark' },
  { id: 'p-set', type: 'page', title: 'Settings', subtitle: 'Theme, language & backups', url: routes.app.settings(), icon: 'settings' },
];

const STATIC_ACTIONS: SearchResultItem[] = [
  { id: 'a-plan', type: 'action', title: "Start today's plan", subtitle: 'Resume or generate daily goal', url: routes.app.plan(), icon: 'play' },
  { id: 'a-rev', type: 'action', title: 'Start revision session', subtitle: 'Review due mistakes', url: routes.app.revision(), icon: 'rotate-ccw' },
  { id: 'a-mock', type: 'action', title: 'Take a mock test', subtitle: 'Launch real CBT test interface', url: routes.app.mocks(), icon: 'timer' },
  { id: 'a-sw-ssc', type: 'action', title: 'Switch to SSC CGL', subtitle: 'Set active exam', url: routes.examHub('ssc-cgl'), icon: 'award' },
  { id: 'a-sw-jpsc', type: 'action', title: 'Switch to JPSC CCE', subtitle: 'Set active exam', url: routes.examPage('jpsc', 'practice'), icon: 'landmark' },
];

/** `exam` = Exam Focus slug: exam-specific results are limited to it. null/undefined = all exams. */
export async function searchContent(query: string, exam?: string | null): Promise<SearchResultItem[]> {
  const q = query.trim().toLowerCase();
  if (!q) {
    return [...STATIC_PAGES.slice(0, 4), ...STATIC_ACTIONS.slice(0, 3)];
  }

  const results: SearchResultItem[] = [];

  // 1. Pages & Actions
  for (const item of [...STATIC_PAGES, ...STATIC_ACTIONS]) {
    if (item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q)) {
      results.push(item);
    }
  }

  // 2. Hierarchy (Exams, Subjects, Topics)
  try {
    const hierarchy = await loadHierarchy();

    for (const exam of hierarchy.exams) {
      if (exam.name.toLowerCase().includes(q) || exam.slug.toLowerCase().includes(q)) {
        results.push({
          id: `exam-${exam.slug}`,
          type: 'exam',
          title: exam.name,
          subtitle: 'Exam syllabus & mock tests',
          url: exam.slug === 'jpsc' ? routes.examPage('jpsc', 'practice') : routes.examHub(exam.slug),
          icon: exam.icon || 'award',
          exam: exam.slug,
        });
      }
    }

    const examOfSubject = new Map<string, string>();
    for (const sub of hierarchy.subjects) {
      examOfSubject.set(sub.slug, typeof sub.examId === 'string' ? sub.examId : sub.examId?.slug || '');
    }

    for (const sub of hierarchy.subjects) {
      if (!sub.isActive) continue;
      if (sub.name.toLowerCase().includes(q) || sub.slug.toLowerCase().includes(q)) {
        results.push({
          id: `sub-${sub.slug}`,
          type: 'subject',
          title: sub.name,
          subtitle: `Subject (${typeof sub.examId === 'string' ? sub.examId : sub.examId?.slug || ''})`,
          url: routes.app.topics({ subjectId: sub.slug, subjectName: sub.name }),
          icon: 'book-open',
          exam: examOfSubject.get(sub.slug),
        });
      }
    }

    for (const top of hierarchy.topics) {
      if (!top.isActive) continue;
      if (top.name.toLowerCase().includes(q) || top.slug.toLowerCase().includes(q)) {
        results.push({
          id: `topic-${top.slug}`,
          type: 'topic',
          title: top.name,
          subtitle: `Topic in ${top.subjectId}`,
          url: routes.app.topics({ subjectId: top.subjectId, subjectName: top.subjectId, topicId: top.slug }),
          icon: 'list-checks',
          exam: examOfSubject.get(top.subjectId),
        });
      }
    }
  } catch {
    // If hierarchy isn't loaded yet, return matching static items
  }

  const focused = exam ? results.filter((r) => !r.exam || r.exam === exam) : results;
  return focused.slice(0, 15);
}
