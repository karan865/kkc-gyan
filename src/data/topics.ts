import fs from 'node:fs';
import path from 'node:path';

export type TopicSubject = 'maths' | 'reasoning' | 'english' | 'general-awareness' | 'indian-history' | 'indian-geography' | 'indian-economy' | 'general-science';

export interface PublicTopic {
  slug: string;
  name: string;
  subject: TopicSubject;
  sources: string[];
  tier?: 'tier-1' | 'tier-2';
}

export interface TopicDirectoryGroup {
  slug: string;
  name: string;
  topics: PublicTopic[];
}

const subjectByHierarchy: Record<string, TopicSubject> = {
  'quantitative-aptitude': 'maths', 'ssc-t2-maths': 'maths',
  reasoning: 'reasoning', english: 'english', 'general-awareness': 'general-awareness',
  'prelims-gs1-history': 'indian-history', 'prelims-gs1-geography': 'indian-geography',
  'prelims-gs1-polity': 'general-awareness', 'prelims-gs1-economy': 'indian-economy',
  'prelims-gs1-science': 'general-science',
};

const publicSlugOverrides: Record<string, string> = {
  profit_loss: 'profit-and-loss', time_speed_distance: 'time-speed-distance',
  number_system: 'number-system', coding_decoding: 'coding-decoding',
  blood_relations: 'blood-relations', one_word_substitution: 'one-word-substitution',
  synonyms_antonyms: 'synonyms-antonyms', polity: 'indian-polity', history: 'indian-history-gk',
  general_science: 'general-science-basics',
  'prelims-gs1-hist-ancient': 'ancient-indian-history',
};

const mergedSourceAliases: Record<string, string> = {
  'prelims-gs1-pol-const': 'indian-polity',
  'prelims-gs1-hist-ancient': 'ancient-indian-history',
};

function hierarchy(): { topics: { slug: string; name: string; subjectId: string }[] } {
  return JSON.parse(fs.readFileSync(path.resolve('public/data/hierarchy.json'), 'utf8'));
}

function cleanSlug(slug: string): string {
  return publicSlugOverrides[slug] ?? slug.toLowerCase().replace(/_/g, '-').replace(/[^a-z0-9-]/g, '').replace(/-+/g, '-').replace(/^-|-$/g, '');
}

export function publicTopics(): PublicTopic[] {
  return buildPublicTopics(hierarchy().topics);
}

export function buildPublicTopics(sourceTopics: { slug: string; name: string; subjectId: string }[]): PublicTopic[] {
  const merged = new Map<string, PublicTopic>();
  for (const topic of sourceTopics) {
    const subject = subjectByHierarchy[topic.subjectId];
    if (!subject || /jharkhand/i.test(`${topic.slug} ${topic.name} ${topic.subjectId}`)) continue;
    const slug = mergedSourceAliases[topic.slug] ?? cleanSlug(topic.slug);
    if (!slug || slug.includes('--')) continue;
    const tier: 'tier-1' | 'tier-2' | undefined =
      topic.subjectId === 'ssc-t2-maths'
        ? 'tier-2'
        : topic.subjectId === 'quantitative-aptitude'
          ? 'tier-1'
          : undefined;
    const existing = merged.get(slug);
    if (existing) {
      if (!existing.sources.includes(topic.slug)) existing.sources.push(topic.slug);
      if (tier && !existing.tier) existing.tier = tier;
    } else {
      merged.set(slug, { slug, name: topic.name, subject, sources: [topic.slug], ...(tier ? { tier } : {}) });
    }
  }
  return [...merged.values()].sort((a, b) => a.subject.localeCompare(b.subject) || a.name.localeCompare(b.name));
}

/** Groups topics for /questions/, splitting Tier 1 and Tier 2 Maths so no group repeats a label. */
export function buildTopicDirectoryGroups(topics: PublicTopic[]): TopicDirectoryGroup[] {
  const groups: TopicDirectoryGroup[] = [];
  for (const hub of SUBJECT_HUBS) {
    const hubTopics = topics.filter((topic) => topic.subject === hub.slug);
    if (hubTopics.length === 0) continue;
    if (hub.slug === 'maths') {
      const isTier2 = (topic: PublicTopic) => topic.tier === 'tier-2' || topic.sources.every((s) => s.startsWith('t2-'));
      const tier1 = hubTopics.filter((topic) => !isTier2(topic));
      const tier2 = hubTopics.filter((topic) => isTier2(topic));
      if (tier1.length > 0) groups.push({ slug: 'maths-tier-1', name: 'Maths (Tier 1)', topics: tier1 });
      if (tier2.length > 0) groups.push({ slug: 'maths-tier-2', name: 'Maths (Tier 2)', topics: tier2 });
    } else {
      groups.push({ slug: hub.slug, name: hub.name, topics: hubTopics });
    }
  }
  return groups;
}

export const SUBJECT_HUBS: { slug: TopicSubject; name: string }[] = [
  { slug: 'maths', name: 'Maths' }, { slug: 'reasoning', name: 'Reasoning' },
  { slug: 'english', name: 'English' }, { slug: 'general-awareness', name: 'General Awareness' },
  { slug: 'indian-history', name: 'Indian History' }, { slug: 'indian-geography', name: 'Indian Geography' },
  { slug: 'indian-economy', name: 'Indian Economy' }, { slug: 'general-science', name: 'General Science' },
];

export const SUBJECT_ID_BY_HUB: Record<TopicSubject, string> = {
  maths: 'quantitative-aptitude', reasoning: 'reasoning', english: 'english',
  'general-awareness': 'general-awareness', 'indian-history': 'prelims-gs1-history',
  'indian-geography': 'prelims-gs1-geography', 'indian-economy': 'prelims-gs1-economy',
  'general-science': 'prelims-gs1-science',
};

export const RESERVED_TOPIC_SLUGS = new Set([...SUBJECT_HUBS.map((hub) => hub.slug), 'index', 'api', 'page', 'search']);
