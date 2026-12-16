// Supplemental wage withholding at different sizes, 2026 (IRS Pub. 15, section 7):
// flat 22% up to $1 million of supplemental wages in the year, mandatory 37% on the
// excess. Actual added tax: site engine. Single filer, standard deduction.
import { calcFederalTax } from '../../utils/taxCalculator.js'

export const FLAT = 0.22
export const OVER_MILLION = 0.37
export const MILLION = 1000000

export function withheld(supplemental) {
  return Math.min(supplemental, MILLION) * FLAT + Math.max(0, supplemental - MILLION) * OVER_MILLION
}

export function caseOf(salary, supplemental) {
  const w = withheld(supplemental)
  const added = calcFederalTax(salary + supplemental, 'single') - calcFederalTax(salary, 'single')
  return { salary, supplemental, withheld: w, added, rate: w / supplemental, addedRate: added / supplemental }
}

export const CASES = [
  [40000, 3000], [65000, 8000], [120000, 25000], [250000, 100000], [300000, 1200000], [500000, 3000000],
].map(([s, b]) => caseOf(s, b))
