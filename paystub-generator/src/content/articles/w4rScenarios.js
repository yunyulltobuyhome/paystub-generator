// Form W-4R (2026): 10% default on nonperiodic payments (0-100% allowed), 20%
// default and minimum on eligible rollover distributions. The form's Marginal Rate
// Tables are total-income brackets (standard deduction + 2026 brackets), so the
// tax a payment adds is computed with the site engine. Single filer.
import { calcFederalTax } from '../../utils/taxCalculator.js'

export const IRA_DEFAULT = 0.10
export const PLAN_DEFAULT = 0.20

export function payment(otherIncome, amount, status = 'single') {
  const added = calcFederalTax(otherIncome + amount, status) - calcFederalTax(otherIncome, status)
  const rate = Math.ceil((added / amount) * 100 - 1e-9)
  return { otherIncome, amount, added, rate, at10: amount * IRA_DEFAULT, at20: amount * PLAN_DEFAULT }
}

export const EXAMPLE2 = payment(60000, 20000)
export const ROWS = [0, 25000, 45000, 70000, 110000, 200000].map((o) => payment(o, 20000))
export const SIZES = [5000, 20000, 50000, 100000].map((a) => payment(50000, a))
