// Additional Medicare Tax, 2026. Rate 0.9%; employer withholds on wages over
// $200,000 it pays in a year regardless of filing status; liability uses the
// filing-status threshold (IRS Q&A on Additional Medicare Tax; Pub. 15, 2026).
import { FICA } from '../../data/stateTaxRates.js'

export const RATE = FICA.additionalMedicareRate
export const WITHHOLD_AT = FICA.additionalMedicareThreshold
export const THRESHOLDS = { mfj: 250000, mfs: 125000, single: 200000 }

const withheld = (wages) => Math.max(0, wages - WITHHOLD_AT) * RATE
const owed = (total, status) => Math.max(0, total - THRESHOLDS[status]) * RATE

// Biweekly checks around the two caps for a $300,000 salary.
export const SALARY = 300000
export function checks(salary = SALARY, periods = 26) {
  const per = salary / periods
  const rows = []
  for (let i = 1; i <= periods; i++) {
    const before = per * (i - 1), after = per * i
    const ss = Math.max(0, Math.min(after, FICA.socialSecurityWageBase) - Math.min(before, FICA.socialSecurityWageBase)) * FICA.socialSecurityRate
    const addl = withheld(after) - withheld(before)
    rows.push({ n: i, ytd: after, ss, medicare: per * FICA.medicareRate, addl })
  }
  return rows
}
export const CHECKS = checks().slice(14, 19)

export const CASES = [
  { label: 'Single, one job paying $300,000', status: 'single', jobs: [300000] },
  { label: 'Single, two jobs: $120,000 and $110,000', status: 'single', jobs: [120000, 110000] },
  { label: 'Married filing jointly: $220,000 and $0', status: 'mfj', jobs: [220000] },
  { label: 'Married filing jointly: $150,000 and $150,000', status: 'mfj', jobs: [150000, 150000] },
  { label: 'Married filing separately: $150,000', status: 'mfs', jobs: [150000] },
].map((c) => {
  const w = c.jobs.reduce((a, j) => a + withheld(j), 0)
  const o = owed(c.jobs.reduce((a, j) => a + j, 0), c.status)
  return { ...c, withheld: w, owed: o, diff: o - w }
})
