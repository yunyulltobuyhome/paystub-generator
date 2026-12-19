// Paycheck changes from 2026 to 2027: federal withholding (Pub. 15-T 2026 vs 2027)
// and the Social Security wage base ($184,500 -> $192,300, Pub. 15 2026 and 2027).
import { withholdingPerPeriod } from '../../utils/withholding2026.js'
import { withholdingPerPeriod2027 } from '../../utils/withholding2027.js'

export const SS_2026 = 184500
export const SS_2027 = 192300
const P = 26

export function compare(salary, status = 'single') {
  const per = salary / P
  const w26 = withholdingPerPeriod({ wagesPerPeriod: per, periods: P, status })
  const w27 = withholdingPerPeriod2027({ wagesPerPeriod: per, periods: P, status })
  const ss26 = Math.min(salary, SS_2026) * 0.062
  const ss27 = Math.min(salary, SS_2027) * 0.062
  return { salary, status, w26, w27, perCheck: w26 - w27, year: (w26 - w27) * P, ssExtra: ss27 - ss26 }
}

export const SINGLE = [35000, 50000, 75000, 100000, 150000, 250000].map((s) => compare(s))
export const OTHER = [compare(90000, 'married'), compare(150000, 'married'), compare(60000, 'head')]
