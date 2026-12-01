import * as React from 'react';
import { computeAgeOnDate, eligibleDobWindow, isEligibleForGroup } from '../../lib/ageEligibility';

export interface AgeGroupProp {
  label: string;
  minAge: number;
  maxAge: number;
  posts?: string[];
}

export interface RelaxationProp {
  category: string;
  years: number;
  note?: string;
}

interface Props {
  examName: string;
  ageCutoffDate?: string;
  ageGroups: AgeGroupProp[];
  relaxations: RelaxationProp[];
}

export const AgeEligibility: React.FC<Props> = ({
  examName,
  ageCutoffDate,
  ageGroups,
  relaxations,
}) => {
  const [dob, setDob] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState(
    relaxations[0]?.category ?? 'General / UR',
  );

  if (!ageCutoffDate || ageGroups.length === 0) {
    return (
      <div className="p-4 rounded-[var(--r-lg)] border border-[var(--border)] bg-[var(--surface)] text-sm text-[var(--text-2)]">
        Age eligibility calculator will appear once the official {examName} cut-off date and age groups are verified.
      </div>
    );
  }

  const relaxationYears =
    relaxations.find((r) => r.category === selectedCategory)?.years ?? 0;
  const age = dob ? computeAgeOnDate(dob, ageCutoffDate) : null;

  return (
    <div className="p-5 rounded-[var(--r-lg)] border border-[var(--border)] bg-[var(--surface)] space-y-4">
      <div>
        <h3 className="text-base font-bold text-[var(--text)]">
          {examName} Age Eligibility Calculator
        </h3>
        <p className="text-xs text-[var(--text-3)]">
          Calculated as on official cut-off date: <strong>{ageCutoffDate}</strong>
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <label className="block text-xs font-semibold text-[var(--text-2)]">
          Date of Birth
          <input
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-[var(--r-md)] border border-[var(--border)] bg-[var(--surface-2)] text-sm text-[var(--text)]"
          />
        </label>

        <label className="block text-xs font-semibold text-[var(--text-2)]">
          Category
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-[var(--r-md)] border border-[var(--border)] bg-[var(--surface-2)] text-sm text-[var(--text)]"
          >
            {relaxations.length > 0 ? (
              relaxations.map((r) => (
                <option key={r.category} value={r.category}>
                  {r.category} ({r.years > 0 ? `+${r.years} yrs` : 'No relaxation'})
                </option>
              ))
            ) : (
              <option value="General / UR">General / UR (No relaxation)</option>
            )}
          </select>
        </label>
      </div>

      <div aria-live="polite" className="space-y-2">
        {dob && !age && (
          <p className="text-xs text-red-500">
            Please enter a valid date of birth on or before {ageCutoffDate}.
          </p>
        )}

        {age && (
          <div className="space-y-2 pt-1">
            <p className="text-sm font-semibold text-[var(--text)]">
              Your age on {ageCutoffDate}:{' '}
              <span className="text-[var(--brand)]">
                {age.years} years, {age.months} months, {age.days} days
              </span>
            </p>

            <div className="divide-y divide-[var(--border)] border border-[var(--border)] rounded-[var(--r-md)] overflow-hidden">
              {ageGroups.map((g) => {
                const ok = isEligibleForGroup(dob, ageCutoffDate, g.minAge, g.maxAge, relaxationYears);
                const win = eligibleDobWindow(ageCutoffDate, g.minAge, g.maxAge, relaxationYears);
                return (
                  <div key={g.label} className="px-3 py-2.5 bg-[var(--surface-2)] flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div>
                      <span className="font-semibold text-[var(--text)]">{g.label}</span>
                      <span className="text-[var(--text-3)] ml-2">
                        (limit {g.minAge}–{g.maxAge} yrs{relaxationYears > 0 ? `, +${relaxationYears} yrs relaxation` : ''})
                      </span>
                      {win && (
                        <div className="text-[11px] text-[var(--text-3)]">
                          Eligible DOB window: {win.earliestDob} to {win.latestDob}
                        </div>
                      )}
                    </div>
                    <span className={`font-bold ${ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                      {ok ? 'Eligible' : 'Not eligible'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <p className="text-[11px] text-[var(--text-3)]">
        Always confirm with the official {examName} notification before applying.
      </p>
    </div>
  );
};
