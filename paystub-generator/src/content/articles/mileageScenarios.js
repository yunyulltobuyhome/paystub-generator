// Mileage reimbursement, 2026. IRS business standard mileage rate: 72.5 cents
// (Jan. 1 to June 30, IR-2025-128) and 76 cents (July 1 to Dec. 31, IR-2026-29).
// Pub. 15 (2026): accountable plan amounts are not wages; amounts over the
// substantiated federal rate, and nonaccountable allowances, are supplemental
// wages (flat 22% federal option) subject to Social Security and Medicare.
import { FICA } from '../../data/stateTaxRates.js'

export const RATE_H1 = 0.725
export const RATE_H2 = 0.76
export const FLAT = 0.22
const FICA_RATE = FICA.socialSecurityRate + FICA.medicareRate
const tax = (wages) => wages * (FLAT + FICA_RATE)

// Same monthly miles, three ways of paying for them (July to December rates).
export function month(miles, allowance, overRate) {
  const taxFree = miles * RATE_H2
  // Nonaccountable flat allowance: all of it is wages.
  const allowTax = tax(allowance)
  // Reimbursed per mile above the IRS rate: only the excess is wages.
  const overPaid = miles * overRate
  const excess = Math.max(0, overPaid - taxFree)
  return {
    miles, taxFree,
    allowance, allowTax, allowNet: allowance - allowTax,
    overRate, overPaid, excess, overTax: tax(excess), overNet: overPaid - tax(excess),
  }
}

export const ALLOWANCE = 500
export const OVER_RATE = 0.85
export const MONTHS = [300, 600, 1000].map((m) => month(m, ALLOWANCE, OVER_RATE))
export const HALF_YEAR = [1000, 5000, 10000].map((m) => ({ miles: m, h1: m * RATE_H1, h2: m * RATE_H2, diff: m * (RATE_H2 - RATE_H1) }))
