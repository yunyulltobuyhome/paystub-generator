import { ROWS, OWNER_ROWS, CAP } from './eduAssistScenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const usd2 = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const LABEL = { single: 'Single', head: 'Head of household', married: 'Married filing jointly' }

const over = ROWS.find((r) => r.taxable > 0)
const loan = ROWS[0]

export default {
  slug: 'educational-assistance-5250',
  category: 'Benefits',
  topic: 'pay',
  published: '2026-12-31',
  modified: '2026-12-31',
  readMins: 5,
  title: 'Employer Tuition and Student Loan Help: The $5,250 Tax-Free Limit',
  h1: 'Tuition Assistance and Student Loan Repayment: What Is Tax-Free on Your Paycheck',
  description: `Employers can pay up to ${usd(CAP)} a year of tuition or student loans tax-free in 2026. On a $62,000 salary that is worth about ${usd(ROWS[1].saved)} in federal tax and FICA.`,
  sources: [
    { label: 'IRS Publication 15-B (2026), Educational Assistance and Table 2-1', url: 'https://www.irs.gov/pub/irs-pdf/p15b.pdf' },
    { label: 'IRS Rev. Proc. 2025-32, section 2.09 (permanent student loan rule; inflation adjustment after 2026)', url: 'https://www.irs.gov/pub/irs-drop/rp-25-32.pdf' },
    { label: 'IRS General Instructions for Forms W-2 and W-3 (2026), Educational assistance programs', url: 'https://www.irs.gov/pub/irs-pdf/iw2w3.pdf' },
  ],
  tool: {
    path: '/paycheck-calculator',
    label: 'Paycheck Calculator',
    title: 'Check take-home pay',
    desc: 'See federal, FICA and state tax on a paycheck, including any taxable benefit amounts.',
    cta: 'Open the paycheck calculator →',
  },
  intro: [
    `Under section 127, an employer can pay up to **${usd(CAP)} a year** of an employee's education costs without it counting as wages. Table 2-1 in Publication 15-B lists the benefit as exempt, up to that amount, from income tax withholding, Social Security and Medicare, and federal unemployment tax.`,
    'Since 2020 the same limit has also covered employer payments on an employee\'s student loans. That part was temporary, but the 2025 tax law made it permanent for payments after 2025, and Rev. Proc. 2025-32 says the $5,250 cap will be adjusted for inflation for years beginning after 2026.',
  ],
  sections: [
    {
      h2: 'What the $5,250 can pay for',
      list: [
        'Tuition, fees, books, supplies and equipment, for undergraduate or graduate courses.',
        'Principal or interest on a qualified education loan the employee took out for their own education, paid to the employee or straight to the lender.',
        'Not covered: tools or supplies (other than textbooks) the employee keeps after the course, lodging, meals, transportation, or courses involving sports, games or hobbies unless they relate to the business or are part of a degree program.',
      ],
      after: [
        'The employee has to be able to show the employer that the money went to qualifying expenses.',
      ],
    },
    {
      h2: 'The plan has to meet four tests',
      list: [
        'It is a separate written plan for employees only, and it does not favor highly compensated employees (for 2026, a 5% owner or someone paid more than $160,000 in the prior year).',
        'No more than 5% of the year\'s benefits go to more-than-5% owners and their families.',
        'Employees cannot choose cash or other taxable pay instead of the assistance.',
        'Eligible employees get reasonable notice of the program.',
      ],
      after: [
        'Without such a plan, or for any amount over the limit, the payment is taxable wages unless it qualifies as a working condition benefit, meaning the employee could have deducted it as a business expense had they paid it.',
      ],
    },
    {
      h2: 'Federal tax on the same money, inside and outside the plan',
      table: {
        headers: ['Use', 'W-4 filing status', 'Salary', 'Employer pays', 'Tax-free', 'Taxable', 'Tax if all of it were wages', 'Tax under the plan'],
        rows: ROWS.map((r) => [r.label, LABEL[r.status], usd(r.wages), usd(r.paid), usd(r.excluded), usd(r.taxable), usd2(r.taxAll), usd2(r.taxOver)]),
        note: 'Federal income tax (2026 brackets, standard deduction, wages only) plus 7.65% Social Security and Medicare on any taxable part. State tax not included.',
      },
      after: [
        `Paying ${usd(loan.paid)} of student loans through the plan avoids ${usd2(loan.taxAll)} of federal tax that would apply if the same money came as a raise. In the ${usd(over.paid)} tuition row, the ${usd(over.taxable)} above the limit is added to wages and taxed like pay, unless it qualifies as a working condition benefit.`,
      ],
    },
    {
      h2: 'Small companies and owners',
      body: [
        'Pub. 15-B gives a formula for the 5% owner limit: an owner can receive the total paid to everyone else times 5.263158%, rounded down to the cent, up to $5,250.',
      ],
      table: {
        headers: ['Other employees receiving the full amount', 'Assistance to them', 'Most the owner can receive'],
        rows: OWNER_ROWS.map((r) => [r.n, usd(r.others), usd2(r.owner)]),
      },
      after: [
        'If the owners are the only employees, they cannot receive section 127 assistance at all, because of the 5% limit.',
        'On the W-2, the excluded amount is left out of boxes 1, 3 and 5. For other benefits that are taxed, see our [taxable fringe benefits guide](/guides/taxable-fringe-benefits), and for pre-tax transit and parking, the [commuter benefits guide](/guides/commuter-benefits-paycheck). Adoption assistance works differently: it is free of income tax but not FICA; see [employer adoption assistance](/guides/adoption-assistance-paycheck).',
      ],
    },
  ],
  related: [
    { to: '/paycheck-calculator', label: 'Paycheck calculator' },
    { to: '/guides/taxable-fringe-benefits', label: 'Taxable fringe benefits' },
    { to: '/guides/commuter-benefits-paycheck', label: 'Commuter benefits' },
    { to: '/guides/trump-account-employer-contribution', label: 'Trump account employer contributions' },
  ],
}
