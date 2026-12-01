import { describe, it, expect } from 'vitest';
import { calculateSalary } from '../src/site/lib/salary';

describe('salary', () => {
  it('computes gross and estimated in-hand salary accurately', () => {
    const res = calculateSalary(44900, 50, 27, 3600);
    expect(res.da).toBe(22450);
    expect(res.hra).toBe(12123);
    expect(res.gross).toBe(44900 + 22450 + 12123 + 3600);
    expect(res.npsDeduction).toBe(6735);
    expect(res.estimatedInHand).toBe(res.gross - 6735);
  });
});
