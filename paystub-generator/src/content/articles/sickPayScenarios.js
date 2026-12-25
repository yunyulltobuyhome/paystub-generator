// Short-term disability (sick pay) taxation by who paid the premiums. Pub. 15-A
// (2027) section 6: the part of each payment attributable to after-tax employee
// contributions is not taxable; pre-tax cafeteria plan contributions count as
// employer contributions; under a group policy the taxable share is the
// employer's share of the cost for the prior 3 policy years. Taxable sick pay is
// subject to Social Security and Medicare. Income tax from the site engine (2026,
// single, standard deduction).
import { calcFederalTax } from '../../utils/taxCalculator.js'
import { FICA } from '../../data/stateTaxRates.js'

export const MONTHLY = 2000
export const MONTHS = 3
export const OTHER_WAGES = 50000
const FICA_RATE = FICA.socialSecurityRate + FICA.medicareRate

export function split(employerShare, label) {
  const total = MONTHLY * MONTHS
  const taxable = total * employerShare
  const fica = taxable * FICA_RATE
  const incomeTax = calcFederalTax(OTHER_WAGES + taxable, 'single') - calcFederalTax(OTHER_WAGES, 'single')
  return { label, employerShare, total, taxable, perMonthTaxable: MONTHLY * employerShare, fica, incomeTax, keep: total - fica - incomeTax }
}

export const SPLITS = [
  split(1, 'Employer pays the whole premium'),
  split(1, 'Employee pays through pre-tax cafeteria plan deductions'),
  split(0.7, 'Employer 70%, employee 30% after tax'),
  split(0, 'Employee pays the whole premium after tax'),
]
