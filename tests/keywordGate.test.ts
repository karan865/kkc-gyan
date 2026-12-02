import { describe, expect, it } from 'vitest';
import { isKeywordTargeted } from '../src/site/seo/keywordGate';

describe('keyword gate', () => {
  it('allows pages that target filtered keywords', () => {
    for (const path of ['/', '/ssc-cgl/', '/ssc-cgl/mock-test/', '/ssc-cgl/practice/maths', '/jpsc/', '/mock-test/', '/tools/typing-test/']) {
      expect(isKeywordTargeted(path), path).toBe(true);
    }
  });

  it('holds back pages with no target keyword yet', () => {
    for (const path of ['/jpsc/mock-test/', '/jpsc/practice/history/', '/jharkhand-gk/', '/questions/geometry/', '/tools/', '/privacy-policy/', '/ssc-cgl/practice/english/']) {
      expect(isKeywordTargeted(path), path).toBe(false);
    }
  });
});
