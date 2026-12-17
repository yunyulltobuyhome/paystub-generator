import { CHECKS, CASES, SALARY, THRESHOLDS, WITHHOLD_AT } from './additionalMedicare.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const usd2 = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const gap = (n) => (Math.round(n) === 0 ? 'Matches' : n > 0 ? `${usd(n)} more owed` : `${usd(-n)} credited back`)

const first = CHECKS.find((r) => r.addl > 0)
const full = CHECKS[CHECKS.length - 1]

export default {
  slug: 'additional-medicare-tax',
  category: 'Payroll Taxes',
  topic: 'tax',
  published: '2026-12-17',
  modified: '2026-12-17',
  readMins: 5,
  title: 'Additional Medicare Tax: The 0.9% on Your Paycheck (2026)',
  h1: 'Additional Medicare Tax: When the 0.9% Starts and What You Owe',
  description: `Employers withhold an extra 0.9% Medicare tax on wages over ${usd(WITHHOLD_AT)}, but what you owe depends on how you file. Paycheck figures and five household cases.`,
  sources: [
    { label: 'IRS: Questions and Answers for the Additional Medicare Tax', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/questions-and-answers-for-the-additional-medicare-tax' },
    { label: 'IRS Publication 15 (2026), section 9: Social Security and Medicare taxes', url: 'https://www.irs.gov/pub/irs-prior/p15--2026.pdf' },
  ],
  tool: {
    path: '/paycheck-calculator',
    label: 'Paycheck Calculator',
    title: 'See every tax on one check',
    desc: 'Federal, state, Social Security and Medicare, including the 0.9% surtax on high wages.',
    cta: 'Open the paycheck calculator →',
  },
  intro: [
    'The Additional Medicare Tax is an extra **0.9%** on wages, compensation and self-employment income above a threshold. It applies only to the amount over the line, and it is paid by the employee alone: Publication 15 states there is no employer share.',
    `There are two different thresholds. Your employer must start withholding once it has paid you more than ${usd(WITHHOLD_AT)} in the calendar year, no matter how you file. The tax you actually owe is figured on your return using your filing status, so the two amounts do not always match.`,
  ],
  sections: [
    {
      h2: 'Where the line sits by filing status',
      table: {
        headers: ['Filing status', 'Owe 0.9% on combined wages above'],
        rows: [
          ['Married filing jointly', usd(THRESHOLDS.mfj)],
          ['Married filing separately', usd(THRESHOLDS.mfs)],
          ['Single, head of household, qualifying surviving spouse', usd(THRESHOLDS.single)],
        ],
        note: 'Medicare wages and self-employment income are combined, and for a joint return both spouses\' amounts are added together.',
      },
    },
    {
      h2: `The paychecks where it starts, on ${usd(SALARY)}`,
      body: [
        `A ${usd(SALARY)} salary paid every two weeks is ${usd2(SALARY / 26)} a check. Two lines on the stub change in the second half of the year:`,
      ],
      table: {
        headers: ['Paycheck', 'Wages paid so far', 'Social Security (6.2%)', 'Medicare (1.45%)', 'Additional Medicare (0.9%)'],
        rows: CHECKS.map((r) => [`#${r.n}`, usd2(r.ytd), usd2(r.ss), usd2(r.medicare), usd2(r.addl)]),
        note: '2026 Social Security wage base $184,500. Federal and state income tax not shown.',
      },
      after: [
        `Social Security stops partway through check #16. The 0.9% starts on check #${first.n}, but only on the part of the year's wages above ${usd(WITHHOLD_AT)}, which is why that check shows ${usd2(first.addl)} and the next one ${usd2(full.addl)}.`,
      ],
    },
    {
      h2: 'When withholding and the tax do not match',
      body: [
        'Each employer looks only at what it pays you. Five households, each with wages only:',
      ],
      table: {
        headers: ['Household', 'Withheld by employers', 'Owed on the return', 'At filing'],
        rows: CASES.map((c) => [c.label, usd(c.withheld), usd(c.owed), gap(c.diff)]),
        note: 'Additional Medicare Tax only. Withholding starts above $200,000 from one employer in a year.',
      },
      list: [
        'A married couple cannot ask an employer to stop the 0.9% withholding because their joint income will stay under $250,000. The amount withheld is credited against the tax on their return.',
        'When no single employer pays more than $200,000 but the household total crosses the threshold, nothing is withheld. The IRS points to estimated tax payments or extra income tax withholding on Form W-4 to cover it.',
        'The tax and any amount withheld are reported on Form 8959, attached to your income tax return.',
      ],
    },
    {
      h2: 'Self-employment income counts too',
      body: [
        'For someone with both wages and self-employment income, the threshold for the self-employment part is reduced by the wages. A single filer with $130,000 of wages has $70,000 of room left before self-employment income is subject to the 0.9%. Our [self-employment tax calculator](/self-employment-tax-calculator) covers the regular 15.3% tax on that income, and [what is FICA tax](/guides/what-is-fica-tax) explains the base Social Security and Medicare lines.',
      ],
    },
  ],
  related: [
    { to: '/guides/what-is-fica-tax', label: 'What is FICA tax?' },
    { to: '/guides/employer-payroll-taxes', label: 'Employer payroll taxes in 2026' },
    { to: '/guides/supplemental-wages', label: 'Supplemental wages explained' },
    { to: '/paycheck-calculator', label: 'Paycheck calculator' },
  ],
}
