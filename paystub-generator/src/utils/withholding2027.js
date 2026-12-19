// Federal income tax withholding for 2027, per IRS Pub. 15-T (2027), Worksheet 1A
// and the STANDARD Annual Percentage Method tables (2020-or-later W-4, Step 2 unchecked).
// Rows: [at least, base tax, rate]. Brackets end where the next row starts.
const STANDARD = {
  married: [[0, 0, 0], [20300, 0, 0.10], [45900, 2560, 0.12], [124350, 11974, 0.22], [238550, 37098, 0.24], [436950, 84714, 0.32], [549400, 120698, 0.35], [813950, 213290.5, 0.37]],
  single: [[0, 0, 0], [8000, 0, 0.10], [20800, 1280, 0.12], [60025, 5987, 0.22], [117125, 18549, 0.24], [216325, 42357, 0.32], [272550, 60349, 0.35], [669375, 199237.75, 0.37]],
  head: [[0, 0, 0], [16325, 0, 0.10], [34575, 1825, 0.12], [85975, 7993, 0.22], [125425, 16672, 0.24], [224625, 40480, 0.32], [280875, 58480, 0.35], [677675, 197360, 0.37]],
}

export const PUB15T_2027_SOURCE = 'https://www.irs.gov/pub/irs-pdf/p15t.pdf'

export function withholdingPerPeriod2027({ wagesPerPeriod, periods = 26, status = 'single', step3 = 0, step4a = 0, step4b = 0, step4c = 0 }) {
  const annual = wagesPerPeriod * periods + step4a
  const allowance = status === 'married' ? 12900 : 8600
  const adjusted = Math.max(0, annual - (step4b + allowance))
  let row = STANDARD[status][0]
  for (const r of STANDARD[status]) if (adjusted >= r[0]) row = r
  const tentative = (row[1] + (adjusted - row[0]) * row[2]) / periods
  return Math.max(0, tentative - step3 / periods) + step4c
}
