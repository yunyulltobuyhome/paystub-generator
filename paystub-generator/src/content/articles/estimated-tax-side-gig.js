import { ROWS } from './sideGigScenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const usd2 = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const pct = (n) => (n * 100).toFixed(1) + '%'
const LABEL = { single: 'Single', married: 'Married filing jointly' }

const ex = ROWS.find((r) => r.status === 'single' && r.wages === 75000 && r.gig === 15000)
const low = ROWS[0]

export default {
  slug: 'estimated-tax-side-gig',
  category: 'Taxes',
  topic: 'tax',
  published: '2026-12-22',
  modified: '2026-12-22',
  readMins: 6,
  title: 'Estimated Tax on a Side Gig With a W-2 Job (2026)',
  h1: 'Side Gig Plus a Day Job: How Much Extra Tax to Set Aside',
  description: `A ${usd(ex.gig)} side gig on top of a ${usd(ex.wages)} salary adds about ${usd(ex.extra)} of 2026 federal tax. Quarterly 1040-ES payments vs. extra W-4 withholding, both computed.`,
  sources: [
    { label: 'IRS Form 1040-ES (2026), Estimated Tax for Individuals', url: 'https://www.irs.gov/pub/irs-pdf/f1040es.pdf' },
    { label: 'IRS Publication 505 (2026), Tax Withholding and Estimated Tax', url: 'https://www.irs.gov/pub/irs-pdf/p505.pdf' },
  ],
  tool: {
    path: '/self-employment-tax-calculator',
    label: 'Self-Employment Tax Calculator',
    title: 'Estimate your side income tax',
    desc: 'Enter your 1099 or gig profit to see self-employment tax and quarterly payment amounts.',
    cta: 'Open the self-employment tax calculator →',
  },
  intro: [
    'A paycheck has tax taken out before you see it. Freelance or gig income usually does not. Form 1040-ES describes estimated tax as the way to pay tax on income that is not subject to withholding, and names self-employment and gig economy work as examples.',
    'When you also hold a W-2 job, the side income stacks on top of your salary. It is taxed at your top bracket, and it carries self-employment tax as well. The tables below show what that adds up to for 2026.',
  ],
  sections: [
    {
      h2: 'Extra federal tax from the side income',
      table: {
        headers: ['Filing status', 'W-2 salary', 'Side gig profit', 'Self-employment tax', 'Added income tax', 'Total extra tax', 'Share of gig profit'],
        rows: ROWS.map((r) => [LABEL[r.status], usd(r.wages), usd(r.gig), usd(r.se), usd(r.extraIncomeTax), usd(r.extra), pct(r.share)]),
        note: '2026 federal estimates. Standard deduction, no credits, one W-2 job, gig profit after expenses. Self-employment tax is 15.3% of 92.35% of profit; half of it is deducted, and the qualified business income deduction is applied. The salary\'s own tax is assumed to be covered by paycheck withholding. State tax not included.',
      },
      after: [
        `For a single filer earning ${usd(ex.wages)}, ${usd(ex.gig)} of side profit adds about ${usd(ex.extra)}, or ${pct(ex.share)} of the gig money. Roughly ${usd(ex.se)} of that is self-employment tax, which applies even when the added income tax is modest.`,
      ],
    },
    {
      h2: 'Do you have to pay during the year?',
      body: [
        'Form 1040-ES says that in most cases you must pay estimated tax for 2026 if both of these apply:',
      ],
      list: [
        'You expect to owe at least $1,000 for 2026 after subtracting withholding and refundable credits.',
        'Your withholding and refundable credits will be less than the smaller of 90% of your 2026 tax or 100% of the tax on your 2025 return (110% if your 2025 AGI was over $150,000, or $75,000 if married filing separately).',
      ],
      after: [
        `Every row above passes the $1,000 mark. Even the smallest case, ${usd(low.gig)} of gig profit on a ${usd(low.wages)} salary, adds about ${usd(low.extra)}.`,
        'If you did not owe any tax for all of 2025 and were a U.S. citizen or resident that whole year, the form says you do not have to pay estimated tax for 2026.',
      ],
    },
    {
      h2: 'Two ways to cover it',
      body: [
        '**Quarterly payments.** Form 1040-ES lists four 2026 due dates: April 15, 2026, June 15, 2026, Sept. 15, 2026 and Jan. 15, 2027. The January payment is not required if you file your 2026 return by Feb. 1, 2027 and pay the full balance with it.',
        '**More withholding from your paycheck.** The same form notes that wage earners may be able to skip estimated payments by having their employer take more tax out, using a new Form W-4. The extra goes in Step 4(c) as a dollar amount per pay period. Publication 505\'s penalty worksheet treats one-fourth of the year\'s withholding as paid on each due date unless you choose actual dates, so withholding added later in the year can still count toward earlier quarters.',
      ],
      table: {
        headers: ['Filing status', 'Salary + gig', 'Quarterly payment', 'Extra per biweekly check (Step 4(c))'],
        rows: ROWS.map((r) => [LABEL[r.status], `${usd(r.wages)} + ${usd(r.gig)}`, usd2(r.quarterly), usd2(r.perCheck)]),
        note: 'Total extra tax divided by 4 payments, or by 26 biweekly paychecks for a full year. A W-4 change made partway through the year spreads the same total over fewer checks.',
      },
      after: [
        'Our [2026 W-4 guide](/guides/w4-2026) walks through Step 4(c), and the [paycheck calculator](/paycheck-calculator) shows what an added amount does to take-home pay.',
      ],
    },
    {
      h2: 'Things that change the numbers',
      list: [
        'Business expenses reduce gig profit, which lowers both self-employment tax and income tax.',
        'If you start earning side income after March 31, Form 1040-ES points to the annualized income installment method in Pub. 505, which can lower the earlier payments.',
        'Form 1040-ES sets the 2026 Social Security maximum at $184,500 of wages and self-employment earnings combined. Earnings above that owe only the 2.9% Medicare part of self-employment tax.',
        'Payments from a client may come with no withholding at all, or with a flat 24% if [backup withholding](/guides/backup-withholding) applies. Either way it is credited on your return.',
      ],
    },
  ],
  related: [
    { to: '/self-employment-tax-calculator', label: 'Self-employment tax calculator' },
    { to: '/guides/w2-vs-1099', label: 'W-2 vs 1099: take-home pay compared' },
    { to: '/guides/w4-2026', label: 'How to fill out the 2026 W-4' },
    { to: '/guides/backup-withholding', label: 'Backup withholding 24%' },
  ],
}
