// Sample 2026 Form W-2 for one employee, to show how box 12 items move boxes 1, 3
// and 5 (General Instructions for Forms W-2 and W-3 (2026)): 401(k) elective
// deferrals (code D) are left out of box 1 but included in boxes 3 and 5; HSA
// contributions through a cafeteria plan (code W) are excluded from all three
// (Pub. 15-B (2026)); group-term life over $50,000 (code C) is added to all three;
// qualified overtime (code TT) and employer health coverage (code DD) are
// reported for information only.
import { imputed } from './gtlScenarios.js'

export const BASE = 66000
export const OT_PAY = 6000                 // overtime paid at time-and-a-half
export const TT = OT_PAY / 3               // the "half" portion
export const K401 = 0.06 * (BASE + OT_PAY) // pre-tax 401(k), 6% of pay
export const HSA = 2000                    // through a cafeteria plan
export const GTL = imputed(150000, '50 through 54')
export const DD = 9000                     // sample employer health coverage cost

export const GROSS = BASE + OT_PAY
export const BOX1 = GROSS - K401 - HSA + GTL
export const BOX3 = GROSS - HSA + GTL
export const BOX5 = BOX3

export const STEPS = [
  ['Salary and overtime paid', GROSS, GROSS, GROSS],
  ['401(k) pre-tax deferral (code D)', -K401, 0, 0],
  ['HSA through cafeteria plan (code W)', -HSA, -HSA, -HSA],
  ['Group-term life over $50,000 (code C)', GTL, GTL, GTL],
  ['Qualified overtime (code TT)', 0, 0, 0],
  ['Employer health coverage (code DD)', 0, 0, 0],
]
