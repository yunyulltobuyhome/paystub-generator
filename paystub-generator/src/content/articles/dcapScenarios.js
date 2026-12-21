// Dependent care FSA (DCAP), 2026: excludable up to $7,500 ($3,750 MFS), raised
// from $5,000. Exempt from income tax withholding, Social Security, Medicare and
// FUTA up to the limit (IRS Pub. 15-B, 2026). Withholding: Pub. 15-T (2026). Biweekly.
import { withholdingPerPeriod } from '../../utils/withholding2026.js'
import { FICA } from '../../data/stateTaxRates.js'

export const LIMIT = 7500
export const OLD_LIMIT = 5000
export const MFS_LIMIT = 3750
const P = 26
const FICA_RATE = FICA.socialSecurityRate + FICA.medicareRate

export function row(status, salary, yearly) {
  const g = salary / P
  const d = yearly / P
  const net = (dd) => g - dd - withholdingPerPeriod({ wagesPerPeriod: g - dd, periods: P, status }) - (g - dd) * FICA_RATE
  const none = net(0)
  const withFsa = net(d)
  const cost = none - withFsa
  return { status, salary, yearly, perCheck: d, cost, taxSavedYear: (d - cost) * P }
}

export const ROWS = [
  ['head', 45000], ['head', 70000], ['married', 90000], ['married', 140000],
].flatMap(([s, sal]) => [row(s, sal, OLD_LIMIT), row(s, sal, LIMIT)])
