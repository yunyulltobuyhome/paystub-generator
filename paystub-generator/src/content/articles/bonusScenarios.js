// Bonus withholding versus the tax a bonus actually adds, for 2026.
// Withholding methods: IRS Pub. 15 (2026), section 7 (flat 22%, or aggregate method 1b).
// Per-check withholding: Pub. 15-T (2026) via withholding2026.js. Actual tax: site engine.
import { withholdingPerPeriod } from '../../utils/withholding2026.js'
import { calcFederalTax, calcFICA } from '../../utils/taxCalculator.js'

export const FLAT_RATE = 0.22
export const MILLION_RATE = 0.37

// Single filer, paid biweekly, bonus paid alongside a regular check (method 1b).
export function bonusCase(salary, bonus, periods = 26) {
  const regular = salary / periods
  const w = (wages) => withholdingPerPeriod({ wagesPerPeriod: wages, periods })
  const aggregate = w(regular + bonus) - w(regular)
  const flat = bonus * FLAT_RATE
  const actual = calcFederalTax(salary + bonus, 'single') - calcFederalTax(salary, 'single')
  const ficaBefore = calcFICA(salary)
  const ficaAfter = calcFICA(salary + bonus)
  const fica = ficaAfter.ss + ficaAfter.medicare - ficaBefore.ss - ficaBefore.medicare
  return { salary, bonus, flat, aggregate, actual, fica, takeHomeFlat: bonus - flat - fica }
}
