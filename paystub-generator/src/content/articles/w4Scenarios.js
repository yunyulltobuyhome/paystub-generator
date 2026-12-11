// Worked W-4 scenarios: per-paycheck withholding from Pub. 15-T (2026) versus
// the year's actual tax from the site engine. Two-job values come from the
// 2026 Form W-4, page 5, Married Filing Jointly table.
import { withholdingPerPeriod } from '../../utils/withholding2026.js'
import { calcFederalTax } from '../../utils/taxCalculator.js'

export const SALARY = 60000
const per = SALARY / 26
const one = (opts) => withholdingPerPeriod({ wagesPerPeriod: per, ...opts })

export const SINGLE_ROWS = [
  { step: 'Steps 1 and 5 only (filing status, sign)', perCheck: one({}) },
  { step: 'Step 3: one child under 17 ($2,200)', perCheck: one({ step3: 2200 }) },
  { step: 'Step 4(a): $3,000 of interest income', perCheck: one({ step4a: 3000 }) },
  { step: 'Step 4(b): $6,000 expected overtime deduction', perCheck: one({ step4b: 6000 }) },
  { step: 'Step 4(c): $50 extra per check', perCheck: one({ step4c: 50 }) },
  { step: 'Exempt box checked', perCheck: one({ exempt: true }) },
]
export const SINGLE_TAX = calcFederalTax(SALARY, 'single')

// Two earners, both paid biweekly. `tableValue` is the Step 2(b) worksheet line 1 amount.
function couple(high, low, tableValue) {
  const tax = calcFederalTax(high + low, 'married')
  const w = (wages, o = {}) => withholdingPerPeriod({ wagesPerPeriod: wages / 26, status: 'married', ...o }) * 26
  const options = [
    { label: 'Nobody completes Step 2', withheld: w(high) + w(low) },
    { label: 'Both check the Step 2(c) box', withheld: w(high, { step2Checked: true }) + w(low, { step2Checked: true }) },
    { label: `Step 2(b) worksheet: $${tableValue.toLocaleString('en-US')} added on the higher job`, withheld: w(high, { step4c: tableValue / 26 }) + w(low) },
  ]
  return { high, low, tax, options: options.map((o) => ({ ...o, gap: o.withheld - tax })) }
}

export const EVEN = couple(75000, 55000, 4760)
export const UNEVEN = couple(100000, 20000, 6270)
