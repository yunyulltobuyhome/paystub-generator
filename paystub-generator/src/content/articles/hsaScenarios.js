// HSA payroll contributions, 2026. Limits: IRS Pub. 969 ($4,400 self-only, $8,750
// family, +$1,000 at 55+). Cafeteria-plan (section 125) HSA contributions are not
// wages: no income tax withholding, Social Security, Medicare (Pub. 15, 2026).
// Traditional 401(k): exempt from income tax withholding only. Single, biweekly.
import { withholdingPerPeriod } from '../../utils/withholding2026.js'
import { FICA } from '../../data/stateTaxRates.js'

export const SELF = 4400
export const FAMILY = 8750
export const CATCH_UP = 1000
const P = 26
const FICA_RATE = FICA.socialSecurityRate + FICA.medicareRate

function net(gross, fitWages, ficaWages, deduction) {
  return gross - deduction - withholdingPerPeriod({ wagesPerPeriod: fitWages, periods: P }) - ficaWages * FICA_RATE
}

export function compare(salary, yearly) {
  const g = salary / P
  const d = yearly / P
  const none = net(g, g, g, 0)
  const hsa = net(g, g - d, g - d, d)
  const k401 = net(g, g - d, g, d)
  return { salary, yearly, perCheck: d, none, hsa, k401, hsaCost: none - hsa, k401Cost: none - k401 }
}

export const SELF_ROWS = [45000, 70000, 100000].map((s) => compare(s, SELF))
export const FAMILY_ROWS = [70000, 100000].map((s) => compare(s, FAMILY))
