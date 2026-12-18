// Social Security wage base, 2026 ($184,500, IRS Pub. 15, 2026). Employee rate 6.2%.
// Excess withheld by two or more employers is a credit on the return (IRS Topic 608).
import { FICA } from '../../data/stateTaxRates.js'

export const BASE = FICA.socialSecurityWageBase
export const RATE = FICA.socialSecurityRate
export const MAX_TAX = BASE * RATE

export function capCheck(salary, periods) {
  const per = salary / periods
  const n = Math.ceil(BASE / per)
  if (n > periods) return { salary, periods, per, n: null }
  const partial = (BASE - per * (n - 1)) * RATE
  return { salary, periods, per, n, partial, full: per * RATE }
}

export const SALARIES = [200000, 250000, 300000, 400000]
export const BIWEEKLY = SALARIES.map((s) => capCheck(s, 26))
export const MONTHLY = SALARIES.map((s) => capCheck(s, 12))

export function twoJobs(a, b) {
  const withheld = (Math.min(a, BASE) + Math.min(b, BASE)) * RATE
  return { a, b, withheld, owed: Math.min(a + b, BASE) * RATE, excess: Math.max(0, withheld - Math.min(a + b, BASE) * RATE) }
}
export const TWO_JOBS = [[150000, 60000], [120000, 100000], [184500, 50000]].map(([a, b]) => twoJobs(a, b))
