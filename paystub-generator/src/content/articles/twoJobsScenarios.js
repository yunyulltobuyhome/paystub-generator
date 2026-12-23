// One single filer with two jobs, both paid biweekly, 2026. Withholding from Pub.
// 15-T (2026) percentage method; actual tax from the site engine (standard
// deduction, no credits). Worksheet amounts are read from the Single table of the
// 2026 Form W-4 Multiple Jobs Worksheet (page 5), at the cells for each pair.
import { withholdingPerPeriod } from '../../utils/withholding2026.js'
import { calcFederalTax } from '../../utils/taxCalculator.js'

const P = 26
// [higher job, lower job, Multiple Jobs Worksheet line 1 value]
export const PAIRS = [
  [50000, 20000, 4080],
  [45000, 45000, 6080],
  [60000, 40000, 7100],
  [90000, 15000, 3830],
]

const yearWh = (wages, opts = {}) => withholdingPerPeriod({ wagesPerPeriod: wages / P, periods: P, status: 'single', ...opts }) * P

export function scenario([hi, lo, table]) {
  const tax = calcFederalTax(hi + lo, 'single')
  const plain = yearWh(hi) + yearWh(lo)
  const box = yearWh(hi, { step2Checked: true }) + yearWh(lo, { step2Checked: true })
  const step4c = table / P
  const sheet = yearWh(hi, { step4c }) + yearWh(lo)
  return { hi, lo, tax, table, step4c, plain, box, sheet, gapPlain: plain - tax, gapBox: box - tax, gapSheet: sheet - tax, ratio: lo / hi }
}

export const ROWS = PAIRS.map(scenario)
