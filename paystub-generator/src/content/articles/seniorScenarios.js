// Enhanced deduction for seniors and paycheck withholding, 2026.
// Deduction: Schedule 1-A (Form 1040) Part V ($6,000, reduced by 6% of MAGI over
// $75,000 / $150,000 MFJ). Additional standard deduction for age 65+: Rev. Proc.
// 2025-32 ($2,050 single, $1,650 each married). W-4 Step 4(b) worksheet line 3.
// Withholding: Pub. 15-T (2026) via withholding2026.js. Wages only.
import { withholdingPerPeriod } from '../../utils/withholding2026.js'
import { calcFederalTax } from '../../utils/taxCalculator.js'

export const SENIOR = 6000
export const PHASE_RATE = 0.06
export const EXTRA_STD = { single: 2050, married: 1650 }
const THRESHOLD = { single: 75000, married: 150000 }
const PERIODS = 26

export function seniorDeduction(magi, status = 'single') {
  return Math.max(0, SENIOR - Math.max(0, magi - THRESHOLD[status]) * PHASE_RATE)
}

// Single filer age 65+, wages only, paid biweekly.
export function single(wages) {
  const ded = seniorDeduction(wages)
  const taxWithout = calcFederalTax(wages - EXTRA_STD.single, 'single')
  const tax = calcFederalTax(wages - EXTRA_STD.single - ded, 'single')
  const per = wages / PERIODS
  const wDefault = withholdingPerPeriod({ wagesPerPeriod: per, periods: PERIODS }) * PERIODS
  const step4b = wages < THRESHOLD.single ? SENIOR : 0
  const wSenior = withholdingPerPeriod({ wagesPerPeriod: per, periods: PERIODS, step4b }) * PERIODS
  return { wages, ded, saved: taxWithout - tax, tax, wDefault, wSenior, step4b, perCheck: (wDefault - wSenior) / PERIODS }
}

// Married couple, both 65+, one spouse working, wages only.
export function couple(wages) {
  const ded = seniorDeduction(wages, 'married') * 2
  const extra = EXTRA_STD.married * 2
  return { wages, ded, saved: calcFederalTax(wages - extra, 'married') - calcFederalTax(wages - extra - ded, 'married') }
}

export const SINGLE = [30000, 50000, 70000, 90000, 120000, 175000].map(single)
export const COUPLE = [60000, 120000, 160000, 200000, 250000].map(couple)
