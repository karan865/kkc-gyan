import { describe, it, expect } from 'vitest';
import { computeAgeOnDate, eligibleDobWindow, isEligibleForGroup } from '../src/site/lib/ageEligibility';

describe('ageEligibility', () => {
  it('computes exact age on cutoff date including leap years', () => {
    expect(computeAgeOnDate('2000-02-29', '2026-08-01')).toEqual({
      years: 26,
      months: 5,
      days: 3,
    });
    expect(computeAgeOnDate('2008-08-01', '2026-08-01')).toEqual({
      years: 18,
      months: 0,
      days: 0,
    });
  });

  it('returns null for dob after cutoff or invalid dates', () => {
    expect(computeAgeOnDate('2027-01-01', '2026-08-01')).toBeNull();
    expect(computeAgeOnDate('2000-02-30', '2026-08-01')).toBeNull();
  });

  it('checks boundary DOBs accurately with and without relaxation', () => {
    const win = eligibleDobWindow('2026-08-01', 18, 27, 3);
    expect(win).toEqual({ earliestDob: '1996-08-01', latestDob: '2008-08-01' });

    expect(isEligibleForGroup('1996-08-01', '2026-08-01', 18, 27, 3)).toBe(true);
    expect(isEligibleForGroup('1996-07-31', '2026-08-01', 18, 27, 3)).toBe(false);
    expect(isEligibleForGroup('2008-08-01', '2026-08-01', 18, 27, 3)).toBe(true);
    expect(isEligibleForGroup('2008-08-02', '2026-08-01', 18, 27, 3)).toBe(false);
  });
});
