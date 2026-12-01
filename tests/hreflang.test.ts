import { describe, expect, it } from 'vitest';
import { hindiTwinPath } from '../src/site/i18n';

const exams = ['ssc-cgl', 'jpsc'];

describe('hindiTwinPath', () => {
  it('maps pages that have a Hindi version', () => {
    expect(hindiTwinPath('/jpsc/', exams)).toBe('/hi/jpsc/');
    expect(hindiTwinPath('/ssc-cgl/syllabus/', exams)).toBe('/hi/ssc-cgl/syllabus/');
    expect(hindiTwinPath('/jpsc/cut-off/', exams)).toBe('/hi/jpsc/cut-off/');
    expect(hindiTwinPath('/ssc/', exams)).toBe('/hi/ssc/');
    expect(hindiTwinPath('/jharkhand-gk/', exams)).toBe('/hi/jharkhand-gk/');
  });

  it('returns null for pages without a Hindi version', () => {
    expect(hindiTwinPath('/ssc-cgl/practice/', exams)).toBeNull();
    expect(hindiTwinPath('/tools/', exams)).toBeNull();
    expect(hindiTwinPath('/about/', exams)).toBeNull();
    expect(hindiTwinPath('/', exams)).toBeNull();
  });
});
