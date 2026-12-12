// Where federal withholding is zero, and two-job under-withholding, for 2026.
// Withholding: Pub. 15-T (2026) model in withholding2026.js. Actual tax: site engine.
import { withholdingPerPeriod } from '../../utils/withholding2026.js'
import { calcFederalTax } from '../../utils/taxCalculator.js'

// Highest annual salary (biweekly pay) at which withholding is still $0.
export function zeroWithholdingUpTo(status, step3 = 0) {
  let lo = 0
  let hi = 500000
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2
    if (withholdingPerPeriod({ wagesPerPeriod: mid / 26, status, step3 }) <= 0.004) lo = mid
    else hi = mid
  }
  return Math.floor(lo / 50) * 50
}

export const ZERO_TABLE = [
  ['single', 'Single'], ['head', 'Head of household'], ['married', 'Married filing jointly'],
].map(([status, label]) => ({ label, values: [0, 1, 2, 3].map((k) => zeroWithholdingUpTo(status, k * 2200)) }))

// Two jobs held at once by a single filer, each paid biweekly.
export function twoJobs(a, b) {
  const w = (wages, o = {}) => withholdingPerPeriod({ wagesPerPeriod: wages / 26, ...o }) * 26
  return {
    a, b,
    tax: calcFederalTax(a + b, 'single'),
    neither: w(a) + w(b),
    box: w(a, { step2Checked: true }) + w(b, { step2Checked: true }),
  }
}

// Pre-tax 401(k) and health premiums reduce the wages withholding is figured on.
export function pretaxEffect(salary, pretax) {
  const w = (wages) => withholdingPerPeriod({ wagesPerPeriod: wages / 26 })
  return { salary, pretax, before: w(salary), after: w(salary - pretax) }
}
