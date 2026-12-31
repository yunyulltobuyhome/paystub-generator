import { ROWS, OVER_ROWS, LIMIT_2026, LIMIT_2027, DE_MINIMIS_TRANSIT } from './commuterScenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const LABEL = { single: 'Single', head: 'Head of household', married: 'Married filing jointly' }

const top = ROWS[ROWS.length - 1]

export default {
  slug: 'commuter-benefits-paycheck',
  category: 'Benefits',
  topic: 'pay',
  published: '2026-12-31',
  modified: '2026-12-31',
  readMins: 5,
  title: `Commuter Benefits 2026 and 2027: $${LIMIT_2026} to $${LIMIT_2027} a Month Pre-Tax`,
  h1: 'Pre-Tax Transit and Parking: What Commuter Benefits Save on a Paycheck',
  description: `Transit passes and work parking can each come out of pay pre-tax, up to $${LIMIT_2026} a month in 2026 and $${LIMIT_2027} in 2027. At both limits that saves about ${usd(top.total)} a year.`,
  sources: [
    { label: 'IRS Publication 15-B (2026), Transportation (Commuting) Benefits and Table 2-1', url: 'https://www.irs.gov/pub/irs-pdf/p15b.pdf' },
    { label: 'IRS Rev. Proc. 2025-32, section 3.16 (2026 qualified transportation fringe limits)', url: 'https://www.irs.gov/pub/irs-drop/rp-25-32.pdf' },
    { label: 'IRS Publication 926 (2027), 2027 parking and transit exclusion', url: 'https://www.irs.gov/pub/irs-pdf/p926.pdf' },
  ],
  tool: {
    path: '/paycheck-calculator',
    label: 'Paycheck Calculator',
    title: 'Add a pre-tax deduction',
    desc: 'Enter a commuter deduction to see federal, FICA and state tax on one paycheck.',
    cta: 'Open the paycheck calculator →',
  },
  intro: [
    `Many employers let workers pay for a transit pass or work parking from pay before tax. Publication 15-B calls these qualified transportation benefits, and for 2026 the monthly limits are **$${LIMIT_2026} for transit and commuter vans combined** and **$${LIMIT_2026} for qualified parking**. Both rise to $${LIMIT_2027} a month in 2027.`,
    'Table 2-1 of Pub. 15-B lists the benefit as exempt, up to those limits, from federal income tax withholding, Social Security and Medicare, and federal unemployment tax. That makes it one of the few deductions that also lowers FICA.',
  ],
  sections: [
    {
      h2: 'What counts and what does not',
      list: [
        '**Transit pass:** a pass, token, farecard or voucher for bus, rail or ferry, public or private, or for a for-hire van that seats at least six adults.',
        '**Commuter highway vehicle:** a vehicle seating at least six adults besides the driver, mostly used for commuting with at least half the seats filled.',
        '**Qualified parking:** parking on or near the employer\'s premises, or near the place you start a mass transit, vanpool or carpool commute. Parking at or near your home does not count.',
        '**Bicycle commuting:** no longer excluded. The 2025 tax law permanently eliminated the bicycle reimbursement exclusion for years after 2025.',
        'Ride-hailing, tolls and gas for a personal car are not on the list.',
      ],
      after: [
        'Transit and parking have separate limits, so a worker who parks at a train station and rides in can use both in the same month.',
      ],
    },
    {
      h2: 'Federal tax saved over a year',
      table: {
        headers: ['Commute', 'W-4 filing status', 'Salary', 'Set aside per month', 'Federal income tax saved', 'Social Security and Medicare saved', 'Total for the year'],
        rows: ROWS.map((r) => [r.label, LABEL[r.status], usd(r.wages), usd(r.monthly), usd(r.income), usd(r.fica), usd(r.total)]),
        note: '2026 federal brackets and standard deduction, wages only. FICA at 7.65%. State income tax savings, where the state follows the federal exclusion, would come on top.',
      },
      after: [
        `The last row saves about ${usd(top.perMonth)} a month. Because the amount is also left out of Social Security and Medicare wages, boxes 3 and 5 of the W-2 are lower by the same amount as box 1.`,
        'The money pays for a commute you would make anyway, so the saving is the tax, not the full amount set aside.',
      ],
    },
    {
      h2: 'Costs above the monthly limit',
      body: [
        'If the benefit for a month is worth more than its limit, Pub. 15-B says the excess, minus anything the employee paid for it, goes into wages and is taxed like pay. It cannot be excluded as a small de minimis benefit instead.',
      ],
      table: {
        headers: ['Monthly parking cost', 'Excluded', 'Added to taxable wages'],
        rows: OVER_ROWS.map((r) => [usd(r.cost), usd(r.excluded), usd(r.taxable)]),
        note: `2026 parking limit of $${LIMIT_2026}. With the $${LIMIT_2027} limit in 2027, the last row would add $${OVER_ROWS[2].cost - LIMIT_2027} instead.`,
      },
    },
    {
      h2: 'Through payroll or by reimbursement',
      list: [
        'A compensation reduction agreement lets you choose the benefit in place of cash pay, and the reduction for a month cannot exceed the monthly limits.',
        'An employer can also hand out passes or reimburse costs you document. Cash reimbursement for transit works only when vouchers are not readily available to the employer.',
        `Separately, a transit discount or reimbursement of up to $${DE_MINIMIS_TRANSIT} a month can be excluded as a de minimis benefit.`,
        'Self-employed people and more-than-2% S corporation shareholders are not treated as employees for this exclusion.',
      ],
      after: [
        'For other perks that do show up as taxable pay, see our [taxable fringe benefits guide](/guides/taxable-fringe-benefits). Health and dependent care accounts work in a similar pre-tax way; see the [health FSA guide](/guides/health-fsa-paycheck). Employer tuition and student loan help has its own yearly limit; see [educational assistance up to $5,250](/guides/educational-assistance-5250).',
      ],
    },
  ],
  related: [
    { to: '/paycheck-calculator', label: 'Paycheck calculator' },
    { to: '/guides/taxable-fringe-benefits', label: 'Taxable fringe benefits' },
    { to: '/guides/health-fsa-paycheck', label: 'Health FSA on a paycheck' },
    { to: '/guides/mileage-reimbursement-tax', label: 'Mileage reimbursement tax' },
  ],
}
