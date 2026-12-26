import { ROWS, ROWS_PAID, THRESHOLD, FUTA_BASE } from './nannyScenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')

const mid = ROWS.find((r) => r.wages === 26000)
const midPaid = ROWS_PAID.find((r) => r.wages === 26000)

export default {
  slug: 'nanny-tax-household-employee',
  category: 'Payroll',
  topic: 'tax',
  published: '2026-12-26',
  modified: '2026-12-26',
  readMins: 6,
  title: 'Nanny Tax 2027: The $3,100 Threshold and What It Costs',
  h1: 'Paying a Nanny or Housekeeper in 2027: When the Nanny Tax Applies',
  description: `In 2027, paying one household worker ${usd(THRESHOLD)} or more in cash wages triggers Social Security and Medicare. A ${usd(mid.weekly)}-a-week nanny costs about ${usd(mid.cost)} a year.`,
  sources: [
    { label: 'IRS Publication 926 (2027), Household Employer\'s Tax Guide', url: 'https://www.irs.gov/pub/irs-pdf/p926.pdf' },
    { label: 'IRS Publication 15 (2026), Employer\'s Tax Guide (household employers paying the employee share)', url: 'https://www.irs.gov/pub/irs-pdf/p15.pdf' },
  ],
  tool: {
    path: '/employee-cost-calculator',
    label: 'Employee Cost Calculator',
    title: 'Total cost of a hire',
    desc: 'Add employer payroll taxes to a wage to see what one employee really costs.',
    cta: 'Open the employee cost calculator →',
  },
  intro: [
    'If you pay someone to work in or around your home, such as a nanny, housekeeper or caregiver, and you control how the work is done, that person may be your household employee. Publication 926 explains when that makes you responsible for employment taxes, often called the nanny tax.',
    `For 2027, the key number is **${usd(THRESHOLD)}**. Once you pay one household employee that much or more in cash wages during the year, Social Security and Medicare taxes apply to all of their cash wages.`,
  ],
  sections: [
    {
      h2: 'Two separate tests',
      list: [
        `**Social Security and Medicare:** cash wages of ${usd(THRESHOLD)} or more to any one household employee in 2027. The tax is 15.3%: 7.65% from the employee and 7.65% from you.`,
        `**Federal unemployment (FUTA):** total cash wages of $1,000 or more to household employees in any calendar quarter of 2026 or 2027. FUTA is 6% of the first ${usd(FUTA_BASE)} per employee, but a credit of up to 5.4% for state unemployment contributions can bring it to 0.6%.`,
        'Federal income tax withholding is not required. Pub. 926 says to withhold it only if the employee asks and you agree.',
      ],
      after: [
        'Cash wages include checks, money orders and gift cards, but not the value of food, lodging or other noncash items. Wages paid to your spouse, your child under 21, your parent (with an exception) or a worker under 18 whose main job is not household work are not counted for Social Security and Medicare.',
      ],
    },
    {
      h2: 'What a year of household pay costs',
      table: {
        headers: ['Weekly pay', 'Cash wages for 2027', 'Employee share withheld', 'Your share', 'FUTA (after credit)', 'Your total cost', 'Worker takes home'],
        rows: ROWS.map((r) => [usd(r.weekly), usd(r.wages), usd(r.employeeShare), usd(r.employerShare), usd(r.futa), usd(r.cost), usd(r.takeHome)]),
        note: 'One employee, 52 equal weekly payments, 2027 rates from Pub. 926. FUTA assumes the full 5.4% state credit. No federal income tax withholding. State unemployment and other state taxes not included.',
      },
      after: [
        `At ${usd(mid.weekly)} a week, you withhold ${usd(mid.employeeShare)} from the worker over the year, pay ${usd(mid.employerShare)} as your matching share and about ${usd(mid.futa)} of FUTA. Below ${usd(THRESHOLD)} for the year, as in the first row, Social Security and Medicare do not apply.`,
      ],
    },
    {
      h2: 'Covering the worker\'s share yourself',
      body: [
        'Pub. 926 lets you pay the employee\'s 7.65% instead of withholding it. Pub. 15 notes that the amount you pay this way is additional income to the worker, reported in box 1 of Form W-2, but it is not counted as Social Security or Medicare wages.',
      ],
      table: {
        headers: ['Weekly pay', 'Your total cost', 'Worker takes home (before income tax)'],
        rows: ROWS_PAID.map((r) => [usd(r.weekly), usd(r.cost), usd(r.takeHome)]),
      },
      after: [
        `At ${usd(midPaid.weekly)} a week, paying the worker's share raises your yearly cost from ${usd(mid.cost)} to ${usd(midPaid.cost)}, and the worker keeps the full ${usd(midPaid.wages)}.`,
      ],
    },
    {
      h2: 'Paperwork and paying the tax',
      list: [
        'You report household employment taxes on Schedule H, attached to your 2027 Form 1040, due with your return in 2028.',
        'File a Form W-2 for each household employee with Social Security and Medicare wages of $3,100 or more, or from whom you withheld income tax. Give it to the employee and send it to the SSA by January 31, 2028.',
        'Pub. 926 lists ways to cover the tax during the year so it is not all due at filing: more withholding from your own job, more from a pension, or estimated tax payments. Our [estimated tax guide](/guides/estimated-tax-side-gig) and [W-4 guide](/guides/w4-2026) cover both routes.',
        'You may also owe state unemployment tax or other state employment taxes; Pub. 926 points to your state agency.',
      ],
    },
  ],
  related: [
    { to: '/employee-cost-calculator', label: 'Employee cost calculator' },
    { to: '/guides/employer-payroll-taxes', label: 'How much employers pay in payroll taxes' },
    { to: '/guides/dependent-care-fsa', label: 'Dependent care FSA limit 2026' },
    { to: '/guides/estimated-tax-side-gig', label: 'Estimated tax on a side gig' },
  ],
}
