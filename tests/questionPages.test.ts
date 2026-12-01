import { describe, it, expect } from 'vitest';
import type { BankQuestion } from '../src/site/lib/bank';
import { isEligibleQuestionPage, questionSlug, selectQuestionPages } from '../src/site/lib/questionPages';

function makeQ(overrides: Partial<BankQuestion> = {}): BankQuestion {
  return {
    _id: 'ssc-cgl-2024-q-123456',
    subjectId: 'quantitative-aptitude',
    topicId: 'percentage',
    questionText: 'If the price of sugar increases by 25 percent, by how much percent should a household reduce consumption?',
    optionA: '15%',
    optionB: '20%',
    optionC: '25%',
    optionD: '30%',
    correctAnswer: 'B',
    explanation: 'Let the original price be 100 and consumption be 100, so expenditure is 10000. After a 25% increase, new price is 125. To keep expenditure constant at 10000, new consumption = 10000 / 125 = 80, which is a 20% reduction.',
    source: 'PYQ SSC CGL 2024',
    ...overrides,
  } as BankQuestion;
}

describe('questionPages selection and slugging', () => {
  it('accepts eligible PYQ with >= 200 char explanation', () => {
    expect(isEligibleQuestionPage(makeQ())).toBe(true);
  });

  it('excludes clones and GEN-sourced questions', () => {
    expect(isEligibleQuestionPage(makeQ({ cloneOf: 'orig-1' }))).toBe(false);
    expect(isEligibleQuestionPage(makeQ({ source: 'GEN-math-1' }))).toBe(false);
  });

  it('excludes short stems and short explanations', () => {
    expect(isEligibleQuestionPage(makeQ({ questionText: 'What is 2 + 2?' }))).toBe(false);
    expect(isEligibleQuestionPage(makeQ({ explanation: 'Option B is correct.' }))).toBe(false);
  });

  it('generates stable kebab-case slug with id suffix', () => {
    const slug = questionSlug(makeQ());
    expect(slug.endsWith('-123456')).toBe(true);
    expect(slug).toMatch(/^[a-z0-9-]+$/);
  });

  it('selects unique slugs up to batch limit', () => {
    const selected = selectQuestionPages(50);
    const slugs = new Set(selected.map((s) => s.slug));
    expect(slugs.size).toBe(selected.length);
    expect(selected.length).toBeLessThanOrEqual(50);
  });
});
