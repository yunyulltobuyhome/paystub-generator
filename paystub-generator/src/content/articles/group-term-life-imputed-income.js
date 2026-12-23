import { GRID, COVERAGES, PAY, SALARY, COVER, TOM, EXCLUDED } from './gtlScenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const usd2 = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

const older = PAY[PAY.length - 1]
const younger = PAY[0]

export default {
  slug: 'group-term-life-imputed-income',
  category: 'Benefits',
  topic: 'stub',
  published: '2026-12-23',
  modified: '2026-12-23',
  readMins: 5,
  title: 'Imputed Income for Group Life Insurance Over $50,000 (2026)',
  h1: 'Why "GTL" or "Imputed Income" Shows Up on Your Pay Stub',
  description: `Employer life insurance above ${usd(EXCLUDED)} adds taxable imputed income to your pay. At age 60 with ${usd(COVER)} of coverage it is ${usd(older.year)} a year. IRS table and examples.`,
  sources: [
    { label: 'IRS Publication 15-B (2026), Employer\'s Tax Guide to Fringe Benefits (Group-Term Life Insurance Coverage, Table 2-2)', url: 'https://www.irs.gov/pub/irs-pdf/p15b.pdf' },
  ],
  tool: {
    path: '/paycheck-checker',
    label: 'Paycheck Checker',
    title: 'Check your stub line by line',
    desc: 'Enter the amounts from your pay stub and see whether the taxes add up.',
    cta: 'Open the paycheck checker →',
  },
  intro: [
    'Many employers give workers life insurance worth a multiple of salary at no charge. Publication 15-B lets the cost of up to **$50,000 of coverage** stay out of your wages. The cost of coverage above that is treated as pay, even though you never receive it in cash.',
    'That amount is called imputed income. On a pay stub it often appears as a line like "GTL" or "Imputed Income" that raises taxable wages without changing the money deposited, other than the extra tax taken out.',
  ],
  sections: [
    {
      h2: 'How the amount is figured',
      body: [
        'Pub. 15-B sets out the steps. Take the coverage above $50,000, rounded to the nearest $100, and count it in thousands. Multiply by the monthly cost for your age from the IRS table, then by the number of months covered. Subtract anything you paid toward the insurance with after-tax money.',
        'Age is your age on the last day of the tax year, so a birthday late in the year can move you into the next band for the whole year.',
      ],
      table: {
        headers: ['Age', 'Monthly cost per $1,000'],
        rows: GRID.map((g) => [g.band, usd2(g.r)]),
        note: 'Selected rows of Pub. 15-B (2026) Table 2-2. The table runs from $0.05 under age 25 to $2.06 at 70 and older.',
      },
      after: [
        `Pub. 15-B's own example, $200,000 of coverage at age 45 with $100 a year paid by the employee, comes to ${usd(TOM)}. Our calculation reproduces that figure.`,
      ],
    },
    {
      h2: 'Yearly imputed income by age and coverage',
      table: {
        headers: ['Age', ...COVERAGES.map((c) => usd(c) + ' coverage')],
        rows: GRID.map((g) => [g.band, ...g.amounts.map(usd)]),
        note: 'Full year of coverage, employee pays nothing toward the cost.',
      },
      after: [
        'The cost climbs steeply with age. The same $250,000 policy that adds a few hundred dollars of wages in your 30s or 40s adds well over a thousand in your 60s.',
      ],
    },
    {
      h2: 'What it costs in tax',
      body: [
        'Pub. 15-B says the amount is subject to Social Security and Medicare tax, and the employer may choose whether to withhold federal income tax on it. Either way it is counted in your income for the year.',
      ],
      table: {
        headers: ['Age', 'Imputed income per year', 'Per biweekly check', 'Social Security and Medicare', 'Federal income tax', 'Total extra tax'],
        rows: PAY.map((p) => [p.band, usd(p.year), usd2(p.perCheck), usd2(p.fica), usd2(p.incomeTax), usd2(p.total)]),
        note: `Single filer earning ${usd(SALARY)} with employer coverage of ${usd(COVER)} (2x salary), 2026, standard deduction. Income tax is the difference the extra wages make on the return. State tax not included.`,
      },
      after: [
        `For a worker in the ${younger.band} band, the yearly tax cost is about ${usd(younger.total)}. In the ${older.band} band it is about ${usd(older.total)}. This is also why taxable wages on the stub can be higher than salary.`,
      ],
    },
    {
      h2: 'Where it lands on your W-2',
      list: [
        'The taxable cost is included in boxes 1, 3 and 5 of Form W-2.',
        'It is also shown separately in box 12 with code C.',
        'Coverage on a spouse or dependent is not group-term life coverage under these rules, though Pub. 15-B says its cost may be excludable as a de minimis benefit.',
        'Policies that pay only accidental death benefits, such as travel insurance, are not group-term life insurance for this exclusion.',
      ],
      after: [
        'Other benefits change the stub in the opposite direction by lowering taxable wages; see our guides to [dependent care FSAs](/guides/dependent-care-fsa) and [HSA payroll deductions](/guides/hsa-paycheck).',
      ],
    },
  ],
  related: [
    { to: '/paycheck-checker', label: 'Paycheck checker' },
    { to: '/guides/dependent-care-fsa', label: 'Dependent care FSA limit 2026' },
    { to: '/guides/what-is-fica-tax', label: 'What is FICA tax?' },
    { to: '/paycheck-calculator', label: 'Paycheck calculator' },
  ],
}
