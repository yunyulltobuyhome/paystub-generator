// Overtime deduction arithmetic, shared by the article and its checks.
// Rules: IRS Schedule 1-A (Form 1040) 2026, Part III, lines 16-27.
import { calcFederalTax } from '../../utils/taxCalculator.js'

export const OT_CAP = { single: 12500, married: 25000 }
export const OT_PHASEOUT_START = { single: 150000, married: 300000 }

// Lines 21-27: cap, then $100 off for each full $1,000 of MAGI over the threshold.
export function overtimeDeduction(premium, magi, status = 'single') {
  const capped = Math.min(premium, OT_CAP[status])
  const over = Math.max(0, magi - OT_PHASEOUT_START[status])
  return Math.max(0, capped - Math.floor(over / 1000) * 100)
}

// A worker paid straight hourly with time-and-a-half for hours over 40.
// Only the extra half is "qualified overtime compensation" (IRS IR-2025-114).
export function overtimeScenario({ rate, otHoursPerWeek, weeks = 50, status = 'single' }) {
  const base = rate * 40 * 52
  const otHours = otHoursPerWeek * weeks
  const otPay = otHours * rate * 1.5
  const premium = otPay / 3
  const wages = base + otPay
  const deduction = overtimeDeduction(premium, wages, status)
  const taxBefore = calcFederalTax(wages, status)
  const taxAfter = calcFederalTax(wages - deduction, status)
  return { rate, otHoursPerWeek, weeks, status, base, otHours, otPay, premium, wages, deduction, saving: taxBefore - taxAfter }
}
