// Severance in the year of a layoff, 2026. Severance is wages (Pub. 525) and a
// supplemental wage (Pub. 15, section 7). Withholding: Pub. 15-T (2026) via
// withholding2026.js; actual tax: site engine. Single filer, paid monthly.
import { withholdingPerPeriod } from '../../utils/withholding2026.js'
import { calcFederalTax, calcFICA } from '../../utils/taxCalculator.js'

export const SALARY = 72000
export const FLAT_RATE = 0.22
const monthly = SALARY / 12
const weekly = SALARY / 52
const regularW = withholdingPerPeriod({ wagesPerPeriod: monthly, periods: 12 })

// months worked before the layoff, weeks of severance paid as a lump sum.
export function layoff(months, weeks) {
  const severance = weekly * weeks
  const wages = monthly * months
  const total = wages + severance
  const withheldFlat = regularW * months + severance * FLAT_RATE
  // severance added to the final paycheck and withheld as one payment
  const withheldCombined = regularW * (months - 1) + withholdingPerPeriod({ wagesPerPeriod: monthly + severance, periods: 12 })
  const actual = calcFederalTax(total, 'single')
  const fica = calcFICA(severance)
  return { months, weeks, severance, wages, total, withheldFlat, withheldCombined, actual, ficaOnSeverance: fica.ss + fica.medicare }
}

export const BY_MONTH = [3, 6, 9, 12].map((m) => layoff(m, 16))
export const BY_WEEKS = [8, 16, 26, 52].map((w) => layoff(6, w))
