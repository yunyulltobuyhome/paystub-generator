import { SELF_ROWS, FAMILY_ROWS, SELF, FAMILY, CATCH_UP } from './hsaScenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const usd2 = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

const r70 = SELF_ROWS.find((r) => r.salary === 70000)

export default {
  slug: 'hsa-paycheck',
  category: 'Benefits',
  topic: 'pay',
  published: '2026-12-19',
  modified: '2026-12-19',
  readMins: 5,
  title: 'HSA Payroll Deductions in 2026: Limits and Paycheck Impact',
  h1: 'How an HSA Contribution Changes Your Paycheck in 2026',
  description: `The 2026 HSA limit is ${usd(SELF)} for self-only coverage and ${usd(FAMILY)} for family. Through payroll, it skips income tax and FICA. Per-check figures vs. a 401(k).`,
  sources: [
    { label: 'IRS Publication 969 (2025), Health Savings Accounts (2026 limits)', url: 'https://www.irs.gov/pub/irs-pdf/p969.pdf' },
    { label: 'IRS Publication 15 (2026), section 5: Health savings accounts', url: 'https://www.irs.gov/pub/irs-prior/p15--2026.pdf' },
    { label: 'IRS Publication 15-T (2026), Percentage Method tables', url: 'https://www.irs.gov/pub/irs-prior/p15t--2026.pdf' },
  ],
  tool: {
    path: '/paycheck-calculator',
    label: 'Paycheck Calculator',
    title: 'Model your own deductions',
    desc: 'Enter your salary, pay frequency and pre-tax deductions to see one paycheck in detail.',
    cta: 'Open the paycheck calculator →',
  },
  intro: [
    `A health savings account (HSA) goes with a high-deductible health plan. For 2026, IRS Publication 969 sets the contribution limit at **${usd(SELF)}** with self-only coverage and **${usd(FAMILY)}** with family coverage, plus ${usd(CATCH_UP)} more for an account holder who is 55 or older at the end of the year.`,
    'How much a contribution costs you depends on how it is made. Through an employer\'s cafeteria plan, it comes out before federal income tax and before Social Security and Medicare, which makes it cheaper per dollar than a traditional 401(k) contribution.',
  ],
  sections: [
    {
      h2: 'Per-check cost of the self-only maximum',
      body: [
        `Spreading ${usd(SELF)} over 26 biweekly checks puts ${usd2(SELF / 26)} into the HSA each payday. Take-home pay drops by less than that:`,
      ],
      table: {
        headers: ['Salary', 'Take-home with no HSA', 'Take-home with HSA', 'Take-home drops by', 'Same amount to a 401(k)'],
        rows: SELF_ROWS.map((r) => [usd(r.salary), usd2(r.none), usd2(r.hsa), usd2(r.hsaCost), usd2(r.k401Cost)]),
        note: 'Single filer, 2026 W-4 with no other entries, paid biweekly. HSA contributions made under a section 125 cafeteria plan. Federal withholding from Pub. 15-T (2026); Social Security and Medicare at 7.65%. State tax not included.',
      },
      after: [
        `At ${usd(r70.salary)}, each ${usd2(r70.perCheck)} deposit costs ${usd2(r70.hsaCost)} of take-home. The extra advantage over a 401(k) is the 7.65% of Social Security and Medicare that the HSA amount also skips, about ${usd2(r70.perCheck * 0.0765)} a check.`,
      ],
    },
    {
      h2: 'Family coverage at the full limit',
      table: {
        headers: ['Salary', 'Per check to the HSA', 'Take-home drops by', 'Tax not withheld over the year'],
        rows: FAMILY_ROWS.map((r) => [usd(r.salary), usd2(r.perCheck), usd2(r.hsaCost), usd((r.perCheck - r.hsaCost) * 26)]),
        note: `${usd(FAMILY)} a year over 26 checks. Same single-filer withholding assumptions as above, to isolate the effect of the deduction.`,
      },
    },
    {
      h2: 'How the payroll route matters',
      list: [
        '**Cafeteria plan (section 125) salary reduction:** per Publication 15, these contributions are not wages and are not subject to employment taxes or withholding.',
        '**Employer contributions:** also not subject to Social Security, Medicare or income tax withholding when they are expected to be excludable from income. They count against your limit, so the amount you can put in is reduced by what the employer adds.',
        '**After-tax payroll deduction outside a cafeteria plan:** included in wages and taxed like pay. The contribution can still be deducted on the tax return, but Social Security and Medicare are not refunded.',
      ],
      after: [
        'Our guide on [how a 401(k) changes a paycheck](/guides/401k-paycheck) shows the comparison from the retirement side, the [dependent care FSA guide](/guides/dependent-care-fsa) covers the child care account, and the [health FSA guide](/guides/health-fsa-paycheck) covers the use-or-lose medical account.',
      ],
    },
  ],
  related: [
    { to: '/guides/401k-paycheck', label: 'How much a 401(k) lowers your paycheck' },
    { to: '/paycheck-calculator', label: 'Paycheck calculator' },
    { to: '/guides/how-to-read-your-pay-stub', label: 'How to read your pay stub' },
    { to: '/guides/what-is-fica-tax', label: 'What is FICA tax?' },
  ],
}
