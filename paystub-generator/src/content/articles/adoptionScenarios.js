// Employer adoption assistance, 2026 (Pub. 15-B 2026; Rev. Proc. 2025-32 §3.18;
// General Instructions for Forms W-2 and W-3 (2026)). Excluded from income tax
// withholding and box 1, but still subject to Social Security, Medicare and FUTA.
// Exclusion up to $17,670 per adoption, phased out between $265,080 and $305,080
// of modified AGI (the employee works this out on Form 8839).
// Federal income tax from the site engine (2026 brackets, standard deduction).
import { calcFederalTax } from '../../utils/taxCalculator.js'
import { FICA } from '../../data/stateTaxRates.js'

export const CAP = 17670
export const PHASE_START = 265080
export const PHASE_END = 305080
const FICA_RATE = FICA.socialSecurityRate + FICA.medicareRate

export function excludable(paid, magi) {
  const base = Math.min(paid, CAP)
  const frac = magi <= PHASE_START ? 0 : Math.min(1, (magi - PHASE_START) / (PHASE_END - PHASE_START))
  return base * (1 - frac)
}

export function scenario(wages, status, paid) {
  const magi = wages // simplification: modified AGI taken as equal to wages (Form 8839 defines it)
  const excl = excludable(paid, magi)
  const taxableOnReturn = paid - excl
  const fica = paid * FICA_RATE
  const taxIfWages = calcFederalTax(wages + paid, status) - calcFederalTax(wages, status)
  const taxUnderPlan = calcFederalTax(wages + taxableOnReturn, status) - calcFederalTax(wages, status)
  return { wages, status, paid, magi, excl, taxableOnReturn, fica, taxIfWages, taxUnderPlan, saved: taxIfWages - taxUnderPlan }
}

export const ROWS = [
  ['single', 70000, 10000],
  ['married', 120000, 17670],
  ['married', 120000, 22000],
  ['married', 285080, 17670],
].map(([s, w, p]) => scenario(w, s, p))
