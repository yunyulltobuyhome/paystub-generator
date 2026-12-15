// How a traditional 401(k) deferral changes a biweekly paycheck, 2026.
// Deferrals are generally exempt from federal income tax withholding but
// subject to Social Security and Medicare (IRS Pub. 15, 2026, section 15).
// Withholding: Pub. 15-T (2026) via withholding2026.js. Single filer.
import { withholdingPerPeriod } from '../../utils/withholding2026.js'
import { calcFICA, calcFederalTax } from '../../utils/taxCalculator.js'

export const LIMIT = 24500
export const CATCH_UP = 8000
export const CATCH_UP_60_63 = 11250
export const PERIODS = 26

export function check(salary, deferral) {
  const gross = salary / PERIODS
  const fit = withholdingPerPeriod({ wagesPerPeriod: gross - deferral, periods: PERIODS })
  const f = calcFICA(salary)
  const fica = (f.ss + f.medicare) / PERIODS
  return { gross, deferral, fit, fica, net: gross - deferral - fit - fica }
}

export function compare(salary, pct) {
  const deferral = Math.min(salary * pct, LIMIT) / PERIODS
  const base = check(salary, 0)
  const withK = check(salary, deferral)
  const drop = base.net - withK.net
  const annualTaxSaved = calcFederalTax(salary, 'single') - calcFederalTax(salary - deferral * PERIODS, 'single')
  return { salary, pct, deferral, base, withK, drop, costPerDollar: drop / deferral, annualTaxSaved }
}

export const GRID = [50000, 75000, 100000].flatMap((s) => [0.05, 0.10].map((p) => compare(s, p)))
export const MAX = [75000, 100000, 150000].map((s) => compare(s, 1))
