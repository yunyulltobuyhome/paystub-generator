import { ROWS, ELECTIONS, LIMIT, CARRYOVER } from './healthFsaScenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const usd2 = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const pct = (n) => (n * 100).toFixed(2).replace(/\.?0+$/, '') + '%'
const LABEL = { single: 'Single', married: 'Married filing jointly' }

const ex = ROWS.find((r) => r.status === 'single' && r.salary === 75000)

export default {
  slug: 'health-fsa-paycheck',
  category: 'Benefits',
  topic: 'pay',
  published: '2026-12-25',
  modified: '2026-12-25',
  readMins: 5,
  title: 'Health FSA Limit 2026 ($3,400): What It Does to Your Paycheck',
  h1: 'The $3,400 Health FSA: Per-Check Cost, Tax Saved and the $680 Carryover',
  description: `The 2026 health FSA limit is ${usd(LIMIT)}, with up to ${usd(CARRYOVER)} carryover if your plan allows. At ${usd(ex.salary)}, a full election lowers take-home ${usd2(ex.cost)} a check, not ${usd2(ex.perCheck)}.`,
  sources: [
    { label: 'IRS Rev. Proc. 2025-32, section 3.15 (Cafeteria Plans: 2026 health FSA limit and carryover)', url: 'https://www.irs.gov/pub/irs-drop/rp-25-32.pdf' },
    { label: 'IRS Publication 15-B (2026), Employer\'s Tax Guide to Fringe Benefits (Cafeteria Plans, Table 2-1)', url: 'https://www.irs.gov/pub/irs-pdf/p15b.pdf' },
    { label: 'IRS Publication 15-T (2026), Percentage Method tables', url: 'https://www.irs.gov/pub/irs-prior/p15t--2026.pdf' },
  ],
  tool: {
    path: '/paycheck-calculator',
    label: 'Paycheck Calculator',
    title: 'Try your own election',
    desc: 'Enter your salary and pre-tax deductions to compare one paycheck with and without the FSA.',
    cta: 'Open the paycheck calculator →',
  },
  intro: [
    `A health flexible spending arrangement (FSA) lets you set aside part of each paycheck before tax for medical costs such as copays, deductibles and prescriptions. For plan years beginning in 2026, IRS Rev. Proc. 2025-32 caps salary reduction contributions at **${usd(LIMIT)}**.`,
    'A health FSA is offered through a cafeteria plan. Publication 15-B lists accident and health benefits as exempt from federal income tax withholding, Social Security and Medicare, so the money you put in skips those taxes.',
  ],
  sections: [
    {
      h2: 'Full election, four salaries',
      table: {
        headers: ['W-4 filing status', 'Salary', 'Into the FSA per check', 'Take-home drops by', 'Federal tax saved for the year', 'Saved per FSA dollar'],
        rows: ROWS.map((r) => [LABEL[r.status], usd(r.salary), usd2(r.perCheck), usd2(r.cost), usd(r.saved), pct(r.savedPct)]),
        note: `${usd(LIMIT)} election, paid every two weeks (26 checks), 2026 W-4 with no other entries. Withholding from Pub. 15-T (2026); Social Security and Medicare at 7.65%. State tax not included.`,
      },
      after: [
        `For a single filer at ${usd(ex.salary)}, ${usd2(ex.perCheck)} goes into the FSA each payday but take-home falls by only ${usd2(ex.cost)}. The difference adds up to about ${usd(ex.saved)} of federal tax for the year. The saving per dollar follows your withholding bracket plus 7.65%.`,
      ],
    },
    {
      h2: 'Smaller elections save proportionally',
      table: {
        headers: ['Yearly election', 'Per check', 'Take-home drops by', 'Tax saved for the year'],
        rows: ELECTIONS.map((r) => [usd(r.yearly), usd2(r.perCheck), usd2(r.cost), usd(r.saved)]),
        note: `Single, ${usd(75000)} salary, biweekly, 2026.`,
      },
    },
    {
      h2: 'Unspent money and the carryover',
      body: [
        `Health FSAs follow a use-or-lose rule. Pub. 15-B notes that, instead of a grace period, an employer may amend its plan to let unused contributions carry over to the next plan year. Rev. Proc. 2025-32 sets the 2026 maximum carryover at **${usd(CARRYOVER)}**. Whether your plan offers a carryover, a grace period or neither is up to the employer, so the plan documents decide.`,
        `In plain arithmetic, the tax saved works as a cushion. In the ${usd(ex.salary)} example, the full election saves about ${usd(ex.saved)}; an unspent balance smaller than that, with no carryover, still leaves the employee ahead of not enrolling, while a larger forfeit does not.`,
      ],
    },
    {
      h2: 'Rules the employer has to follow',
      list: [
        `Pub. 15-B says a cafeteria plan may not let an employee elect more than ${usd(LIMIT)} of salary reduction for a health FSA in 2026, and a plan that does not enforce the limit loses its cafeteria plan status.`,
        'If the plan favors highly compensated employees, the value of taxable benefits they could have chosen is added to their wages.',
        'The limit applies to your own salary reductions. A dependent care FSA is a separate account with its own limit; see our [dependent care FSA guide](/guides/dependent-care-fsa).',
      ],
      after: [
        'An HSA works differently: the money stays yours from year to year. Our [HSA paycheck guide](/guides/hsa-paycheck) runs the same kind of numbers.',
      ],
    },
  ],
  related: [
    { to: '/paycheck-calculator', label: 'Paycheck calculator' },
    { to: '/guides/hsa-paycheck', label: 'HSA payroll deductions' },
    { to: '/guides/dependent-care-fsa', label: 'Dependent care FSA limit 2026' },
    { to: '/guides/401k-paycheck', label: 'How a 401(k) changes your paycheck' },
  ],
}
