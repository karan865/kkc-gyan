import { describe, expect, it } from 'vitest';
import { primaryQuestionHome, questionHasPrimaryExplanation } from '../src/site/lib/questionHome';
import { selectQuestionPages } from '../src/site/lib/questionPages';

describe('primary question explanation home', () => {
  it('exposes a full explanation on exactly its selected primary path', () => {
    const selected = selectQuestionPages(50);
    const question = selected.find((entry) => primaryQuestionHome(entry.question)?.indexable)?.question;
    expect(question).toBeDefined();
    if (!question) return;

    const home = primaryQuestionHome(question);
    expect(home).toBeDefined();
    expect(questionHasPrimaryExplanation(question, home!.href)).toBe(true);
    expect(questionHasPrimaryExplanation(question, '/q/non-primary-question/')).toBe(false);
  });
});
