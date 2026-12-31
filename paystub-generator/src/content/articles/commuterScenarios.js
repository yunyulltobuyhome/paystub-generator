// Qualified transportation benefits (Pub. 15-B 2026; Rev. Proc. 2025-32 §3.16):
// $340 a month for transit passes and commuter highway vehicles combined, and
// $340 a month for qualified parking, excluded from income tax, Social Security,
// Medicare and FUTA. 2027 limits are $350 each (Pub. 926, 2027).
// Federal income tax from the site engine (2026 brackets, standard deduction).
import { calcFederalTax } from '../../utils/taxCalculator.js'
import { FICA } from '../../data/stateTaxRates.js'

export const LIMIT_2026 = 340
export const LIMIT_2027 = 350
export const DE_MINIMIS_TRANSIT = 21
const FICA_RATE = FICA.socialSecurityRate + FICA.medicareRate

export function savings(wages, status, monthly) {
  const year = monthly * 12
  const income = calcFederalTax(wages, status) - calcFederalTax(wages - year, status)
  const fica = year * FICA_RATE
  return { wages, status, monthly, year, income, fica, total: income + fica, perMonth: (income + fica) / 12 }
}

// Employee sets aside the cost of a pass or parking, within the monthly limit.
export const ROWS = [
  ['single', 45000, 120, 'Monthly bus pass'],
  ['single', 70000, 250, 'Monthly rail pass'],
  ['single', 70000, 340, 'Downtown parking at the limit'],
  ['married', 90000, 340 * 2, 'Park-and-ride lot plus rail pass, both at the limit'],
].map(([s, w, m, label]) => ({ label, ...savings(w, s, m) }))

// Parking that costs more than the limit: the excess is taxable wages.
export const overLimit = (cost, limit = LIMIT_2026) => ({ cost, excluded: Math.min(cost, limit), taxable: Math.max(0, cost - limit) })
export const OVER_ROWS = [300, 340, 420].map((c) => overLimit(c))
