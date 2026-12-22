// Gross-up math. Flat 22% supplemental withholding (Pub. 15 (2026), section 7) plus
// employee Social Security 6.2% and Medicare 1.45% (Pub. 15 (2026)). Employer-paid
// employee FICA is itself wages (Pub. 15; Pub. 15-A), so divide by (1 - rate).
import { FICA } from '../../data/stateTaxRates.js'

export const FED = 0.22
export const FICA_RATE = FICA.socialSecurityRate + FICA.medicareRate
export const SS_BASE = FICA.socialSecurityWageBase
export const FICA_FACTOR = 1 - FICA_RATE
export const FICA_LIMIT = SS_BASE * FICA_FACTOR

const cents = (n) => Math.round(n * 100) / 100
const up = (n) => Math.ceil(n * 100 - 1e-6) / 100

// Bonus paid separately, flat 22% federal, employee under the wage base, no state tax.
export function bonus(net) {
  const gross = up(net / (1 - FED - FICA_RATE))
  const fed = cents(gross * FED)
  const ss = cents(gross * FICA.socialSecurityRate)
  const med = cents(gross * FICA.medicareRate)
  const naive = cents(net * (1 + FED + FICA_RATE))
  const naiveNet = cents(naive - cents(naive * FED) - cents(naive * FICA.socialSecurityRate) - cents(naive * FICA.medicareRate))
  return { net, gross, fed, ss, med, check: cents(gross - fed - ss - med), naive, naiveNet, shortBy: cents(net - naiveNet) }
}

// Employer pays only the employee's Social Security and Medicare (stated pay under the limit).
export function ficaOnly(stated) {
  const wages = cents(stated / FICA_FACTOR)
  return { stated, wages, ss: cents(wages * FICA.socialSecurityRate), med: cents(wages * FICA.medicareRate) }
}

export const BONUS_ROWS = [500, 1000, 2500, 5000, 10000].map(bonus)
export const FICA_ROWS = [500, 1000, 2000].map(ficaOnly)
