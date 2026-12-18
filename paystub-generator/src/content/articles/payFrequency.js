// Biweekly (26) vs semimonthly (24) paychecks, 2026. Withholding: Pub. 15-T (2026)
// via withholding2026.js (Table 3 pay periods). FICA: site engine. Single filer.
import { withholdingPerPeriod } from '../../utils/withholding2026.js'
import { calcFICA } from '../../utils/taxCalculator.js'
import { biweeklyCycles } from './payCalendar.js'

export function check(salary, periods) {
  const gross = salary / periods
  const fit = withholdingPerPeriod({ wagesPerPeriod: gross, periods })
  const f = calcFICA(salary)
  const fica = (f.ss + f.medicare) / periods
  return { periods, gross, fit, fica, net: gross - fit - fica }
}

export const SALARIES = [40000, 60000, 85000, 120000]
export const COMPARE = SALARIES.map((s) => ({ salary: s, bw: check(s, 26), sm: check(s, 24) }))

// Hours represented by one check for a full-time hourly worker (2,080 hours a year).
export const HOURS = { biweekly: 80, semimonthly: 2080 / 24 }

export const FRIDAYS_2027 = biweeklyCycles(2027).filter((c) => c.weekday === 'Friday')
