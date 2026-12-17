// Year-end refund or balance due from paycheck withholding, 2026.
// Withholding: Pub. 15-T (2026) via withholding2026.js. Tax: site engine
// (2026 brackets, standard deduction). Single filer, paid biweekly, W-2 wages only.
import { withholdingPerPeriod } from '../../utils/withholding2026.js'
import { calcFederalTax } from '../../utils/taxCalculator.js'

const P = 26
const w = (annual, opts = {}) => withholdingPerPeriod({ wagesPerPeriod: annual / P, periods: P, ...opts })
const r = (label, wages, withheld, tax) => ({ label, wages, withheld, tax, result: withheld - tax })

export const SALARY = 60000

export const CASES = [
  // 1. Full year, one job, default W-4.
  r('Full year at one job, W-4 with no entries', SALARY, w(SALARY) * P, calcFederalTax(SALARY, 'single')),
  // 2. Started in July: 13 checks at the $60,000 rate.
  r('Started the job in July (13 paychecks)', SALARY / 2, w(SALARY) * 13, calcFederalTax(SALARY / 2, 'single')),
  // 3. $5,000 bonus withheld at the flat 22% rate.
  r('Full year plus a $5,000 bonus withheld at 22%', SALARY + 5000, w(SALARY) * P + 1100, calcFederalTax(SALARY + 5000, 'single')),
  // 4. $4,000 of qualified overtime premium, not entered in Step 4(b).
  r('Full year with $4,000 of overtime premium, not on the W-4', SALARY + 12000, w(SALARY + 12000) * P, calcFederalTax(SALARY + 12000 - 4000, 'single')),
  // 5. Two jobs, $30,000 each, Step 2 left blank on both.
  r('Two jobs at $30,000 each, Step 2 left blank', SALARY, w(30000) * P * 2, calcFederalTax(SALARY, 'single')),
  // 6. Two jobs with the Step 2(c) box checked on both.
  r('Two jobs at $30,000 each, Step 2 box checked on both', SALARY, w(30000, { step2Checked: true }) * P * 2, calcFederalTax(SALARY, 'single')),
]
