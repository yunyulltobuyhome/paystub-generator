// Commission withholding for a salesperson paid monthly, 2026.
// Methods: IRS Pub. 15 (2026), section 7. Per-check withholding: Pub. 15-T (2026)
// via withholding2026.js. Actual tax: site engine. Single filer, standard W-4.
import { withholdingPerPeriod } from '../../utils/withholding2026.js'
import { calcFederalTax } from '../../utils/taxCalculator.js'

export const FLAT_RATE = 0.22
const w = (wages) => withholdingPerPeriod({ wagesPerPeriod: wages, periods: 12 })

// Uneven year: two strong quarters-end months.
export const BASE = 3000
export const MONTHS = [1500, 1000, 6000, 1500, 1000, 6000, 1500, 1000, 6000, 1500, 1000, 6000]
export const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function year(base, months) {
  const baseW = w(base)
  const rows = months.map((c, i) => ({
    month: MONTH_NAMES[i],
    commission: c,
    combined: w(base + c),
    flat: baseW + c * FLAT_RATE,
  }))
  const total = base * 12 + months.reduce((a, c) => a + c, 0)
  const sum = (k) => rows.reduce((a, r) => a + r[k], 0)
  return { rows, total, combined: sum('combined'), flat: sum('flat'), actual: calcFederalTax(total, 'single') }
}

export const UNEVEN = year(BASE, MONTHS)

// Same $36,000 base, different yearly commission totals paid evenly each month.
export const LEVELS = [12000, 24000, 48000, 84000].map((c) => {
  const y = year(BASE, Array(12).fill(c / 12))
  return { commission: c, ...y }
})
