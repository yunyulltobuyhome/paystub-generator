// Unused PTO paid out in a lump sum, 2026. A lump sum for unused vacation is a
// supplemental wage (IRS Pub. 15, 2026, sections 5 and 7). Withholding:
// Pub. 15-T (2026) via withholding2026.js; tax added: site engine. Single filer.
import { withholdingPerPeriod } from '../../utils/withholding2026.js'
import { calcFederalTax, calcFICA } from '../../utils/taxCalculator.js'

export const RATE = 28
export const PERIODS = 26
export const FLAT_RATE = 0.22
const regular = RATE * 80
const w = (wages) => withholdingPerPeriod({ wagesPerPeriod: wages, periods: PERIODS })

// yearWages: regular wages earned in 2026 before the payout.
export function payout(hours, yearWages = RATE * 2080) {
  const amount = RATE * hours
  const flat = amount * FLAT_RATE
  const combined = w(regular + amount) - w(regular)
  const before = calcFICA(yearWages)
  const after = calcFICA(yearWages + amount)
  const fica = after.ss + after.medicare - before.ss - before.medicare
  const added = calcFederalTax(yearWages + amount, 'single') - calcFederalTax(yearWages, 'single')
  return { hours, amount, flat, combined, fica, added, netFlat: amount - flat - fica }
}

export const HOURS = [40, 80, 120, 160].map((h) => payout(h))
// The same $2,240 payout against different amounts of other 2026 wages.
export const LEVELS = [30000, 58240, 90000, 150000].map((y) => ({ yearWages: y, ...payout(80, y) }))
