import { describe, it, expect } from 'vitest';
import { SUBJECT_SLUGS_BY_EXAM } from '../src/data/exams/subjectSlugs';
import { SUBJECT_PAGE_TITLES } from '../src/data/exams/pageTitles';
import { titleWithBrand } from '../src/site/lib/brand';
import { getQuestions } from '../src/site/lib/bank';

describe('subjectSlugs mapping', () => {
  it('every mapped subjectId exists in the question bank', () => {
    for (const [examSlug, entries] of Object.entries(SUBJECT_SLUGS_BY_EXAM)) {
      const qs = getQuestions({ exam: examSlug });
      const availableSubjects = new Set(qs.map((q) => q.subjectId));
      for (const entry of entries) {
        expect(availableSubjects.has(entry.subjectId)).toBe(true);
      }
    }
  });

  it('provides a properly cased titleLabel for every subject entry', () => {
    for (const entries of Object.values(SUBJECT_SLUGS_BY_EXAM)) {
      for (const entry of entries) {
        expect(entry.titleLabel.length).toBeGreaterThan(0);
        expect(entry.titleLabel[0]).toBe(entry.titleLabel[0].toUpperCase());
      }
    }
  });

  it('keeps every G1 page title within 60 chars and descriptions within 120-155 chars', () => {
    const expectedKeys = [
      'ssc-cgl/mock-test/english',
      'ssc-cgl/mock-test/general-awareness',
      'ssc-cgl/mock-test/maths',
      'ssc-cgl/mock-test/reasoning',
      'ssc-cgl/practice',
      'ssc-cgl/practice/general-awareness',
      'ssc-cgl/practice/maths',
      'ssc-cgl/practice/reasoning',
      'jpsc/practice',
    ];
    for (const key of expectedKeys) {
      const entry = SUBJECT_PAGE_TITLES[key];
      expect(entry, key).toBeDefined();
      const renderedTitle = titleWithBrand(entry.title);
      expect(renderedTitle.length, key).toBeLessThanOrEqual(60);
      expect(entry.h1.length, key).toBeGreaterThan(10);
      if (entry.description) {
        const renderedDesc = entry.description.replace('{total}', '2,486').replace('{hindi}', '1,784');
        expect(renderedDesc.length, key).toBeGreaterThanOrEqual(120);
        expect(renderedDesc.length, key).toBeLessThanOrEqual(155);
      }
    }
  });
});
