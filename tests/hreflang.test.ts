import { describe, expect, it } from 'vitest';
import { hindiTwinPath } from '../src/site/i18n';

const exams = ['ssc-cgl', 'jpsc'];

describe('hindiTwinPath', () => {
  it('omits Hindi twins while those pages are outside launch phase one', () => {
    expect(hindiTwinPath('/jpsc/', exams)).toBeNull();
    expect(hindiTwinPath('/ssc-cgl/syllabus/', exams)).toBeNull();
    expect(hindiTwinPath('/jpsc/cut-off/', exams)).toBeNull();
    expect(hindiTwinPath('/ssc/', exams)).toBeNull();
    expect(hindiTwinPath('/jharkhand-gk/', exams)).toBeNull();
  });

  it('returns null for pages without a Hindi version', () => {
    expect(hindiTwinPath('/ssc-cgl/practice/', exams)).toBeNull();
    expect(hindiTwinPath('/tools/', exams)).toBeNull();
    expect(hindiTwinPath('/about/', exams)).toBeNull();
    expect(hindiTwinPath('/', exams)).toBeNull();
  });
});
