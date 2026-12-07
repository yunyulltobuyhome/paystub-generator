import { STATE_INCOME_TAX } from '../data/stateIncomeTax2026.js'

// Annual state income tax on wages for one filer.
//
// Applies the state's own standard deduction, personal exemption, brackets and
// credits from data/stateIncomeTax2026.js, plus the rules the source table only
// describes in footnotes. Each rule below cites the footnote it implements.
//
// Not modelled (all disclosed on the methodology page): local and county
// income taxes, state disability and paid-leave payroll contributions, New
// York's high-income benefit recapture, Connecticut's personal tax credit,
// the federal tax subtraction in Missouri and Oregon, high-income deduction
// phase-outs in Maine, Minnesota and Rhode Island, and itemized deductions.
// Head of household is approximated with single-filer figures.

const ceilSteps = (over, step) => (over > 0 ? Math.ceil(over / step) : 0)

function progressive(brackets, taxable) {
  let tax = 0
  for (let i = 0; i < brackets.length; i++) {
    const [min, rate] = brackets[i]
    const max = i + 1 < brackets.length ? brackets[i + 1][0] : Infinity
    if (taxable <= min) break
    tax += (Math.min(taxable, max) - min) * rate
  }
  return tax
}

// Arkansas taxpayers with net income of $92,300 or less use a separate table
// (Tax Foundation footnote g, 2025 thresholds).
const AR_LOW_INCOME = [[0, 0], [5500, 0.02], [10900, 0.03], [15600, 0.034], [25700, 0.039]]

export function stateIncomeTax(income, stateCode, filingStatus = 'single', { federalTax = 0 } = {}) {
  const entry = STATE_INCOME_TAX[stateCode]
  if (!entry || !(income > 0)) return 0
  const married = filingStatus === 'married'
  const rules = married ? entry.married : entry.single
  if (!rules.brackets.length) return 0

  let brackets = rules.brackets
  let std = rules.std || 0
  let exemption = rules.exemption || 0
  let credit = (rules.credit || 0) + (rules.stdCredit || 0)
  let deductions = 0
  let extra = 0

  switch (stateCode) {
    case 'AL': {
      // Footnote c: standard deduction shrinks above $25,499 / $25,999 AGI.
      std = married
        ? Math.max(5000, 8500 - 175 * ceilSteps(income - 25999, 500))
        : Math.max(2500, 3000 - 25 * ceilSteps(income - 25499, 500))
      // Footnote b: Alabama allows a deduction for federal income tax paid.
      deductions = federalTax
      break
    }
    case 'CT': {
      // Footnote r: personal exemption phases out $1,000 per $1,000 of AGI
      // over $30,000 (single) / $48,000 (joint).
      exemption = Math.max(0, exemption - 1000 * ceilSteps(income - (married ? 48000 : 30000), 1000))
      // Footnote p: the 2% band shrinks, moving that income to 4.5%...
      const shifted = married
        ? Math.min(20000, 2000 * ceilSteps(income - 100500, 5000))
        : Math.min(10000, 1000 * ceilSteps(income - 56500, 5000))
      extra += shifted * (0.045 - 0.02)
      // ...and higher incomes pay a flat recapture amount.
      if (married) {
        extra += Math.min(500, 50 * ceilSteps(income - 210000, 10000))
        extra += Math.min(6300,
          Math.min(5400, 180 * ceilSteps(Math.min(income, 1000000) - 400000, 10000))
          + 100 * ceilSteps(income - 1000000, 10000))
      } else {
        extra += Math.min(250, 25 * ceilSteps(income - 105000, 5000))
        extra += Math.min(3150,
          90 * ceilSteps(Math.min(income, 500000) - 200000, 5000)
          + 50 * ceilSteps(income - 500000, 5000))
      }
      break
    }
    case 'IL':
      // Footnote v: no exemption above $250,000 / $500,000 AGI.
      if (income > (married ? 500000 : 250000)) exemption = 0
      break
    case 'MD': {
      // Footnote aa: exemption phases out between $100k-$150k (single) and
      // $150k-$200k (joint), in two steps.
      const start = married ? 150000 : 100000
      const full = exemption
      if (income > start + 50000) exemption = 0
      else if (income > start + 25000) exemption = full / 4
      else if (income > start) exemption = full / 2
      break
    }
    case 'OH': {
      // Footnote dd: exemption per person depends on AGI.
      const each = income <= 40000 ? 2400 : income <= 80000 ? 2150 : income <= 500000 ? 1900 : 0
      exemption = each * (married ? 2 : 1)
      break
    }
    case 'OR':
      // Footnote ee: no personal exemption credit above $100k / $200k AGI.
      if (income > (married ? 200000 : 100000)) credit = 0
      break
    case 'UT':
      // Footnote gg: the standard-deduction credit phases out at 1.3 cents per
      // dollar above $18,213 / $36,426 (2025 thresholds).
      credit = Math.max(0, credit - 0.013 * Math.max(0, income - (married ? 36426 : 18213)))
      break
    case 'WI':
      // Footnote ii: standard deduction phases out linearly to zero between
      // $20,119-$136,453 (single) and $29,039-$159,690 (joint).
      std = married
        ? Math.max(0, std * (1 - Math.max(0, income - 29039) / (159690 - 29039)))
        : Math.max(0, std * (1 - Math.max(0, income - 20119) / (136453 - 20119)))
      break
    default:
      break
  }

  const taxable = Math.max(0, income - std - exemption - deductions)
  if (stateCode === 'AR' && taxable <= 92300) brackets = AR_LOW_INCOME

  let tax = Math.max(0, progressive(brackets, taxable) + extra - credit)

  // Footnote hh: Vermont filers above $150,000 AGI pay at least 3% of AGI.
  if (stateCode === 'VT' && income > 150000) tax = Math.max(tax, 0.03 * income)

  return tax
}

// Highest statutory rate on wages (single filer), used for labels.
export function topStateRate(stateCode) {
  const b = STATE_INCOME_TAX[stateCode]?.single.brackets || []
  return b.length ? b[b.length - 1][1] : 0
}

// Rate applied to the next dollar at a given income: the effective
// marginal rate after deductions, phase-outs and credits.
export function marginalStateRate(income, stateCode, filingStatus = 'single', opts) {
  const step = 1000
  return (stateIncomeTax(income + step, stateCode, filingStatus, opts) - stateIncomeTax(income, stateCode, filingStatus, opts)) / step
}
