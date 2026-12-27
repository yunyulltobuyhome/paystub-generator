// Exempt-from-withholding renewal. Pub. 15 (2026): an exempt W-4 lasts only for
// the calendar year; without a new W-4 by February 15, the employer withholds as
// Single with no Step 2-4 entries. Withholding: 2027 Pub. 15-T percentage method.
// 2026 income tax from the site engine (standard deduction, wages only).
import { withholdingPerPeriod2027 } from '../../utils/withholding2027.js'
import { calcFederalTax } from '../../utils/taxCalculator.js'
import { FICA } from '../../data/stateTaxRates.js'

const P = 26
const FICA_RATE = FICA.socialSecurityRate + FICA.medicareRate

// Who had no 2026 income tax on wages alone (single filer).
export const LIABILITY = [8000, 14000, 16000, 18000, 24000].map((w) => ({ wages: w, tax: calcFederalTax(w, 'single') }))

// Per biweekly check after February 15 with no new W-4 vs. a W-4 matching status.
export const DEFAULTED = [
  ['single', 15000], ['single', 24000], ['married', 30000], ['head', 28000],
].map(([status, wages]) => {
  const g = wages / P
  const deflt = withholdingPerPeriod2027({ wagesPerPeriod: g, periods: P, status: 'single' })
  const matching = withholdingPerPeriod2027({ wagesPerPeriod: g, periods: P, status })
  return { status, wages, perCheck: g, fica: g * FICA_RATE, deflt, matching, remaining: deflt * (P - 3) }
})
