export interface SalaryBreakdown {
  basic: number;
  da: number;
  hra: number;
  ta: number;
  gross: number;
  npsDeduction: number;
  estimatedInHand: number;
}

export function calculateSalary(
  basic: number,
  daPercent: number,
  hraPercent: number,
  ta = 0,
): SalaryBreakdown {
  const da = Math.round((basic * daPercent) / 100);
  const hra = Math.round((basic * hraPercent) / 100);
  const gross = basic + da + hra + ta;
  const npsDeduction = Math.round(((basic + da) * 10) / 100);
  const estimatedInHand = gross - npsDeduction;
  return { basic, da, hra, ta, gross, npsDeduction, estimatedInHand };
}
