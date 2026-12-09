export type SyllabusPriority = 'High' | 'Medium' | 'Low';
export type SyllabusPoolType = 'Fixed' | 'Shared Pool';
export type SyllabusAccent = 'violet' | 'blue' | 'emerald' | 'amber' | 'rose' | 'teal' | 'indigo';

export interface SyllabusUnit {
  id: string;
  unitSlug: string;
  topicSlug: string;
  order?: number;
  title: string;
  titleHi?: string;
  questions: number;
  marks: number;
  questionsRange?: [number, number];
  marksRange?: [number, number];
  poolType: SyllabusPoolType;
  chapters: string[];
  note?: string;
}

export interface SyllabusSection {
  sectionCode: string;
  title: string;
  titleHi?: string;
  subjectSlug: string;
  fallbackSubjectSlug?: string;
  questions: number;
  marks: number;
  percentShare: number;
  priority: SyllabusPriority;
  icon: string;
  accent: SyllabusAccent;
  lockedMinutes?: number;
  markingRule?: string;
  sharedPoolNote?: string;
  units: SyllabusUnit[];
}

export interface SyllabusPaper {
  id: string;
  paperSlug: string;
  tabLabel: string;
  shortName: string;
  title: string;
  totalSections: number;
  totalQuestions: number;
  totalMarks: number;
  durationMinutes: number;
  marksPerQuestion?: number;
  negativeMarkingLabel?: string;
  timerModeLabel?: string;
  highestWeightageLabel: string;
  defaultSectionCode: string;
  sections: SyllabusSection[];
}

export interface SyllabusInsightBanner {
  title: string;
  body: string;
  ctaLabel: string;
  targetPaperId: string;
}

export interface ExamSyllabusBundle {
  examSlug: string;
  heading?: string;
  headingHighlight?: string;
  headingSuffix?: string;
  subtitle: string;
  headerBadgeText: string;
  searchPlaceholder: string;
  defaultPaperId: string;
  papersOrder: string[];
  papers: Record<string, SyllabusPaper>;
  insightBanner: SyllabusInsightBanner;
}

export interface ExamSubjectSyllabusLookup {
  bundle: ExamSyllabusBundle;
  paper: SyllabusPaper;
  section: SyllabusSection;
}

export interface ExamTopicSyllabusLookup {
  bundle: ExamSyllabusBundle;
  paper: SyllabusPaper;
  section: SyllabusSection;
  topicSlug: string;
  title: string;
  titleHi?: string;
  questions: number;
  marks: number;
  questionsRange?: [number, number];
  marksRange?: [number, number];
  poolType: SyllabusPoolType;
  order: number;
  chapters: string[];
}

export function formatSyllabusQuestionsLabel(unit: {
  questions: number;
  questionsRange?: [number, number];
}): string {
  if (unit.questionsRange) {
    const [minQ, maxQ] = unit.questionsRange;
    if (minQ === maxQ) return `${minQ} ${minQ === 1 ? 'Q' : 'Qs'}`;
    return `${minQ}–${maxQ} Qs`;
  }
  return `${unit.questions} ${unit.questions === 1 ? 'Q' : 'Qs'}`;
}

export function formatSyllabusMarksLabel(unit: {
  marks: number;
  marksRange?: [number, number];
}): string {
  if (unit.marksRange) {
    const [minM, maxM] = unit.marksRange;
    if (minM === maxM) return `${minM} Marks`;
    return `${minM}–${maxM} Marks`;
  }
  return `${unit.marks} Marks`;
}
