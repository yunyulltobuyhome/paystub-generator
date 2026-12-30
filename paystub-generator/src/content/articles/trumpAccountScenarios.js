// Section 128 employer contributions to Trump accounts (Notice 2025-68; General
// Instructions for Forms W-2 and W-3 (2026)): up to $2,500 a year per employee
// (not per child) is excluded from the employee's gross income; the account's
// aggregate limit for employer and other-source contributions is $5,000.
// Federal income tax from the site engine (2026 brackets, standard deduction).
import { calcFederalTax } from '../../utils/taxCalculator.js'

export const EMPLOYER_CAP = 2500
export const ACCOUNT_CAP = 5000
export const PILOT = 1000

// Federal income tax the employee would owe if the same $2,500 came as taxable pay.
const extraTax = (wages, status) => calcFederalTax(wages + EMPLOYER_CAP, status) - calcFederalTax(wages, status)

export const TAX_ROWS = [
  ['single', 40000], ['single', 75000], ['head', 55000], ['married', 110000], ['married', 220000],
].map(([status, wages]) => {
  const tax = extraTax(wages, status)
  return { status, wages, tax, rate: tax / EMPLOYER_CAP }
})

// How the $5,000 account limit is shared. Employer amount is capped at $2,500 per
// employee across all of that employee's children.
export function split(kids, employerPerKid, familyPerKid) {
  const employerTotal = Math.min(EMPLOYER_CAP, kids * employerPerKid)
  const perKidEmployer = employerTotal / kids
  const roomPerKid = ACCOUNT_CAP - perKidEmployer
  const family = Math.min(familyPerKid, roomPerKid)
  return { kids, employerTotal, perKidEmployer, roomPerKid, family }
}
export const SPLIT_ROWS = [
  split(1, 2500, 5000),
  split(2, 2500, 5000),
  split(3, 1000, 5000),
]
