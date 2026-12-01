import { describe, expect, it } from 'vitest';
import { LAUNCH_PHASE, pageTypeForPath, phaseAllows } from '../src/site/seo/launchPhase';

describe('phase-one indexing policy', () => {
  it('keeps thin and doorway templates outside the launch index', () => {
    expect(LAUNCH_PHASE).toBe(1);
    for (const path of [
      '/q/example-question/',
      '/hi/ssc-cgl/',
      '/ssc/mock-test/',
      '/mock-test/reasoning/',
      '/ssc-cgl/books/',
      '/embed-quiz/',
    ]) {
      const type = pageTypeForPath(path);
      expect(type, path).not.toBeNull();
      expect(phaseAllows(type!), path).toBe(false);
    }
  });

  it('keeps the intended phase-one page types available', () => {
    for (const path of [
      '/',
      '/exams/',
      '/ssc-cgl/',
      '/ssc-cgl/mock-test/',
      '/ssc-cgl/previous-year-papers/',
      '/daily-quiz/',
      '/tools/',
      '/questions/',
      '/questions/time-speed-distance/',
      '/jharkhand-gk/',
    ]) {
      const type = pageTypeForPath(path);
      expect(type, path).not.toBeNull();
      expect(phaseAllows(type!), path).toBe(true);
    }
  });
});
