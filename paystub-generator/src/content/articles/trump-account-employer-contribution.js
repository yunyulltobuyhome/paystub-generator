import { TAX_ROWS, SPLIT_ROWS, EMPLOYER_CAP, ACCOUNT_CAP, PILOT } from './trumpAccountScenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const LABEL = { single: 'Single', head: 'Head of household', married: 'Married filing jointly' }

const hi = TAX_ROWS.find((r) => r.rate > 0.2)

export default {
  slug: 'trump-account-employer-contribution',
  category: 'Benefits',
  topic: 'pay',
  published: '2026-12-30',
  modified: '2026-12-30',
  readMins: 5,
  title: 'Trump Account Employer Contributions: The $2,500 Limit and W-2 Code TA',
  h1: 'When Your Employer Pays Into a Trump Account: Limits, Taxes and Your W-2',
  description: `Employers can put up to ${usd(EMPLOYER_CAP)} a year into Trump accounts for an employee's children, excluded from income. Worth ${usd(TAX_ROWS[0].tax)} to ${usd(hi.tax)} in federal tax. W-2 code TA.`,
  sources: [
    { label: 'IRS Notice 2025-68, Trump accounts (section I, section 128 employer contributions)', url: 'https://www.irs.gov/pub/irs-drop/n-25-68.pdf' },
    { label: 'IRS General Instructions for Forms W-2 and W-3 (2026), box 12 code TA', url: 'https://www.irs.gov/pub/irs-pdf/iw2w3.pdf' },
    { label: 'IRS, Trump Accounts', url: 'https://www.irs.gov/trumpaccounts' },
  ],
  tool: {
    path: '/paycheck-calculator',
    label: 'Paycheck Calculator',
    title: 'See your take-home pay',
    desc: 'Federal, FICA and state tax on one paycheck, with pre-tax deductions.',
    cta: 'Open the paycheck calculator →',
  },
  intro: [
    'A Trump account is a new type of traditional IRA for a child under 18, created by the 2025 tax law. Besides family members and a one-time government deposit, an employer can contribute, and up to $2,500 a year of that employer money is left out of the employee\'s taxable income.',
    'Contributions could start on July 4, 2026, so 2026 W-2s are the first to report them, in box 12 with the new code **TA**.',
  ],
  sections: [
    {
      h2: 'The employer rule in four points',
      list: [
        `**${usd(EMPLOYER_CAP)} per employee, not per child.** Notice 2025-68 says the excludable amount is a per-employee limit: an employee with two or more children who have accounts can receive no more than ${usd(EMPLOYER_CAP)} in total from the employer program for 2026. The amount is indexed for inflation after 2027.`,
        '**A written plan is required.** The contribution must come through a separate written Trump account contribution program, with rules similar to those for dependent care assistance programs on discrimination, eligibility, notice and statements.',
        '**Salary reduction works only for a dependent\'s account.** The notice says a program can be offered through a cafeteria plan by salary reduction when the money goes to the account of the employee\'s dependent, but not to an account owned by the employee.',
        '**The employer tells the trustee.** Each contribution must be identified to the account trustee as a section 128 employer contribution.',
      ],
    },
    {
      h2: 'What the exclusion is worth in federal income tax',
      body: [
        `The site's tax engine compares two cases: the employer puts ${usd(EMPLOYER_CAP)} into a child's account, or pays the same amount as extra taxable wages.`,
      ],
      table: {
        headers: ['W-4 filing status', 'Wages', `Federal income tax on ${usd(EMPLOYER_CAP)} paid as wages`, 'Tax on the same amount through the program'],
        rows: TAX_ROWS.map((r) => [LABEL[r.status], usd(r.wages), usd(r.tax), '$0']),
        note: '2026 federal brackets and standard deduction, wages only. State income tax and Social Security and Medicare are not included.',
      },
      after: [
        'The money in the account is not take-home pay. It stays invested for the child, and during the growth period, which ends before January 1 of the year the child turns 18, distributions are generally not allowed. After that, the account follows traditional IRA rules, which can include a 10% additional tax on early distributions unless an exception applies.',
        'The sources here cover the income tax exclusion only. For how Social Security and Medicare apply, check the payroll provider or the plan document. Our [paycheck calculator](/paycheck-calculator) shows how other pre-tax deductions change take-home pay.',
      ],
    },
    {
      h2: `Sharing the ${usd(ACCOUNT_CAP)} account limit`,
      body: [
        `Employer contributions and contributions from other sources, such as parents or relatives, share an aggregate limit of ${usd(ACCOUNT_CAP)} a year per account during the growth period. The ${usd(PILOT)} government pilot contribution, for U.S. citizen children born from 2025 through 2028, does not count toward that limit.`,
      ],
      table: {
        headers: ['Children with accounts', 'Employer total for the employee', 'Employer amount per child (split evenly)', 'Room left per child for family contributions'],
        rows: SPLIT_ROWS.map((r) => [r.kids, usd(r.employerTotal), usd(r.perKidEmployer), usd(r.roomPerKid)]),
        note: `Assumes the employer program would otherwise give each child at least the per-child amount shown and divides the ${usd(EMPLOYER_CAP)} evenly. A plan may allocate it differently.`,
      },
    },
    {
      h2: 'How it appears on the W-2',
      body: [
        'The W-2 instructions add box 12 code TA for employer contributions paid to a Trump account of an employee or an employee\'s dependent under a section 128 program. Box 12 entries explain amounts rather than add to them, and our [W-2 box 12 codes guide](/guides/w2-box-12-codes) shows where TA sits next to the other new 2026 codes.',
        'A parent who wants the account opened or the $1,000 pilot deposit elects it with Form 4547, which the IRS says can be submitted through the Trump Accounts app, the program website or an IRS online account. For accounts Treasury opened automatically, the IRS says Form 4547 is not needed to open the account, but the $1,000 still has to be elected.',
      ],
    },
  ],
  related: [
    { to: '/paycheck-calculator', label: 'Paycheck calculator' },
    { to: '/guides/w2-box-12-codes', label: 'W-2 box 12 codes explained' },
    { to: '/guides/dependent-care-fsa', label: 'Dependent care FSA limit' },
    { to: '/guides/taxable-fringe-benefits', label: 'Taxable fringe benefits' },
  ],
}
