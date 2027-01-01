import { ROWS, CAP, PHASE_START, PHASE_END } from './adoptionScenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const usd2 = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const LABEL = { single: 'Single', head: 'Head of household', married: 'Married filing jointly' }

const first = ROWS[0]
const over = ROWS[2]
const phase = ROWS[3]

export default {
  slug: 'adoption-assistance-paycheck',
  category: 'Benefits',
  topic: 'pay',
  published: '2027-01-01',
  modified: '2027-01-01',
  readMins: 5,
  title: `Employer Adoption Assistance 2026: The ${usd(CAP)} Exclusion and Code T`,
  h1: 'Adoption Benefits From Work: No Income Tax Withheld, but FICA Still Applies',
  description: `Employer adoption aid is free of income tax up to ${usd(CAP)} in 2026, but not of Social Security and Medicare: ${usd(first.fica)} on ${usd(first.paid)} of aid. How W-2 code T works.`,
  sources: [
    { label: 'IRS Publication 15-B (2026), Adoption Assistance and Table 2-1', url: 'https://www.irs.gov/pub/irs-pdf/p15b.pdf' },
    { label: 'IRS Rev. Proc. 2025-32, section 3.18 (2026 adoption assistance exclusion and phase-out)', url: 'https://www.irs.gov/pub/irs-drop/rp-25-32.pdf' },
    { label: 'IRS General Instructions for Forms W-2 and W-3 (2026), Adoption benefits and code T', url: 'https://www.irs.gov/pub/irs-pdf/iw2w3.pdf' },
  ],
  tool: {
    path: '/paycheck-calculator',
    label: 'Paycheck Calculator',
    title: 'See the FICA on a paycheck',
    desc: 'Check Social Security and Medicare on a check that includes a benefit payment.',
    cta: 'Open the paycheck calculator →',
  },
  intro: [
    'Some employers reimburse adoption costs through an adoption assistance program, a separate written plan that cannot favor highly compensated employees. The tax treatment is split in a way most other benefits are not.',
    `Pub. 15-B says these payments must be left out of wages for **federal income tax withholding**, and the W-2 instructions say they are not reported in box 1. But they **cannot** be left out of wages for **Social Security, Medicare and FUTA**. For 2026, the income tax exclusion is capped at ${usd(CAP)} per adoption.`,
  ],
  sections: [
    {
      h2: 'Two taxes, two answers',
      list: [
        '**Federal income tax:** no withholding on qualified adoption expenses paid or reimbursed under the plan, and the amount stays out of W-2 box 1.',
        '**Social Security and Medicare:** withheld as on regular pay. The amount is included in boxes 3 and 5, including adoption benefits paid from pre-tax cafeteria plan contributions.',
        `**Box 12, code T:** the employer reports the total paid or reimbursed, including any amount over the ${usd(CAP)} limit.`,
        `**Phase-out:** the exclusion starts to shrink above ${usd(PHASE_START)} of modified adjusted gross income and is gone at ${usd(PHASE_END)}. The employee works out the excludable amount on Form 8839, which the W-2 instructions point employees to.`,
      ],
    },
    {
      h2: 'Federal tax on adoption aid, worked out',
      table: {
        headers: ['W-4 filing status', 'Wages', 'Employer pays', 'Excludable', 'Taxable on the return', 'Social Security and Medicare', 'Income tax if paid as wages', 'Income tax under the plan'],
        rows: ROWS.map((r) => [LABEL[r.status], usd(r.wages), usd(r.paid), usd(r.excl), usd(r.taxableOnReturn), usd2(r.fica), usd(r.taxIfWages), usd(r.taxUnderPlan)]),
        note: '2026 federal brackets and standard deduction. Modified AGI is taken as equal to wages for the phase-out; Form 8839 defines the actual figure. State tax not included.',
      },
      after: [
        `On ${usd(first.paid)} of reimbursed costs, the plan avoids ${usd(first.taxIfWages)} of federal income tax but still costs the employee ${usd2(first.fica)} in FICA, the same as if it were pay.`,
        `When the plan pays ${usd(over.paid)}, the ${usd(over.taxableOnReturn)} above the limit is still out of box 1 but becomes taxable on the return. At ${usd(phase.wages)} of modified AGI, halfway through the phase-out, only ${usd(phase.excl)} of ${usd(phase.paid)} is excludable.`,
      ],
    },
    {
      h2: 'Why the check may look smaller than expected',
      body: [
        'Because adoption aid reaches boxes 3 and 5 but not box 1, a pay period with a large reimbursement can show higher Social Security and Medicare withholding with no matching federal income tax.',
        'Any part that ends up taxable on the return has had no income tax withheld. Extra withholding on Form W-4 Step 4(c) is one way to cover it; our [W-4 guide](/guides/w4-2026) explains the step.',
      ],
    },
    {
      h2: 'Plan rules and the adoption credit',
      list: [
        'More-than-2% S corporation shareholders are not treated as employees for this exclusion.',
        'The adoption credit on Form 8839 is a separate tax benefit. Rev. Proc. 2025-32 sets its 2026 cap at $17,670 with the same phase-out range; the Form 8839 instructions explain how the credit and the employer exclusion fit together.',
        'For other employer benefits with their own limits, see [educational assistance up to $5,250](/guides/educational-assistance-5250) and the [dependent care FSA guide](/guides/dependent-care-fsa).',
      ],
    },
  ],
  related: [
    { to: '/paycheck-calculator', label: 'Paycheck calculator' },
    { to: '/guides/educational-assistance-5250', label: 'Educational assistance up to $5,250' },
    { to: '/guides/dependent-care-fsa', label: 'Dependent care FSA' },
    { to: '/guides/w2-box-12-codes', label: 'W-2 box 12 codes' },
  ],
}
