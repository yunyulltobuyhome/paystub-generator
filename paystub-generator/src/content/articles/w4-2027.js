import { CHILD_ROWS, EIC_ROWS, CHILD_2026, CHILD_2027 } from './w4_2027Scenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const usd2 = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const LABEL = { single: 'Single', head: 'Head of household', married: 'Married filing jointly' }

const near = EIC_ROWS.find((r) => r.perCheck > 1)

export default {
  slug: 'w4-2027',
  category: 'Withholding',
  topic: 'tax',
  published: '2026-12-27',
  modified: '2026-12-27',
  readMins: 6,
  title: '2027 W-4: What Changed, From $2,300 per Child to a Credits Worksheet',
  h1: 'The 2027 Form W-4: Three Changes and What They Do to a Paycheck',
  description: `The 2027 W-4 raises Step 3(a) to ${usd(CHILD_2027)} per child, adds a two-page Credits Worksheet and covers self-employment income in Step 4(a). Per-check effects.`,
  sources: [
    { label: 'IRS Form W-4 (2027), Employee\'s Withholding Certificate (created 12/17/26)', url: 'https://www.irs.gov/pub/irs-pdf/fw4.pdf' },
    { label: 'IRS Form W-4 (2026), for comparison', url: 'https://www.irs.gov/pub/irs-prior/fw4--2026.pdf' },
    { label: 'IRS Publication 926 (2027), on using the most recently submitted Form W-4', url: 'https://www.irs.gov/pub/irs-pdf/p926.pdf' },
    { label: 'IRS Publication 15-T (2027), Federal Income Tax Withholding Methods', url: 'https://www.irs.gov/pub/irs-pdf/p15t.pdf' },
  ],
  tool: {
    path: '/w4-withholding-calculator',
    label: 'W-4 Withholding Calculator',
    title: 'Test a W-4 entry',
    desc: 'See how filing status and Step 3 and Step 4 entries change federal tax on one check.',
    cta: 'Open the W-4 calculator →',
  },
  intro: [
    'The IRS released the 2027 Form W-4 in December 2026. Steps 1, 2 and 5 work the same way as before. IRS employer guidance says withholding continues to be figured from the employee\'s most recently submitted W-4, so a new form is optional unless you claimed exemption.',
    'Three things are new. Step 3(a) uses a higher amount per child, Step 3 now points to a two-page Credits Worksheet, and the instructions explain how to handle self-employment income through Step 4(a). The form grew from four pages to seven.',
  ],
  sections: [
    {
      h2: `Step 3(a): ${usd(CHILD_2027)} per child instead of ${usd(CHILD_2026)}`,
      body: [
        `The 2026 form multiplied qualifying children under 17 by ${usd(CHILD_2026)}; the 2027 form uses ${usd(CHILD_2027)}. Other dependents stay at $500. Step 3 still applies only if total income will be $200,000 or less ($400,000 if married filing jointly).`,
      ],
      table: {
        headers: ['W-4 filing status', 'Salary', 'Children', `Step 3 at ${usd(CHILD_2026)} each`, `Step 3 at ${usd(CHILD_2027)} each`, 'Less withheld per check', 'Per year'],
        rows: CHILD_ROWS.map((r) => [LABEL[r.status], usd(r.salary), r.kids, usd2(r.old), usd2(r.now), usd2(r.perCheck), usd(r.year)]),
        note: 'Federal withholding per biweekly check under the 2027 Pub. 15-T percentage method, one earner, no other W-4 entries. The two Step 3 columns show withholding per check with each amount entered.',
      },
      after: [
        'Because Step 3 is a dollar credit spread over the year, each extra $100 per child lowers withholding by $100 ÷ 26 = about $3.85 a check. To pick up the new figure, you would give your employer a new 2027 W-4.',
      ],
    },
    {
      h2: 'The new Step 3 Credits Worksheet',
      body: [
        'The form says to use the worksheet if you expect to claim credits beyond the child and other dependent credits. It walks through each one and totals them for Step 3:',
      ],
      list: [
        'Earned income credit, with the 2027 phase-in and phase-out figures printed on the worksheet',
        'The new federal scholarship tax credit, up to $1,700 per person for donations to a scholarship-granting organization',
        'Foreign tax credit',
        'American opportunity credit and lifetime learning credit, for incomes under $80,000 ($160,000 joint)',
        'Credit for child and dependent care expenses, reduced by any dependent care benefits from an employer',
        'Adoption credit, up to $18,250 per child for incomes under $273,680',
      ],
      after: [
        'Entering these credits raises take-home pay during the year and lowers any refund, as the form notes.',
      ],
    },
    {
      h2: 'Where the EIC line makes a difference',
      table: {
        headers: ['W-4 filing status', 'Children', 'Salary', 'EIC from the worksheet', 'Withheld per check, Step 3(a) only', 'With the EIC added'],
        rows: EIC_ROWS.map((r) => [LABEL[r.status], r.kids, usd(r.salary), usd(r.eic), usd2(r.basic), usd2(r.full)]),
        note: 'Worksheet line 3 computed with the figures printed on the 2027 W-4; earned income equals total income. Withholding under the 2027 Pub. 15-T percentage method, biweekly.',
      },
      after: [
        `In ${EIC_ROWS.filter((r) => r.basic === 0).length} of these four cases, the child amount in Step 3(a) already brings federal withholding to zero, and withholding cannot go below zero, so the EIC line changes nothing. It removed the last ${usd2(near.perCheck)} a check in the ${LABEL[near.status].toLowerCase()} case at ${usd(near.salary)}, and about ${usd2(EIC_ROWS[0].perCheck)} for the single worker with no children. The credit itself is still claimed on the tax return either way.`,
      ],
    },
    {
      h2: 'Self-employment income now has instructions',
      body: [
        'Step 4(a) now names self-employment income alongside interest, dividends and retirement income. If you skip the online estimator, the instructions say to add your self-employment income to Step 4(a), work out self-employment tax with the worksheet in Form 1040-ES, divide that tax by your number of pay periods and add it to Step 4(c), and carry the deduction for half of it to the Step 4(b) worksheet.',
        'Our [estimated tax guide](/guides/estimated-tax-side-gig) computes the extra tax a side gig adds, and the [two jobs W-4 guide](/guides/two-jobs-w4) covers Step 2.',
      ],
    },
    {
      h2: 'What did not change',
      list: [
        'Claiming exempt still lasts one year: the 2027 form says a new W-4 is needed for 2028.',
        'Step 2 still offers the estimator, the Multiple Jobs Worksheet, or the checkbox when there are only two jobs.',
        'Steps 3 through 4(b) still go on only one W-4 when you have more than one job, ideally the highest paying one.',
        'The Step 4(b) Deductions Worksheet still lists the tips, overtime, car loan interest and senior deductions; see the [2026 W-4 guide](/guides/w4-2026).',
      ],
    },
  ],
  related: [
    { to: '/w4-withholding-calculator', label: 'W-4 withholding calculator' },
    { to: '/guides/paycheck-changes-2027', label: 'Paycheck changes for 2027' },
    { to: '/guides/w4-2026', label: 'How to fill out the 2026 W-4' },
    { to: '/guides/child-tax-credit-w4', label: 'Child tax credit on the W-4' },
  ],
}
