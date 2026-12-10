// Tips deduction arithmetic. Rules: IRS Schedule 1-A (Form 1040) 2026, Part II, lines 4-15.
import { calcFederalTax, calcFICA } from '../../utils/taxCalculator.js'

// Line 9: $25,000 per return. Unlike overtime, the cap does not double on a joint return.
export const TIPS_CAP = 25000
export const TIPS_PHASEOUT_START = { single: 150000, married: 300000 }

// Lines 9-15: cap, then $100 off for each full $1,000 of MAGI over the threshold.
export function tipsDeduction(tips, magi, status = 'single') {
  const capped = Math.min(tips, TIPS_CAP)
  const over = Math.max(0, magi - TIPS_PHASEOUT_START[status])
  return Math.max(0, capped - Math.floor(over / 1000) * 100)
}

// An employee whose qualified tips are reported on the W-2, with no other income.
export function tipsScenario({ wages, tips, otherWages = 0, status = 'single' }) {
  const magi = wages + tips + otherWages
  const deduction = tipsDeduction(tips, magi, status)
  const saving = calcFederalTax(magi, status) - calcFederalTax(magi - deduction, status)
  const f = calcFICA(tips)
  return { wages, tips, otherWages, status, magi, deduction, saving, ficaOnTips: f.ss + f.medicare }
}
