import { describe, expect, it } from 'vitest';
import { buildPublicTopics, buildTopicDirectoryGroups, publicTopics, RESERVED_TOPIC_SLUGS } from '../src/data/topics';
import { getTopicQuestions } from '../src/site/lib/bank';

describe('public question topics', () => {
  it('maps known hierarchy topics to clean, unique public slugs', () => {
    const topics = buildPublicTopics([
      { slug: 'profit_loss', name: 'Profit & Loss', subjectId: 'quantitative-aptitude' },
      { slug: 'prelims-gs1-pol-const', name: 'Polity', subjectId: 'prelims-gs1-polity' },
      { slug: 'polity', name: 'Indian Polity', subjectId: 'general-awareness' },
      { slug: 'prelims-gs2-history', name: 'Jharkhand History', subjectId: 'prelims-gs2-history' },
    ]);
    expect(topics.find((topic) => topic.slug === 'profit-and-loss')?.sources).toEqual(['profit_loss']);
    expect(topics.find((topic) => topic.slug === 'indian-polity')?.sources).toEqual(['prelims-gs1-pol-const', 'polity']);
    expect(topics.some((topic) => topic.name === 'Jharkhand History')).toBe(false);
    expect(new Set(topics.map((topic) => topic.slug)).size).toBe(topics.length);
    expect(topics.some((topic) => RESERVED_TOPIC_SLUGS.has(topic.slug))).toBe(false);
  });

  it('reserves subject hub names so route generation can detect collisions', () => {
    const topics = buildPublicTopics([{ slug: 'maths', name: 'Maths', subjectId: 'quantitative-aptitude' }]);
    expect(topics[0]?.slug).toBe('maths');
    expect(RESERVED_TOPIC_SLUGS.has(topics[0]!.slug)).toBe(true);
  });

  it('separates Tier 1 and Tier 2 Maths into distinct groups without duplicate labels', () => {
    const topics = buildPublicTopics([
      { slug: 'algebra', name: 'Algebra', subjectId: 'quantitative-aptitude' },
      { slug: 'time_speed_distance', name: 'Time, Speed & Distance', subjectId: 'quantitative-aptitude' },
      { slug: 't2-algebra', name: 'Algebra', subjectId: 'ssc-t2-maths' },
      { slug: 't2-time-speed-distance', name: 'Time, Speed & Distance', subjectId: 'ssc-t2-maths' },
    ]);
    const groups = buildTopicDirectoryGroups(topics);
    expect(groups.map((g) => g.name)).toEqual(['Maths (Tier 1)', 'Maths (Tier 2)']);
    for (const group of groups) {
      const labels = group.topics.map((t) => t.name.trim().toLowerCase());
      expect(new Set(labels).size, group.name).toBe(labels.length);
    }
  });

  it('has no duplicate topic label within any rendered directory group', () => {
    const active = publicTopics().filter((topic) => getTopicQuestions(topic.sources).length > 0);
    const groups = buildTopicDirectoryGroups(active);
    expect(groups.some((g) => g.name === 'Maths (Tier 1)')).toBe(true);
    expect(groups.some((g) => g.name === 'Maths (Tier 2)')).toBe(true);
    for (const group of groups) {
      const labels = group.topics.map((t) => t.name.trim().toLowerCase());
      expect(new Set(labels).size, `duplicate label in ${group.name}`).toBe(labels.length);
    }
  });
});
