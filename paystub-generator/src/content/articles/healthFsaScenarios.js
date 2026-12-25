// Health FSA, 2026: salary reduction limit $3,400, max carryover $680 if the plan
// allows it (Rev. Proc. 2025-32 sec. 3.15; Pub. 15-B 2026). Accident and health
// benefits are exempt from income tax withholding, Social Security and Medicare
// (Pub. 15-B Table 2-1). Withholding: Pub. 15-T (2026). Biweekly pay.
import { withholdingPerPeriod } from '../../utils/withholding2026.js'
import { FICA } from '../../data/stateTaxRates.js'

export const LIMIT = 3400
export const CARRYOVER = 680
const P = 26
const FICA_RATE = FICA.socialSecurityRate + FICA.medicareRate

export function row(status, salary, yearly) {
  const g = salary / P
  const d = yearly / P
  const net = (dd) => g - dd - withholdingPerPeriod({ wagesPerPeriod: g - dd, periods: P, status }) - (g - dd) * FICA_RATE
  const cost = net(0) - net(d)
  const saved = (d - cost) * P
  return { status, salary, yearly, perCheck: d, cost, saved, savedPct: saved / yearly }
}

export const ROWS = [
  ['single', 40000], ['single', 75000], ['single', 140000], ['married', 110000],
].map(([s, sal]) => row(s, sal, LIMIT))

export const ELECTIONS = [1000, 2000, LIMIT].map((y) => row('single', 75000, y))
