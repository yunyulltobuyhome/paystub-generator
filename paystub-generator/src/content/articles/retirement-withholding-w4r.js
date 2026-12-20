import { EXAMPLE2, ROWS, SIZES, IRA_DEFAULT, PLAN_DEFAULT } from './w4rScenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const pct = (n) => Math.round(n * 100) + '%'

export default {
  slug: 'retirement-withholding-w4r',
  category: 'Retirement',
  topic: 'tax',
  published: '2026-12-20',
  modified: '2026-12-20',
  readMins: 6,
  title: 'Form W-4R: Withholding on 401(k) and IRA Withdrawals (2026)',
  h1: 'Withholding on a 401(k) or IRA Withdrawal: Form W-4R in 2026',
  description: `IRA withdrawals default to 10% federal withholding and 401(k) rollover-eligible payouts to 20%. What a $20,000 withdrawal adds in tax, by income.`,
  sources: [
    { label: 'IRS Form W-4R (2026), Withholding Certificate for Nonperiodic Payments and Eligible Rollover Distributions', url: 'https://www.irs.gov/pub/irs-prior/fw4r--2026.pdf' },
    { label: 'IRS Rev. Proc. 2025-32 (2026 brackets and standard deduction)', url: 'https://www.irs.gov/pub/irs-drop/rp-25-32.pdf' },
  ],
  tool: {
    path: '/401k-paycheck-calculator',
    label: '401(k) Paycheck Impact',
    title: 'See the contribution side',
    desc: 'Estimate how a 401(k) contribution changes each paycheck before you think about withdrawals.',
    cta: 'Open the 401(k) calculator →',
  },
  intro: [
    'When you take a one-time withdrawal from an IRA or an employer retirement plan, the payer withholds federal income tax from the taxable amount. Form W-4R is where you choose the rate.',
    `The defaults are fixed by type of payment. A **nonperiodic payment**, such as an IRA withdrawal payable on demand, is withheld at ${pct(IRA_DEFAULT)} unless you enter a different rate from 0% to 100%. An **eligible rollover distribution** from a plan like a 401(k) that is paid to you instead of rolled over is withheld at ${pct(PLAN_DEFAULT)}, and you cannot choose less.`,
  ],
  sections: [
    {
      h2: 'What a $20,000 withdrawal adds to the tax bill',
      body: [
        'The tax a withdrawal adds depends on the rest of your income for the year. A single filer taking $20,000, at six levels of other income:',
      ],
      table: {
        headers: ['Other 2026 income', 'Federal tax the $20,000 adds', 'Withheld at 10%', 'Withheld at 20%', 'Rate that covers the tax'],
        rows: ROWS.map((r) => [usd(r.otherIncome), usd(r.added), usd(r.at10), usd(r.at20), r.rate + '%']),
        note: 'Single filer, 2026 brackets and $16,100 standard deduction, no other deductions or credits, and the right amount already paid on the other income. Rate rounded up to a whole percent, as Form W-4R asks. Any additional tax on early distributions is not included.',
      },
      after: [
        'The 10% default runs short once the withdrawal lands in the 12% bracket or higher. The 20% default covers withdrawals taxed at 12% but falls short when the money is taxed at 22% or more.',
      ],
    },
    {
      h2: 'Using the Marginal Rate Tables on the form',
      body: [
        'Page 1 of the 2026 W-4R lists rates by total income, which already account for the standard deduction. For a single filer, the 12% rate starts above $28,500, 22% above $66,500 and 24% above $121,800. The form describes two steps: find the rate for your income without the payment, then for your income with it.',
        `Its own Example 2 uses ${usd(EXAMPLE2.otherIncome)} of other income and a ${usd(EXAMPLE2.amount)} payment. Part of the payment falls in the 12% range and the rest in 22%, for ${usd(EXAMPLE2.added)} of tax, so the form suggests entering ${EXAMPLE2.rate}%. Our calculation above reproduces that figure.`,
      ],
    },
    {
      h2: 'Larger withdrawals reach higher rates',
      table: {
        headers: ['Withdrawal', 'Other income', 'Federal tax it adds', 'Rate that covers it'],
        rows: SIZES.map((r) => [usd(r.amount), usd(r.otherIncome), usd(r.added), r.rate + '%']),
        note: 'Single filer, same assumptions as above.',
      },
      after: [
        'Because the tax rises in steps, a big withdrawal can be taxed at a higher average rate than a small one, even for the same person.',
      ],
    },
    {
      h2: 'Rules that come with the form',
      list: [
        'Without a W-4R or a Social Security number, the payer withholds 10% on a nonperiodic payment and cannot reduce it.',
        'A withholding choice generally carries over to later payments from the same plan or IRA until you submit a new W-4R.',
        'Hardship distributions and required minimum distributions are not eligible rollover distributions for these rules, so the 10% nonperiodic rules apply instead.',
        'Regular installments over more than a year, such as a pension, use Form W-4P instead.',
        'Payments delivered outside the United States generally cannot be withheld at less than 10%.',
        'Too little withholding can mean tax and possibly a penalty at filing. Our [refund estimate guide](/guides/tax-refund-from-paycheck) shows how withheld and owed amounts are compared.',
      ],
    },
  ],
  related: [
    { to: '/guides/401k-paycheck', label: 'How much a 401(k) lowers your paycheck' },
    { to: '/guides/tax-refund-from-paycheck', label: 'Estimate your refund' },
    { to: '/guides/supplemental-wages', label: 'Supplemental wages explained' },
    { to: '/guides/senior-deduction-paycheck', label: 'The $6,000 senior deduction' },
  ],
}
