// Taxable cash-equivalent gifts (gift cards) from an employer, 2026. Pub. 15-B (2026):
// cash equivalents are never de minimis; taxable fringe benefits may be withheld at
// the flat 22% supplemental rate; subject to Social Security and Medicare.
// Actual federal income tax from the site engine (single, standard deduction).
import { calcFederalTax } from '../../utils/taxCalculator.js'
import { FICA } from '../../data/stateTaxRates.js'
import { bonus } from './grossUpScenarios.js'

export const FLAT = 0.22
const FICA_RATE = FICA.socialSecurityRate + FICA.medicareRate

export function card(value) {
  const withheld = value * (FLAT + FICA_RATE)
  const owed = (salary) => calcFederalTax(salary + value, 'single') - calcFederalTax(salary, 'single') + value * FICA_RATE
  return { value, withheld, owed50: owed(50000), owedHigh: owed(150000), grossUp: bonus(value).gross }
}

export const LOW = 50000
export const HIGH = 150000
export const CARDS = [25, 50, 100, 250].map(card)
