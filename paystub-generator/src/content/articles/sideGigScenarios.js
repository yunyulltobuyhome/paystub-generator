// Extra 2026 federal tax from a side gig on top of a W-2 job (Form 1040-ES 2026,
// Pub. 505 2026). Self-employment tax: 15.3% on 92.35% of net earnings, with the
// Social Security part limited to the wage base left after W-2 wages. Half of SE
// tax is deductible; QBI deduction 20% (capped at 20% of taxable income, $400
// minimum with $1,000+ of QBI). Standard deduction, no credits, below QBI threshold.
import { calcFederalTax } from '../../utils/taxCalculator.js'
import { STANDARD_DEDUCTIONS, FICA } from '../../data/stateTaxRates.js'

export const SE_FACTOR = 0.9235
const BASE = FICA.socialSecurityWageBase

export function seTax(net, wages) {
  const e = net * SE_FACTOR
  if (e < 400) return 0
  const ssRoom = Math.max(0, BASE - wages)
  return Math.min(e, ssRoom) * 0.124 + e * 0.029
}

export function scenario(status, wages, gig, periods = 26) {
  const ded = STANDARD_DEDUCTIONS[status]
  const se = seTax(gig, wages)
  const agi = wages + gig - se / 2
  const before = Math.max(0, agi - ded)
  const qbiBase = Math.max(0, gig - se / 2)
  let qbi = Math.min(0.2 * qbiBase, 0.2 * before)
  if (qbiBase >= 1000) qbi = Math.max(qbi, Math.min(400, before))
  const incomeWith = calcFederalTax(agi - qbi, status)
  const incomeWithout = calcFederalTax(wages, status)
  const extraIncomeTax = incomeWith - incomeWithout
  const extra = extraIncomeTax + se
  return {
    status, wages, gig, se, extraIncomeTax, extra,
    share: extra / gig,
    quarterly: extra / 4,
    perCheck: extra / periods,
    mustPay: extra >= 1000,
  }
}

export const ROWS = [
  ['single', 45000, 8000],
  ['single', 45000, 20000],
  ['single', 75000, 15000],
  ['single', 75000, 30000],
  ['married', 110000, 20000],
  ['married', 110000, 40000],
].map(([s, w, g]) => scenario(s, w, g))
