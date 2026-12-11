// Federal income tax withholding for 2026, per IRS Pub. 15-T (2026),
// Worksheet 1A and the Annual Percentage Method tables, for a 2020-or-later Form W-4.
// Rows: [at least, base tax, rate]. Brackets end where the next row starts.
const STANDARD = {
  married: [[0, 0, 0], [19300, 0, 0.10], [44100, 2480, 0.12], [120100, 11600, 0.22], [230700, 35932, 0.24], [422850, 82048, 0.32], [531750, 116896, 0.35], [788000, 206583.5, 0.37]],
  single: [[0, 0, 0], [7500, 0, 0.10], [19900, 1240, 0.12], [57900, 5800, 0.22], [113200, 17966, 0.24], [209275, 41024, 0.32], [263725, 58448, 0.35], [648100, 192979.25, 0.37]],
  head: [[0, 0, 0], [15550, 0, 0.10], [33250, 1770, 0.12], [83000, 7740, 0.22], [121250, 16155, 0.24], [217300, 39207, 0.32], [271750, 56631, 0.35], [656150, 191171, 0.37]],
}
const CHECKBOX = {
  married: [[0, 0, 0], [16100, 0, 0.10], [28500, 1240, 0.12], [66500, 5800, 0.22], [121800, 17966, 0.24], [217875, 41024, 0.32], [272325, 58448, 0.35], [400450, 103291.75, 0.37]],
  single: [[0, 0, 0], [8050, 0, 0.10], [14250, 620, 0.12], [33250, 2900, 0.22], [60900, 8983, 0.24], [108938, 20512, 0.32], [136163, 29224, 0.35], [328350, 96489.63, 0.37]],
  head: [[0, 0, 0], [12075, 0, 0.10], [20925, 885, 0.12], [45800, 3870, 0.22], [64925, 8077.5, 0.24], [112950, 19603.5, 0.32], [140175, 28315.5, 0.35], [332375, 95585.5, 0.37]],
}

export const PUB15T_SOURCE = 'https://www.irs.gov/pub/irs-prior/p15t--2026.pdf'

export function withholdingPerPeriod({
  wagesPerPeriod, periods = 26, status = 'single', step2Checked = false,
  step3 = 0, step4a = 0, step4b = 0, step4c = 0, exempt = false,
}) {
  if (exempt) return 0
  const annual = wagesPerPeriod * periods + step4a                                   // 1c-1e
  const allowance = step2Checked ? 0 : (status === 'married' ? 12900 : 8600)          // 1g
  const adjusted = Math.max(0, annual - (step4b + allowance))                         // 1i
  const table = (step2Checked ? CHECKBOX : STANDARD)[status]
  let row = table[0]
  for (const r of table) if (adjusted >= r[0]) row = r                                // 2b-2d
  const tentative = (row[1] + (adjusted - row[0]) * row[2]) / periods                 // 2g-2h
  const afterCredits = Math.max(0, tentative - step3 / periods)                       // 3a-3c
  return afterCredits + step4c                                                        // 4a-4b
}
