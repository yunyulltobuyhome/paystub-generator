// Section 127 educational assistance (Pub. 15-B 2026): up to $5,250 a year per
// employee excluded from wages (income tax, Social Security, Medicare, FUTA),
// including employer payments of an employee's qualified student loans; the
// exclusion is indexed for inflation for years after 2026 (Rev. Proc. 2025-32 §2.09).
// Federal income tax from the site engine (2026 brackets, standard deduction).
import { calcFederalTax } from '../../utils/taxCalculator.js'
import { FICA } from '../../data/stateTaxRates.js'

export const CAP = 5250
const FICA_RATE = FICA.socialSecurityRate + FICA.medicareRate

export function benefit(wages, status, paid) {
  const excluded = Math.min(paid, CAP)
  const taxable = paid - excluded
  // Tax if the whole amount were wages, vs. tax on only the part over the cap.
  const taxAll = calcFederalTax(wages + paid, status) - calcFederalTax(wages, status) + paid * FICA_RATE
  const taxOver = calcFederalTax(wages + taxable, status) - calcFederalTax(wages, status) + taxable * FICA_RATE
  return { wages, status, paid, excluded, taxable, taxAll, taxOver, saved: taxAll - taxOver }
}

export const ROWS = [
  ['single', 48000, 4800, 'Student loan payments, $400 a month'],
  ['single', 62000, 5250, 'Tuition for two night courses'],
  ['single', 62000, 8000, 'Tuition for a full year of a part-time degree'],
  ['married', 95000, 5250, 'Certificate program'],
].map(([s, w, p, label]) => ({ label, ...benefit(w, s, p) }))

// Pub. 15-B owner limit: owners' share capped at 5% of all assistance, so an
// owner may receive the others' total x 0.05263158, rounded down to cents, max $5,250.
export const ownerMax = (othersTotal) => Math.min(CAP, Math.floor(othersTotal * 0.05263158 * 100) / 100)
export const OWNER_ROWS = [3, 8, 19].map((n) => ({ n, others: n * CAP, owner: ownerMax(n * CAP) }))
