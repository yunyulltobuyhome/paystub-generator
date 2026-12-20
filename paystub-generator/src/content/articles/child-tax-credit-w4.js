import { HEAD, MARRIED, MIXED, CHILD, OTHER } from './ctcScenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const usd2 = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

const capped = HEAD.find((r) => r.salary === 60000 && r.kids === 3)

export default {
  slug: 'child-tax-credit-w4',
  category: 'Withholding',
  topic: 'tax',
  published: '2026-12-20',
  modified: '2026-12-20',
  readMins: 5,
  title: 'Dependents on the W-4: How Step 3 Changes Your Paycheck (2026)',
  h1: 'Claiming Children on the 2026 W-4: Step 3 by the Numbers',
  description: `Each child under 17 entered in W-4 Step 3 cuts federal withholding by ${usd(CHILD)} a year, ${usd2(CHILD / 26)} per biweekly check. Tables by income and family size.`,
  sources: [
    { label: 'IRS Form W-4 (2026), Step 3 and instructions', url: 'https://www.irs.gov/pub/irs-pdf/fw4.pdf' },
    { label: 'IRS Publication 15-T (2026), Worksheet 1A and Percentage Method tables', url: 'https://www.irs.gov/pub/irs-prior/p15t--2026.pdf' },
  ],
  tool: {
    path: '/w4-withholding-calculator',
    label: 'W-4 Withholding Calculator',
    title: 'Try your own Step 3 amount',
    desc: 'Enter your pay, filing status and dependents to see the federal withholding on each check.',
    cta: 'Open the W-4 calculator →',
  },
  intro: [
    `Step 3 of Form W-4 is where dependents go. For 2026 the form uses **${usd(CHILD)} for each qualifying child under 17** and ${usd(OTHER)} for each other dependent, such as an older child or a qualifying relative, if total income will be $200,000 or less ($400,000 married filing jointly).`,
    'The employer subtracts that dollar amount from the year\'s withholding, spread evenly across your paychecks. It works as a credit, not a deduction, so the effect per child is the same whatever your tax bracket, until withholding reaches zero.',
  ],
  sections: [
    {
      h2: 'Head of household with children',
      table: {
        headers: ['Salary', 'Children under 17', 'Withholding per check, Step 3 blank', 'With Step 3', 'Less per check', 'Step 3 amount not used'],
        rows: HEAD.map((r) => [usd(r.salary), String(r.kids), usd2(r.base), usd2(r.withS3), usd2(r.perCheck), r.unused ? usd(r.unused) : 'None']),
        note: 'Head of household on the W-4, paid biweekly, no other W-4 entries. Pub. 15-T (2026) Worksheet 1A: Step 3 is divided by 26 and subtracted from each check, but withholding cannot go below $0.',
      },
      after: [
        `When the Step 3 amount is larger than the year's withholding, the paycheck simply stops at $0 federal income tax. At ${usd(capped.salary)} with three children, ${usd(capped.unused)} of the Step 3 figure has nothing left to reduce. What happens to the credit itself is settled on the tax return under the credit rules, not by the W-4.`,
      ],
    },
    {
      h2: 'Married filing jointly',
      table: {
        headers: ['Household salary (one job)', 'Children under 17', 'Step 3 blank', 'With Step 3', 'Less for the year'],
        rows: MARRIED.map((r) => [usd(r.salary), String(r.kids), usd2(r.base), usd2(r.withS3), usd(r.year)]),
        note: 'Married filing jointly, one earner, paid biweekly.',
      },
      after: [
        `A family with one child and one other dependent enters ${usd(MIXED.step3)} in Step 3. On ${usd(MIXED.salary)}, that lowers withholding by ${usd2(MIXED.perCheck)} a check.`,
      ],
    },
    {
      h2: 'Who counts for Step 3',
      list: [
        'A qualifying child must be under 17 on December 31, generally live with you more than half the year, be your dependent and have the required Social Security number.',
        'Dependents who do not qualify for the child amount, such as an older child or a qualifying relative, can count as other dependents at $500 each.',
        'Other credits you expect, such as education credits, can be added to the Step 3 total.',
        'With two jobs, or two working spouses, enter Step 3 on one W-4 only, ideally for the highest-paying job. Entering the children on both W-4s counts them twice.',
        'Pub. 501 has the full dependency rules, and our [2026 W-4 guide](/guides/w4-2026) covers the other steps.',
      ],
    },
  ],
  related: [
    { to: '/guides/w4-2026', label: 'How to fill out the 2026 W-4' },
    { to: '/w4-withholding-calculator', label: 'W-4 withholding calculator' },
    { to: '/guides/why-is-federal-withholding-so-low', label: 'Why federal withholding is low' },
    { to: '/guides/tax-refund-from-paycheck', label: 'Estimate your refund from a pay stub' },
  ],
}
