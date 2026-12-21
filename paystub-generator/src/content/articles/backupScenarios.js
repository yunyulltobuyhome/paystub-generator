// Backup withholding: flat 24% (IRS Topic 307; Pub. 15 (2026)). Compared with the
// 2026 federal tax a single freelancer with no other income and no expenses would
// owe on the same 1099-NEC income (income tax plus self-employment tax).
import { contractor } from '../../utils/w2vs1099.js'

export const RATE = 0.24

export function row(paid) {
  const withheld = paid * RATE
  const c = contractor(paid, 'single')
  const owed = c.incomeTax + c.payrollTax
  return { paid, withheld, received: paid - withheld, incomeTax: c.incomeTax, seTax: c.payrollTax, owed, diff: withheld - owed }
}

export const ROWS = [10000, 30000, 60000, 100000].map(row)
