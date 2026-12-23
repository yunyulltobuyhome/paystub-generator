// Imputed income from employer group-term life insurance over $50,000, 2026.
// Monthly cost per $1,000 from Pub. 15-B (2026) Table 2-2; coverage over $50,000
// rounded to the nearest $100; age on the last day of the tax year; full year of
// coverage. Taxed for Social Security and Medicare; federal income tax from the
// site engine (single, standard deduction). Biweekly pay.
import { calcFederalTax } from '../../utils/taxCalculator.js'
import { FICA } from '../../data/stateTaxRates.js'

export const EXCLUDED = 50000
export const TABLE = [
  ['Under 25', 0.05], ['25 through 29', 0.06], ['30 through 34', 0.08], ['35 through 39', 0.09],
  ['40 through 44', 0.10], ['45 through 49', 0.15], ['50 through 54', 0.23], ['55 through 59', 0.43],
  ['60 through 64', 0.66], ['65 through 69', 1.27], ['70 and older', 2.06],
]
const rate = (band) => TABLE.find((t) => t[0] === band)[1]
const FICA_RATE = FICA.socialSecurityRate + FICA.medicareRate

export function imputed(coverage, band, months = 12, paid = 0) {
  const over = Math.round(Math.max(0, coverage - EXCLUDED) / 100) * 100
  return Math.max(0, (over / 1000) * rate(band) * months - paid)
}

export const TOM = imputed(200000, '45 through 49', 12, 100)

export const COVERAGES = [100000, 150000, 250000]
export const GRID = TABLE.filter(([b]) => ['30 through 34', '40 through 44', '50 through 54', '55 through 59', '60 through 64'].includes(b))
  .map(([band, r]) => ({ band, r, amounts: COVERAGES.map((c) => imputed(c, band)) }))

export const SALARY = 75000
export const COVER = 2 * SALARY
export const PAY = ['35 through 39', '50 through 54', '60 through 64'].map((band) => {
  const year = imputed(COVER, band)
  const fica = year * FICA_RATE
  const incomeTax = calcFederalTax(SALARY + year, 'single') - calcFederalTax(SALARY, 'single')
  return { band, year, perCheck: year / 26, fica, incomeTax, total: fica + incomeTax }
})
