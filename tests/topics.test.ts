import { describe, expect, it } from 'vitest';
import { buildPublicTopics, RESERVED_TOPIC_SLUGS } from '../src/data/topics';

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
});
