export interface AgeParts {
  years: number;
  months: number;
  days: number;
}

/**
 * Computes exact age (years, months, days) on `cutoffIso` (YYYY-MM-DD) for `dobIso` (YYYY-MM-DD).
 * Returns null if either date is invalid or dob > cutoff.
 */
export function computeAgeOnDate(dobIso: string, cutoffIso: string): AgeParts | null {
  const dob = parseIsoDate(dobIso);
  const cutoff = parseIsoDate(cutoffIso);
  if (!dob || !cutoff) return null;
  if (dob.getTime() > cutoff.getTime()) return null;

  let years = cutoff.getUTCFullYear() - dob.getUTCFullYear();
  let months = cutoff.getUTCMonth() - dob.getUTCMonth();
  let days = cutoff.getUTCDate() - dob.getUTCDate();

  if (days < 0) {
    months -= 1;
    const prevMonthLastDay = new Date(Date.UTC(cutoff.getUTCFullYear(), cutoff.getUTCMonth(), 0)).getUTCDate();
    days += prevMonthLastDay;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return { years, months, days };
}

/**
 * Returns the earliest (oldest) and latest (youngest) eligible DOB (YYYY-MM-DD)
 * for an age range [minAge, maxAge] (with optional relaxationYears) as of `cutoffIso`.
 */
export function eligibleDobWindow(
  cutoffIso: string,
  minAge: number,
  maxAge: number,
  relaxationYears = 0,
): { earliestDob: string; latestDob: string } | null {
  const cutoff = parseIsoDate(cutoffIso);
  if (!cutoff) return null;

  const effMax = maxAge + relaxationYears;
  const earliest = new Date(Date.UTC(cutoff.getUTCFullYear() - effMax, cutoff.getUTCMonth(), cutoff.getUTCDate()));
  const latest = new Date(Date.UTC(cutoff.getUTCFullYear() - minAge, cutoff.getUTCMonth(), cutoff.getUTCDate()));

  return {
    earliestDob: formatIsoDate(earliest),
    latestDob: formatIsoDate(latest),
  };
}

export function isEligibleForGroup(
  dobIso: string,
  cutoffIso: string,
  minAge: number,
  maxAge: number,
  relaxationYears = 0,
): boolean {
  const win = eligibleDobWindow(cutoffIso, minAge, maxAge, relaxationYears);
  if (!win) return false;
  return dobIso >= win.earliestDob && dobIso <= win.latestDob;
}

function parseIsoDate(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]) - 1;
  const d = Number(m[3]);
  const dt = new Date(Date.UTC(y, mo, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo || dt.getUTCDate() !== d) return null;
  return dt;
}

function formatIsoDate(dt: Date): string {
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
