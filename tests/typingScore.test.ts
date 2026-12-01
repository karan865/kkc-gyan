import { describe, it, expect } from 'vitest';
import { scoreTyping } from '../src/site/lib/typingScore';

describe('typingScore', () => {
  const passage = 'India has a diverse geography with mountains, rivers, and fertile plains.';

  it('scores perfect input with 0 errors and 100% accuracy', () => {
    const res = scoreTyping(passage, passage, 1);
    expect(res.fullErrors).toBe(0);
    expect(res.halfErrors).toBe(0);
    expect(res.errorPercent).toBe(0);
    expect(res.accuracyPercent).toBe(100);
  });

  it('counts one omission as 1 full error', () => {
    const typed = 'India has diverse geography with mountains, rivers, and fertile plains.';
    const res = scoreTyping(passage, typed, 1);
    expect(res.fullErrors).toBe(1);
    expect(res.halfErrors).toBe(0);
  });

  it('counts one extra word as 1 full error', () => {
    const typed = 'India has a very diverse geography with mountains, rivers, and fertile plains.';
    const res = scoreTyping(passage, typed, 1);
    expect(res.fullErrors).toBe(1);
  });

  it('counts case-only or punctuation-only difference as 1 half error', () => {
    const typed = 'india has a diverse geography with mountains rivers, and fertile plains.';
    const res = scoreTyping(passage, typed, 1);
    expect(res.halfErrors).toBe(2);
    expect(res.fullErrors).toBe(0);
  });

  it('handles empty input cleanly', () => {
    const res = scoreTyping(passage, '', 1);
    expect(res.keyDepressions).toBe(0);
    expect(res.grossWpm).toBe(0);
    expect(res.errorPercent).toBe(0);
  });
});
