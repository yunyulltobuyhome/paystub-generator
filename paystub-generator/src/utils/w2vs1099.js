import { calcFederalTax, calcFICA } from './taxCalculator.js'
import { FICA, STANDARD_DEDUCTIONS } from '../data/stateTaxRates.js'

// 2026 figures (Schedule SE 2026, Rev. Proc. 2025-32). Federal only, single
// filer, standard deduction, income well below the QBI threshold ($201,750).
export const SE_FACTOR = 0.9235
export const SS_BASE = FICA.socialSecurityWageBase

export function w2(gross, status = 'single') {
  const fica = calcFICA(gross)
  const ficaTotal = fica.ss + fica.medicare
  const incomeTax = calcFederalTax(gross, status)
  return { gross, payrollTax: ficaTotal, incomeTax, takeHome: gross - ficaTotal - incomeTax, employerFica: ficaTotal }
}

export function seTax(net) {
  const earnings = net * SE_FACTOR
  if (earnings < 400) return 0
  return Math.min(earnings, SS_BASE) * 0.124 + earnings * 0.029
}

// Net profit from a 1099 business with no expenses (the same dollars as the salary).
export function contractor(net, status = 'single') {
  const se = seTax(net)
  const halfSe = se / 2
  const agi = net - halfSe
  const ded = STANDARD_DEDUCTIONS[status === 'married' ? 'married' : status === 'head' ? 'head' : 'single']
  const taxableBeforeQbi = Math.max(0, agi - ded)
  const qbi = Math.max(0, net - halfSe)
  let qbiDed = Math.min(0.2 * qbi, 0.2 * taxableBeforeQbi)
  if (qbi >= 1000) qbiDed = Math.max(qbiDed, Math.min(400, taxableBeforeQbi))
  const incomeTax = calcFederalTax(agi - qbiDed, status)
  return { gross: net, payrollTax: se, halfSe, qbiDed, incomeTax, takeHome: net - se - incomeTax }
}

// 1099 income needed for the same federal take-home as a W-2 salary.
export function matchingNet(salary, status = 'single') {
  const target = w2(salary, status).takeHome
  let lo = salary, hi = salary * 1.5
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2
    if (contractor(mid, status).takeHome < target) lo = mid
    else hi = mid
  }
  return hi
}

export const SALARIES = [40000, 60000, 90000]
export const COMPARE = SALARIES.map((s) => ({ salary: s, w2: w2(s), c: contractor(s), match: matchingNet(s) }))
