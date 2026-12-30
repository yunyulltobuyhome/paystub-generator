// Form W-2 deadlines and penalties, General Instructions for Forms W-2 and W-3
// (2026): penalties for returns due after Dec. 31, 2026; the failure-to-furnish
// penalty is an additional penalty with the same amounts.
import { calcFederalTax } from '../../utils/taxCalculator.js'

export const TIERS = [
  { when: 'Correct form within 30 days after the due date', per: 60 },
  { when: 'More than 30 days late, by August 1', per: 130 },
  { when: 'After August 1, or never filed', per: 340 },
]
export const INTENTIONAL = 690

// One employer, N forms, late both to the SSA and to employees.
export const PENALTY_ROWS = [5, 25, 100].map((n) => ({
  n,
  tiers: TIERS.map((t) => ({ file: n * t.per, both: n * t.per * 2 })),
}))

// De minimis rule for corrections: penalty-free count = greater of 10 or 0.5% of returns.
export const deMinimis = (returns) => Math.max(10, Math.floor(returns * 0.005))
export const DEMIN_ROWS = [40, 2000, 10000].map((r) => ({ returns: r, free: deMinimis(r) }))

// Safe harbor: no single amount off by more than $100, no withholding amount off by more than $25.
export const safeHarbor = (amountErr, withholdErr) => Math.abs(amountErr) <= 100 && Math.abs(withholdErr) <= 25
export const SAFE_ROWS = [
  { label: 'Box 1 wages $80 too low, Box 2 withholding correct', amt: 80, wh: 0 },
  { label: 'Box 1 wages correct, Box 2 withholding $30 too low', amt: 0, wh: 30 },
  { label: 'Box 1 wages $150 too high', amt: 150, wh: 0 },
].map((r) => ({ ...r, ok: safeHarbor(r.amt, r.wh) }))

// What an $80 Box 1 error does to a single filer's 2026 federal tax (site engine).
export const errTax = (wages, err) => calcFederalTax(wages + err, 'single') - calcFederalTax(wages, 'single')
export const ERR_EXAMPLE = { wages: 52000, err: 80, tax: errTax(52000, 80) }
