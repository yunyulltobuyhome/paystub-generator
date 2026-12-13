import { FICA } from '../data/stateTaxRates.js'

// 2026 federal employer payroll taxes (IRS Pub. 15, 2026): employer share of
// Social Security and Medicare, plus FUTA after the full 5.4% state credit.
export const FUTA_BASE = 7000
export const FUTA_NET = 0.006
export const FUTA_GROSS = 0.06

export function employerTaxes(salary, futaRate = FUTA_NET) {
  const ss = Math.min(salary, FICA.socialSecurityWageBase) * FICA.socialSecurityRate
  const medicare = salary * FICA.medicareRate
  const futa = Math.min(salary, FUTA_BASE) * futaRate
  const total = ss + medicare + futa
  return { salary, ss, medicare, futa, total, pct: total / salary }
}

// What the employee pays on the same wages (shown on the pay stub).
export function employeeFica(salary) {
  const ss = Math.min(salary, FICA.socialSecurityWageBase) * FICA.socialSecurityRate
  const extra = Math.max(0, salary - FICA.additionalMedicareThreshold) * FICA.additionalMedicareRate
  return ss + salary * FICA.medicareRate + extra
}

export const SALARIES = [30000, 50000, 75000, 100000, 200000, 250000]
export const TABLE = SALARIES.map((s) => ({ ...employerTaxes(s), employee: employeeFica(s) }))

// A small team: per-employee federal cost and the yearly total.
export const TEAM = [32000, 41000, 48000, 65000].map((s) => employerTaxes(s))
export const TEAM_TOTAL = TEAM.reduce((a, r) => a + r.total, 0)
export const TEAM_PAY = TEAM.reduce((a, r) => a + r.salary, 0)
