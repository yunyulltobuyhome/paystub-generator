import { ROWS, LIMIT, OLD_LIMIT, MFS_LIMIT } from './dcapScenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const usd2 = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const LABEL = { head: 'Head of household', married: 'Married filing jointly' }

const ex = ROWS.find((r) => r.status === 'head' && r.salary === 70000 && r.yearly === LIMIT)

export default {
  slug: 'dependent-care-fsa',
  category: 'Benefits',
  topic: 'pay',
  published: '2026-12-21',
  modified: '2026-12-21',
  readMins: 5,
  title: 'Dependent Care FSA Limit Rises to $7,500 in 2026: Paycheck Impact',
  h1: 'The 2026 Dependent Care FSA: $7,500 Limit and What It Saves per Check',
  description: `The dependent care FSA limit rose from ${usd(OLD_LIMIT)} to ${usd(LIMIT)} for 2026. Contributions skip income tax and FICA. Per-check cost and yearly tax savings by income.`,
  sources: [
    { label: 'IRS Publication 15-B (2026), Employer\'s Tax Guide to Fringe Benefits (Dependent Care Assistance)', url: 'https://www.irs.gov/pub/irs-pdf/p15b.pdf' },
    { label: 'IRS Publication 503, Child and Dependent Care Expenses', url: 'https://www.irs.gov/pub/irs-pdf/p503.pdf' },
    { label: 'IRS Publication 15-T (2026), Percentage Method tables', url: 'https://www.irs.gov/pub/irs-prior/p15t--2026.pdf' },
  ],
  tool: {
    path: '/paycheck-calculator',
    label: 'Paycheck Calculator',
    title: 'Add your deductions',
    desc: 'Enter your salary and pre-tax deductions to see one paycheck before and after.',
    cta: 'Open the paycheck calculator →',
  },
  intro: [
    `A dependent care flexible spending account lets you pay for child or dependent care with money taken out of your pay before tax. IRS Publication 15-B notes that for 2026 the yearly limit was raised from ${usd(OLD_LIMIT)} to **${usd(LIMIT)}**, or from $2,500 to ${usd(MFS_LIMIT)} for married people filing separately.`,
    'Up to the limit, these benefits are exempt from federal income tax withholding, Social Security, Medicare and federal unemployment tax. That makes each dollar cheaper than its face value on your paycheck.',
  ],
  sections: [
    {
      h2: 'Per-check cost at the old and new limits',
      table: {
        headers: ['W-4 filing status', 'Salary', 'Yearly election', 'Per biweekly check', 'Take-home drops by', 'Federal tax saved for the year'],
        rows: ROWS.map((r) => [LABEL[r.status], usd(r.salary), usd(r.yearly), usd2(r.perCheck), usd2(r.cost), usd(r.taxSavedYear)]),
        note: 'One earner, paid every two weeks, 2026 W-4 with no other entries. Federal withholding from Pub. 15-T (2026); Social Security and Medicare at 7.65%. State tax not included. Tax saved is federal income tax withholding plus FICA not taken out.',
      },
      after: [
        `For a head of household on ${usd(ex.salary)}, electing the full ${usd(LIMIT)} puts ${usd2(ex.perCheck)} into the account each payday while take-home falls by ${usd2(ex.cost)}. The difference, about ${usd(ex.taxSavedYear)} for the year, is tax that is not withheld.`,
      ],
    },
    {
      h2: 'Limits on the exclusion',
      list: [
        `The exclusion cannot be more than the earned income of the employee or, if married, the spouse with the lower earned income. Pub. 503 has special rules for a spouse who is a student or unable to care for themselves.`,
        'A highly compensated employee, for 2026 someone who was a 5% owner or earned more than $160,000 in the preceding year, may not get the exclusion if the employer\'s plan favors highly compensated employees.',
        'Care has to be for a qualifying person, such as your child under age 13, so that you can work.',
        'The employer reports the benefits in box 10 of Form W-2, and any amount that cannot be excluded is added to wages in boxes 1, 3 and 5. Employer life insurance works the other way: coverage over $50,000 adds [imputed income](/guides/group-term-life-imputed-income) to taxable wages.',
      ],
    },
    {
      h2: 'Interaction with the dependent care credit',
      body: [
        'The same expenses cannot be counted twice. Pub. 503 explains that receiving dependent care benefits, including pre-tax contributions to a dependent care FSA, can reduce the dollar limit used for the child and dependent care credit on your return. Amounts excluded under the plan also cannot be used for a medical expense deduction.',
        'Other pre-tax accounts follow their own rules. Our guides to [HSA payroll deductions](/guides/hsa-paycheck) and [401(k) contributions](/guides/401k-paycheck) show how each one changes a paycheck.',
      ],
    },
  ],
  related: [
    { to: '/guides/hsa-paycheck', label: 'HSA payroll deductions' },
    { to: '/guides/401k-paycheck', label: 'How much a 401(k) lowers your paycheck' },
    { to: '/guides/child-tax-credit-w4', label: 'Dependents on the W-4' },
    { to: '/guides/how-to-read-your-pay-stub', label: 'How to read your pay stub' },
  ],
}
