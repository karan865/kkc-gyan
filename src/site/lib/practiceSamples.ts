import { SUBJECT_SLUGS_BY_EXAM } from '../../data/exams/subjectSlugs';
import { getSample, getTopicStats, type BankQuestion } from './bank';

export interface TopicQuestionGroup {
  topicId: string;
  total: number;
  questions: BankQuestion[];
  startIndex: number;
}

export const SUBJECT_SAMPLE_TARGET = 30;

/**
 * Selects up to `targetCount` (default 30) explained questions for a subject,
 * grouped by topic in descending bank-size order. Caps initial picks at
 * `maxPerTopic` (4 for SSC Maths chapters, 5 for other subjects), then fills
 * remaining slots round-robin while keeping `polity <= 10` on GA when possible.
 */
export function getGroupedSubjectSamples(
  examSlug: string,
  subjectId: string,
  options?: { targetCount?: number; maxPerTopic?: number },
): TopicQuestionGroup[] {
  const targetCount = options?.targetCount ?? SUBJECT_SAMPLE_TARGET;
  const maxPerTopic = options?.maxPerTopic ?? (subjectId === 'quantitative-aptitude' ? 4 : 5);
  const stats = getTopicStats(examSlug)
    .filter((t) => t.subject === subjectId && t.explained > 0)
    .sort((a, b) => b.total - a.total || a.topic.localeCompare(b.topic));

  if (stats.length === 0 || targetCount <= 0) return [];

  const pools = new Map<string, BankQuestion[]>();
  const pickedByTopic = new Map<string, BankQuestion[]>();
  let totalPicked = 0;

  for (const stat of stats) {
    const allExplained = getSample(
      { exam: examSlug, subject: subjectId, topic: stat.topic, explainedOnly: true },
      stat.explained,
      `practice-group-${examSlug}-${subjectId}-${stat.topic}`,
    );
    pools.set(stat.topic, allExplained);
    pickedByTopic.set(stat.topic, []);
  }

  // Pass 1: up to `maxPerTopic` per topic in bank-size order
  for (const stat of stats) {
    if (totalPicked >= targetCount) break;
    const pool = pools.get(stat.topic) ?? [];
    const list = pickedByTopic.get(stat.topic)!;
    const take = Math.min(maxPerTopic, pool.length, targetCount - totalPicked);
    for (let i = 0; i < take; i++) {
      list.push(pool[i]);
      totalPicked++;
    }
  }

  // Pass 2: round-robin top-up if fewer than targetCount (preferring non-polity for GA <= 10 cap)
  let guard = 0;
  while (totalPicked < targetCount && guard < 100) {
    let addedAny = false;
    guard++;
    for (const stat of stats) {
      if (totalPicked >= targetCount) break;
      if (subjectId === 'general-awareness' && stat.topic === 'polity' && (pickedByTopic.get(stat.topic)?.length ?? 0) >= 10) {
        continue;
      }
      const pool = pools.get(stat.topic) ?? [];
      const list = pickedByTopic.get(stat.topic)!;
      if (list.length < pool.length) {
        list.push(pool[list.length]);
        totalPicked++;
        addedAny = true;
      }
    }
    if (!addedAny) {
      // Allow remaining pools (including polity if no other explained items remain)
      let fallbackAdded = false;
      for (const stat of stats) {
        if (totalPicked >= targetCount) break;
        const pool = pools.get(stat.topic) ?? [];
        const list = pickedByTopic.get(stat.topic)!;
        if (list.length < pool.length) {
          list.push(pool[list.length]);
          totalPicked++;
          fallbackAdded = true;
        }
      }
      if (!fallbackAdded) break;
    }
  }

  let runningIndex = 1;
  const groups: TopicQuestionGroup[] = [];
  for (const stat of stats) {
    const questions = pickedByTopic.get(stat.topic) ?? [];
    if (questions.length === 0) continue;
    groups.push({
      topicId: stat.topic,
      total: stat.total,
      questions,
      startIndex: runningIndex,
    });
    runningIndex += questions.length;
  }
  return groups;
}

/**
 * Selects up to 24 explained questions (3 per subject) for `/jpsc/practice/`,
 * preferring bilingual (Hindi + English) explained items first.
 */
export function getJpscHubSamples(perSubject = 3): BankQuestion[] {
  const entries = SUBJECT_SLUGS_BY_EXAM['jpsc'] ?? [];
  const out: BankQuestion[] = [];
  for (const entry of entries) {
    const bilingual = getSample(
      { exam: 'jpsc', subject: entry.subjectId, explainedOnly: true, withHindi: true },
      perSubject,
      `practice-hub-jpsc-${entry.urlSlug}`,
    );
    if (bilingual.length >= perSubject) {
      out.push(...bilingual);
    } else {
      const seen = new Set(bilingual.map((q) => q._id));
      const fallback = getSample(
        { exam: 'jpsc', subject: entry.subjectId, explainedOnly: true, excludeIds: seen },
        perSubject - bilingual.length,
        `practice-hub-jpsc-en-${entry.urlSlug}`,
      );
      out.push(...bilingual, ...fallback);
    }
  }
  return out;
}

/**
 * Returns the primary-home sample IDs shown on `/<exam>/practice/<subject>/`
 * (and JPSC's 24 hub samples) so mock previews, daily quizzes, and the SSC hub
 * exclude them cleanly (G6).
 */
export function getPracticeSampleIds(examSlug: string, subjectSlug?: string): Set<string> {
  const entries = SUBJECT_SLUGS_BY_EXAM[examSlug] ?? [];
  const filtered = subjectSlug
    ? entries.filter((e) => e.urlSlug === subjectSlug || e.subjectId === subjectSlug)
    : entries;
  const ids = new Set<string>();

  for (const entry of filtered) {
    const groups = getGroupedSubjectSamples(examSlug, entry.subjectId);
    for (const g of groups) {
      for (const q of g.questions) ids.add(q._id);
    }
  }

  if (examSlug === 'jpsc' && !subjectSlug) {
    for (const q of getJpscHubSamples()) ids.add(q._id);
  }

  return ids;
}
