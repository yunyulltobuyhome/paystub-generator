import { CASES, SALARY } from './refundScenarios.js'

const usd = (n) => '$' + Math.round(Math.abs(n)).toLocaleString('en-US')
const outcome = (n) => (Math.round(n) === 0 ? 'About even' : n > 0 ? `${usd(n)} refund` : `${usd(n)} owed`)

const july = CASES[1]
const twoJobs = CASES[4]

export default {
  slug: 'tax-refund-from-paycheck',
  category: 'Withholding',
  topic: 'tax',
  published: '2026-12-17',
  modified: '2026-12-17',
  readMins: 6,
  title: 'How Big Will My Tax Refund Be? Estimate It From Your Pay Stub',
  h1: 'Estimating Your 2026 Refund From Your Pay Stub',
  description: `A refund is tax withheld minus tax owed. Six 2026 examples on a ${usd(SALARY)} salary, from a ${usd(july.result)} refund to ${usd(twoJobs.result)} owed, and how to check it.`,
  sources: [
    { label: 'IRS Publication 15-T (2026), Percentage Method tables', url: 'https://www.irs.gov/pub/irs-prior/p15t--2026.pdf' },
    { label: 'IRS Publication 15 (2026), section 7: Supplemental Wages', url: 'https://www.irs.gov/pub/irs-prior/p15--2026.pdf' },
    { label: 'IRS Form W-4 (2026)', url: 'https://www.irs.gov/pub/irs-pdf/fw4.pdf' },
    { label: 'IRS Rev. Proc. 2025-32 (2026 brackets and standard deduction)', url: 'https://www.irs.gov/pub/irs-drop/rp-25-32.pdf' },
  ],
  tool: {
    path: '/paycheck-calculator',
    label: 'Paycheck Calculator',
    title: 'Compare one check to your estimate',
    desc: 'Enter your pay and W-4 details to see the federal tax each paycheck should withhold in 2026.',
    cta: 'Open the paycheck calculator →',
  },
  intro: [
    'A tax refund is not a bonus from the IRS. It is the amount by which the federal income tax withheld from your pay during the year was more than the tax you actually owe. If less was withheld than you owe, the difference is a balance due.',
    'Your last pay stub of the year already holds the first half of that math: the year-to-date federal income tax line. The examples below show how far the two numbers can drift apart for the same salary.',
  ],
  sections: [
    {
      h2: 'Same salary, six different results',
      table: {
        headers: ['Situation', '2026 wages', 'Federal withheld', 'Actual federal tax', 'Result'],
        rows: CASES.map((c) => [c.label, usd(c.wages), usd(c.withheld), usd(c.tax), outcome(c.result)]),
        note: 'Single filer with a $60,000 base salary, paid every two weeks, 2026 W-4 with no other entries unless noted. Withholding from Pub. 15-T (2026); tax from the 2026 brackets and the $16,100 standard deduction. No other income or credits. The overtime row assumes the premium qualifies for the new overtime deduction.',
      },
    },
    {
      h2: 'What drives each result',
      list: [
        '**One job, all year:** the 2026 withholding tables are built from the same brackets and standard deduction as the return, so steady pay with no other income lands close to even.',
        `**Starting mid-year:** each paycheck is withheld as if you earned that rate for all 26 periods. Working only half the year means ${usd(july.wages)} of income was withheld on as if it were ${usd(SALARY)}, leaving a ${usd(july.result)} refund in this example.`,
        '**A bonus at 22%:** for someone in the 12% bracket, the flat supplemental rate takes more than the bonus adds to the tax.',
        '**Deductions not on the W-4:** the new overtime and tips deductions, and the senior deduction, lower the tax on the return. Unless they are entered in Step 4(b), withholding ignores them and the savings come back as a refund.',
        '**Two jobs:** each employer applies the full standard deduction and lowest brackets to its own paychecks. With Step 2 blank, too little is withheld and a balance is due.',
      ],
    },
    {
      h2: 'Working out your own number',
      list: [
        'Find **federal income tax withheld, year to date** on your latest stub. Add the amount you expect to be withheld on the remaining checks.',
        'Estimate your taxable income: total wages, minus pre-tax deductions such as a traditional 401(k), minus the standard deduction ($16,100 single, $32,200 married filing jointly, $24,150 head of household for 2026), minus any new deductions you qualify for.',
        'Apply the 2026 brackets to get the tax, then subtract credits such as the child tax credit.',
        'Withheld minus tax is the estimated refund; a negative number is the estimated balance due.',
      ],
      after: [
        'The IRS Tax Withholding Estimator at irs.gov/W4App runs the same comparison with more detail, and the figures on your Form W-2 replace the stub once it arrives. Our [guide to why withholding can be low](/guides/why-is-federal-withholding-so-low) and the [2026 W-4 guide](/guides/w4-2026) explain how to move withholding closer to the tax.',
      ],
    },
  ],
  related: [
    { to: '/guides/why-is-federal-withholding-so-low', label: 'Why federal withholding is low' },
    { to: '/guides/w4-2026', label: 'How to fill out the 2026 W-4' },
    { to: '/guides/supplemental-wages', label: 'Supplemental wages explained' },
    { to: '/guides/how-to-read-your-pay-stub', label: 'How to read your pay stub' },
  ],
}
