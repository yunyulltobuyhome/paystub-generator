// 2027 Form W-4 (created 12/17/26): Step 3(a) is $2,300 per qualifying child
// (was $2,200 on the 2026 form); new Step 3 Credits Worksheet, line 3 is an EIC
// estimate. Withholding from the 2027 Pub. 15-T percentage method. Biweekly.
import { withholdingPerPeriod2027 } from '../../utils/withholding2027.js'

const P = 26
export const CHILD_2026 = 2200
export const CHILD_2027 = 2300

const wh = (salary, status, step3 = 0) => withholdingPerPeriod2027({ wagesPerPeriod: salary / P, periods: P, status, step3 })

// Step 3(a) with one to three children, old vs new per-child amount, on a 2027 table.
export const CHILD_ROWS = [
  ['head', 55000, 1], ['married', 90000, 2], ['married', 130000, 3],
].map(([status, salary, kids]) => {
  const old = wh(salary, status, kids * CHILD_2026)
  const now = wh(salary, status, kids * CHILD_2027)
  return { status, salary, kids, step3Old: kids * CHILD_2026, step3New: kids * CHILD_2027, old, now, perCheck: old - now, year: (old - now) * P }
})

// Credits Worksheet line 3 (EIC), as printed on the 2027 form.
const EIC = {
  0: { cap: 8960, rate: 0.0765, phase: 0.0765 },
  1: { cap: 13450, rate: 0.34, phase: 0.1598 },
  2: { cap: 18880, rate: 0.40, phase: 0.2106 },
  3: { cap: 18880, rate: 0.45, phase: 0.2106 },
}
export function eicWorksheet(earned, total, kids, mfj = false) {
  const k = EIC[Math.min(kids, 3)]
  const c = Math.min(earned, k.cap)
  const e = c * k.rate
  const f = kids === 0 ? (mfj ? 18730 : 11210) : (mfj ? 32170 : 24660)
  const h = Math.max(earned, total)
  if (h <= f) return { c, e, f, h, l: 0, credit: e }
  const l = (h - f) * k.phase
  return { c, e, f, h, l, credit: Math.max(0, e - l) }
}

// Credits Worksheet EIC line added on top of Step 3(a), one earner, wages only.
export const EIC_ROWS = [
  ['single', 0, 20000], ['head', 1, 45000], ['head', 1, 50000], ['married', 2, 50000],
].map(([status, kids, salary]) => {
  const w = eicWorksheet(salary, salary, kids, status === 'married')
  const step3Basic = kids * CHILD_2027
  const basic = wh(salary, status, step3Basic)
  const full = wh(salary, status, step3Basic + w.credit)
  return { status, kids, salary, eic: w.credit, step3Basic, basic, full, perCheck: basic - full }
})
