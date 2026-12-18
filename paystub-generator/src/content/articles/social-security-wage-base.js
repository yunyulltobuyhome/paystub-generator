import { BASE, MAX_TAX, BIWEEKLY, MONTHLY, TWO_JOBS } from './ssWageBase.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const usd2 = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

const b300 = BIWEEKLY.find((r) => r.salary === 300000)
const j = TWO_JOBS[1]

export default {
  slug: 'social-security-wage-base',
  category: 'Payroll Taxes',
  topic: 'tax',
  published: '2026-12-18',
  modified: '2026-12-18',
  readMins: 5,
  title: 'Social Security Wage Base 2026: When the 6.2% Stops',
  h1: 'The 2026 Social Security Wage Base and the Paycheck Where Tax Stops',
  description: `Social Security tax stops once 2026 wages reach ${usd(BASE)}, a maximum of ${usd(MAX_TAX)}. The paycheck where it ends, and the two-employer credit.`,
  sources: [
    { label: 'IRS Publication 15 (2026), section 9: Social Security and Medicare taxes (wage base $184,500)', url: 'https://www.irs.gov/pub/irs-prior/p15--2026.pdf' },
    { label: 'IRS Topic No. 608: Excess Social Security and RRTA tax withheld', url: 'https://www.irs.gov/taxtopics/tc608' },
  ],
  tool: {
    path: '/paycheck-calculator',
    label: 'Paycheck Calculator',
    title: 'Check a paycheck before and after',
    desc: 'See Social Security, Medicare and income tax on one check at your salary and pay frequency.',
    cta: 'Open the paycheck calculator →',
  },
  intro: [
    `Social Security tax is 6.2% of wages, but only up to a yearly limit called the wage base. For 2026 it is **${usd(BASE)}**, so the most an employee can owe for the year is ${usd2(MAX_TAX)}. Medicare has no such limit and keeps coming out of every check.`,
    'Once your wages from an employer reach the base, its Social Security withholding stops for the rest of the year and your take-home pay rises. In January the count starts over.',
  ],
  sections: [
    {
      h2: 'Which paycheck reaches the base',
      body: [
        'Paid every two weeks (26 checks):',
      ],
      table: {
        headers: ['Salary', 'Gross per check', 'Social Security per check', 'Check that reaches the base', 'Social Security on that check'],
        rows: BIWEEKLY.map((r) => [usd(r.salary), usd2(r.per), usd2(r.full), `#${r.n}`, usd2(r.partial)]),
        note: 'Even pay all year from one employer, no bonuses. After the check shown, the Social Security line is $0 until January.',
      },
    },
    {
      h2: 'The same salaries paid monthly',
      table: {
        headers: ['Salary', 'Gross per check', 'Social Security per check', 'Month that reaches the base', 'Social Security that month'],
        rows: MONTHLY.map((r) => [usd(r.salary), usd2(r.per), usd2(r.full), `#${r.n}`, usd2(r.partial)]),
        note: 'A salary of exactly $200,000 reaches the base in the final month, so only the December check shows a smaller amount.',
      },
      after: [
        `On a ${usd(b300.salary)} salary paid biweekly, every check after #${b300.n} is ${usd2(b300.full)} larger than before. A large bonus earlier in the year moves the cutoff forward.`,
      ],
    },
    {
      h2: 'Two employers can take too much',
      body: [
        'The limit applies to the employee for the whole year, but each employer withholds up to the base on its own wages. Changing jobs mid-year or holding two jobs can push total withholding over the maximum:',
      ],
      table: {
        headers: ['Wages from employer A', 'Wages from employer B', 'Social Security withheld', 'Maximum for 2026', 'Excess'],
        rows: TWO_JOBS.map((r) => [usd(r.a), usd(r.b), usd(r.withheld), usd(MAX_TAX), usd(r.excess)]),
        note: 'Employee share only. Each employer withholds 6.2% of its wages up to $184,500.',
      },
      after: [
        `In the middle row, ${usd(j.a + j.b)} of combined wages had ${usd(j.withheld)} withheld, ${usd(j.excess)} more than the 2026 maximum. Per IRS Topic 608, when the excess comes from having more than one employer, it may be claimed as a credit against income tax on the return. If a single employer withheld too much, the credit is generally not available, and that employer is expected to correct it. Married couples filing jointly figure any excess for each spouse separately.`,
      ],
    },
    {
      h2: 'What does not stop',
      list: [
        'Medicare at 1.45% continues on all wages, and the 0.9% [Additional Medicare Tax](/guides/additional-medicare-tax) starts above $200,000 from one employer.',
        'Federal and state income tax withholding are not affected by the wage base.',
        'Employers pay their own matching 6.2% up to the same base for each employee. Our guide to [employer payroll taxes](/guides/employer-payroll-taxes) shows the totals.',
      ],
    },
  ],
  related: [
    { to: '/guides/what-is-fica-tax', label: 'What is FICA tax?' },
    { to: '/guides/additional-medicare-tax', label: 'Additional Medicare Tax' },
    { to: '/guides/employer-payroll-taxes', label: 'Employer payroll taxes in 2026' },
    { to: '/guides/how-to-read-your-pay-stub', label: 'How to read your pay stub' },
  ],
}
