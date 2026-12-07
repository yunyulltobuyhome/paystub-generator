import { takeHomeForState } from './salaryTakeHome.js'
import { STATE_INCOME_TAX } from '../data/stateIncomeTax2026.js'
import { NEIGHBORS } from '../data/statePayrollFacts.js'
import { STATE_TAXES } from '../data/stateTaxRates.js'

// Title and description for /paycheck-calculator/:state, shared by the page
// (client navigation) and scripts/ssg.mjs (static HTML) so the two can never
// disagree. The description leads with a concrete, state-specific answer:
// searchers comparing results click the snippet that already shows a number.
const SAMPLE = 60000
const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const pct = (r) => (r * 100).toFixed(2).replace(/\.?0+$/, '') + '%'

export function statePaycheckMeta(state) {
  const { net } = takeHomeForState(SAMPLE, state.code)
  const brackets = STATE_INCOME_TAX[state.code]?.single.brackets || []
  const rates = brackets.map(([, r]) => r).filter((r) => r > 0)
  const std = STATE_INCOME_TAX[state.code]?.single.std
  const lead = `${usd(SAMPLE)} in ${state.name} takes home ${usd(net)} a year (${usd(net / 26)} bi-weekly) after federal, state and FICA taxes.`

  let detail
  if (!rates.length) {
    const near = (NEIGHBORS[state.code] || []).map((c) => STATE_TAXES[c]?.name).filter(Boolean).slice(0, 3)
    detail = `${state.name} has no state income tax on wages.${near.length ? ` Compare it with ${near.join(', ')}.` : ''}`
  } else {
    const range = rates.length === 1 ? `a flat ${pct(rates[0])}` : `${pct(Math.min(...rates))} to ${pct(Math.max(...rates))}`
    detail = `2026 ${state.name} brackets: ${range}${std ? `, ${usd(std)} standard deduction` : ''}.`
  }

  return {
    title: `${state.name} Paycheck Calculator 2026: Take-Home After Tax | MyFreePayStub`,
    description: `${lead} ${detail}`,
  }
}
