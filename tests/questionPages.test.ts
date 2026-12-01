import { describe, it, expect } from 'vitest';
import type { BankQuestion } from '../src/site/lib/bank';
import { buildQuestionTitles, isEligibleQuestionPage, questionSlug, selectQuestionPages, shingleJaccard } from '../src/site/lib/questionPages';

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
    explanation: 'Let the original price be 100 and consumption be 100 units, so expenditure is 10000. After a 25% increase, the new price is 125 per unit. To keep expenditure constant at 10000, new consumption is 10000 divided by 125, which equals 80 units. The reduction is 100 minus 80, or 20 units. As a percentage of the original 100 units, the reduction is (20 / 100) times 100 = 20%. Therefore option B is correct.',
    source: 'PYQ SSC CGL 2024',
    ...overrides,
  } as BankQuestion;
}

describe('questionPages selection and slugging', () => {
  it('accepts eligible PYQ with >= 300 char explanation', () => {
    expect(isEligibleQuestionPage(makeQ())).toBe(true);
    expect(isEligibleQuestionPage(makeQ({ explanation: 'A'.repeat(299) }))).toBe(false);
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

  it('keeps the complete question wording in the noindex detail-page title', () => {
    const question = makeQ({ questionText: 'Which method should a student use to compare two compound interest options over a period of several years when the principal values and annual rates differ?' });
    const title = buildQuestionTitles([{ slug: 'long-question', question }]).get('long-question');
    expect(title).toContain(question.questionText.replace(/[?.!]+$/, ''));
  });

  it('selects unique slugs up to batch limit', () => {
    const selected = selectQuestionPages(50);
    const slugs = new Set(selected.map((s) => s.slug));
    expect(slugs.size).toBe(selected.length);
    expect(selected.length).toBeLessThanOrEqual(50);
  });

  it('measures overlap with eight-word shingles', () => {
    expect(shingleJaccard('a b c d e f g h i', 'a b c d e f g h j')).toBeGreaterThan(0);
  });

  it('keeps no near-duplicate pair at or above the 0.45 selection threshold', () => {
    const selected = selectQuestionPages(50).map((entry) => entry.question);
    const facts = selected.map((q) => {
      const answer = String((q as unknown as Record<string, unknown>)[`option${q.correctAnswer}`] ?? '');
      return `${q.questionText} ${answer} ${q.explanation ?? ''}`
        .replace(/\b(jpsc[ -]?style|reverse association|statement[ -]?based|contextual(?: question)?|match the following style)\b/gi, ' ')
        .toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
    });
    for (let i = 0; i < facts.length; i++) {
      for (let j = i + 1; j < facts.length; j++) {
        expect(shingleJaccard(facts[i], facts[j]), `pair ${i}/${j}`).toBeLessThan(0.45);
      }
    }
  });
});
