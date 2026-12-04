import { describe, expect, it } from 'vitest';
import { getDailyQuiz } from '../src/site/lib/dailyQuiz';
import {
  getGroupedSubjectSamples,
  getJpscHubSamples,
  getPracticeSampleIds,
} from '../src/site/lib/practiceSamples';

describe('grouped practice samples and G6 separation', () => {
  it('selects 30 explained GA questions across >= 5 topics with polity <= 10', () => {
    const groups = getGroupedSubjectSamples('ssc-cgl', 'general-awareness', {
      targetCount: 30,
      maxPerTopic: 5,
    });
    expect(groups.length).toBeGreaterThanOrEqual(5);
    const total = groups.reduce((n, g) => n + g.questions.length, 0);
    expect(total).toBe(30);
    const polityCount = groups.find((g) => g.topicId === 'polity')?.questions.length ?? 0;
    expect(polityCount).toBeLessThanOrEqual(10);
  });

  it('selects 30 explained Maths questions across >= 6 chapters', () => {
    const groups = getGroupedSubjectSamples('ssc-cgl', 'quantitative-aptitude', {
      targetCount: 30,
      maxPerTopic: 4,
    });
    expect(groups.length).toBeGreaterThanOrEqual(6);
    const total = groups.reduce((n, g) => n + g.questions.length, 0);
    expect(total).toBe(30);
  });

  it('selects 30 explained Reasoning questions across >= 6 topics', () => {
    const groups = getGroupedSubjectSamples('ssc-cgl', 'reasoning', {
      targetCount: 30,
      maxPerTopic: 5,
    });
    expect(groups.length).toBeGreaterThanOrEqual(6);
    const total = groups.reduce((n, g) => n + g.questions.length, 0);
    expect(total).toBe(30);
  });

  it('selects 24 explained JPSC hub samples (3 per subject) and excludes them from daily quiz', () => {
    const jpscSamples = getJpscHubSamples(3);
    expect(jpscSamples.length).toBe(24);
    const jpscSampleIds = getPracticeSampleIds('jpsc');
    const daily = getDailyQuiz('jpsc', '2026-12-04');
    expect(daily.questions.filter((q) => jpscSampleIds.has(q._id))).toEqual([]);
  });
});
