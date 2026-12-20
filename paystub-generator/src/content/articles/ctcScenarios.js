// W-4 Step 3 (2026): $2,200 per qualifying child under 17, $500 per other dependent,
// for total income of $200,000 or less ($400,000 MFJ). Withholding: Pub. 15-T (2026)
// Worksheet 1A via withholding2026.js (Step 3 / pay periods, floored at $0). Biweekly.
import { withholdingPerPeriod } from '../../utils/withholding2026.js'

export const CHILD = 2200
export const OTHER = 500
const P = 26

export function row(status, salary, kids, others = 0) {
  const per = salary / P
  const step3 = kids * CHILD + others * OTHER
  const base = withholdingPerPeriod({ wagesPerPeriod: per, periods: P, status })
  const withS3 = withholdingPerPeriod({ wagesPerPeriod: per, periods: P, status, step3 })
  return { status, salary, kids, others, step3, base, withS3, perCheck: base - withS3, year: (base - withS3) * P, unused: Math.max(0, step3 - base * P) }
}

export const HEAD = [[40000, 1], [40000, 2], [60000, 1], [60000, 2], [60000, 3], [90000, 2]].map(([s, k]) => row('head', s, k))
export const MARRIED = [[80000, 2], [120000, 2], [120000, 3], [180000, 3]].map(([s, k]) => row('married', s, k))
export const MIXED = row('married', 100000, 1, 1)
