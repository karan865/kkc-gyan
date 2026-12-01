import * as React from 'react';
import { calculateSalary } from '../../lib/salary';

interface PayLevelProp {
  level: number;
  basic: number;
}

interface HraProp {
  city: 'X' | 'Y' | 'Z';
  percent: number;
}

interface Props {
  examName: string;
  daPercent: number;
  daAsOf: string;
  hra: HraProp[];
  payLevels: PayLevelProp[];
}

export const SalaryCalculator: React.FC<Props> = ({
  examName,
  daPercent,
  daAsOf,
  hra,
  payLevels,
}) => {
  const [selectedBasic, setSelectedBasic] = React.useState(payLevels[0]?.basic ?? 44900);
  const [city, setCity] = React.useState<'X' | 'Y' | 'Z'>(hra[0]?.city ?? 'X');

  if (payLevels.length === 0) {
    return (
      <div className="p-4 rounded-[var(--r-lg)] border border-[var(--border)] bg-[var(--surface)] text-sm text-[var(--text-2)]">
        Salary calculator will appear once official {examName} pay levels and DA/HRA rates are verified.
      </div>
    );
  }

  const hraPercent = hra.find((h) => h.city === city)?.percent ?? 0;
  const breakdown = calculateSalary(selectedBasic, daPercent, hraPercent);

  return (
    <div className="p-5 rounded-[var(--r-lg)] border border-[var(--border)] bg-[var(--surface)] space-y-4">
      <div>
        <h3 className="text-base font-bold text-[var(--text)]">{examName} In-Hand Salary Calculator</h3>
        <p className="text-xs text-[var(--text-3)]">DA {daPercent}% (as of {daAsOf})</p>
      </div>
      <div className="grid sm:grid-cols-2 gap-3 text-xs">
        <label className="block text-[var(--text-2)]">
          Pay Level (Basic Pay)
          <select
            value={selectedBasic}
            onChange={(e) => setSelectedBasic(Number(e.target.value))}
            className="mt-1 w-full px-3 py-2 rounded border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)]"
          >
            {payLevels.map((pl) => (
              <option key={pl.level} value={pl.basic}>
                Level {pl.level} (₹{pl.basic.toLocaleString('en-IN')})
              </option>
            ))}
          </select>
        </label>
        <label className="block text-[var(--text-2)]">
          City Class (HRA)
          <select
            value={city}
            onChange={(e) => setCity(e.target.value as 'X' | 'Y' | 'Z')}
            className="mt-1 w-full px-3 py-2 rounded border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)]"
          >
            {hra.map((h) => (
              <option key={h.city} value={h.city}>
                Class {h.city} ({h.percent}%)
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        <div className="p-2.5 rounded bg-[var(--surface-2)]">
          <div className="text-[var(--text-3)]">Basic</div>
          <div className="font-bold text-[var(--text)]">₹{breakdown.basic.toLocaleString('en-IN')}</div>
        </div>
        <div className="p-2.5 rounded bg-[var(--surface-2)]">
          <div className="text-[var(--text-3)]">DA + HRA</div>
          <div className="font-bold text-[var(--text)]">₹{(breakdown.da + breakdown.hra).toLocaleString('en-IN')}</div>
        </div>
        <div className="p-2.5 rounded bg-[var(--surface-2)]">
          <div className="text-[var(--text-3)]">Gross</div>
          <div className="font-bold text-[var(--text)]">₹{breakdown.gross.toLocaleString('en-IN')}</div>
        </div>
        <div className="p-2.5 rounded bg-[var(--surface-2)]">
          <div className="text-[var(--text-3)]">Est. In-Hand</div>
          <div className="font-bold text-[var(--brand)]">₹{breakdown.estimatedInHand.toLocaleString('en-IN')}</div>
        </div>
      </div>
    </div>
  );
};
