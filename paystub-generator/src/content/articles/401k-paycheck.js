import { GRID, MAX, LIMIT, CATCH_UP, CATCH_UP_60_63, PERIODS } from './k401Scenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const usd2 = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const pct = (p) => Math.round(p * 100) + '%'

const ex = GRID.find((r) => r.salary === 75000 && r.pct === 0.1)
const low = GRID.find((r) => r.salary === 50000 && r.pct === 0.05)

export default {
  slug: '401k-paycheck',
  category: 'Retirement',
  topic: 'pay',
  published: '2026-12-15',
  modified: '2026-12-15',
  readMins: 6,
  title: 'How Much Does a 401(k) Lower Your Paycheck? (2026)',
  h1: 'How Much a 401(k) Contribution Lowers Your Paycheck in 2026',
  description: `Putting ${usd2(ex.deferral)} a check into a 401(k) on a ${usd(ex.salary)} salary cuts take-home by only ${usd2(ex.drop)}. Per-paycheck tables and the 2026 limit of ${usd(LIMIT)}.`,
  sources: [
    { label: 'IRS: Retirement Topics, 401(k) and Profit-Sharing Plan Contribution Limits', url: 'https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-401k-and-profit-sharing-plan-contribution-limits' },
    { label: 'IRS Publication 15 (2026), section 15: Special Rules for Various Types of Services and Payments', url: 'https://www.irs.gov/pub/irs-prior/p15--2026.pdf' },
    { label: 'IRS Publication 15-T (2026), Percentage Method tables', url: 'https://www.irs.gov/pub/irs-prior/p15t--2026.pdf' },
    { label: 'IRS: Roth Comparison Chart', url: 'https://www.irs.gov/retirement-plans/roth-comparison-chart' },
  ],
  tool: {
    path: '/401k-paycheck-calculator',
    label: '401(k) Paycheck Impact',
    title: 'Try your own contribution rate',
    desc: 'Enter your salary, pay frequency, state and contribution percent to see the change in each paycheck.',
    cta: 'Open the 401(k) paycheck calculator →',
  },
  intro: [
    'A traditional 401(k) contribution comes out of your pay before federal income tax is figured, so your paycheck shrinks by less than the amount you save. The difference is the income tax you no longer have withheld on that money.',
    `IRS Publication 15 lists elective 401(k) deferrals as generally exempt from federal income tax withholding but still subject to Social Security and Medicare. On a ${usd(ex.salary)} salary paid every two weeks, a ${pct(ex.pct)} contribution of ${usd2(ex.deferral)} a check lowers take-home pay by ${usd2(ex.drop)}.`,
  ],
  sections: [
    {
      h2: 'Paycheck before and after, three salaries',
      table: {
        headers: ['Salary', 'Contribution', 'Per check', 'Take-home without', 'Take-home with', 'Paycheck drops by'],
        rows: GRID.map((r) => [usd(r.salary), pct(r.pct), usd2(r.deferral), usd2(r.base.net), usd2(r.withK.net), usd2(r.drop)]),
        note: `Single filer, paid biweekly (${PERIODS} checks), 2026 W-4 with no other entries. Federal withholding from Pub. 15-T (2026). Social Security and Medicare unchanged. State tax not included.`,
      },
      after: [
        `Each dollar saved costs ${usd2(low.costPerDollar)} of take-home at ${usd(low.salary)}, where the contribution comes out of the 12% bracket, and ${usd2(ex.costPerDollar)} at ${usd(ex.salary)} and ${usd(100000)}, where it comes out of the 22% bracket.`,
      ],
    },
    {
      h2: 'What changes on the pay stub',
      list: [
        '**Federal taxable wages** drop by the contribution, and so does federal income tax withheld.',
        '**Social Security and Medicare** stay the same. They are figured on the full gross pay, including the 401(k) amount. HSA contributions through a cafeteria plan are different; see [how an HSA changes your paycheck](/guides/hsa-paycheck).',
        '**Employer contributions**, such as a match, are exempt from income tax withholding, Social Security and Medicare under Pub. 15, so they do not change the paycheck.',
      ],
    },
    {
      h2: 'Contributing the 2026 maximum',
      body: [
        `The 2026 limit on employee elective deferrals is ${usd(LIMIT)}, or ${usd2(LIMIT / PERIODS)} per biweekly check. Spread evenly over the year, that looks like this:`,
      ],
      table: {
        headers: ['Salary', 'Take-home without', 'Take-home at the max', 'Paycheck drops by', 'Federal income tax saved for the year'],
        rows: MAX.map((r) => [usd(r.salary), usd2(r.base.net), usd2(r.withK.net), usd2(r.drop), usd(r.annualTaxSaved)]),
        note: 'Same assumptions as above. Tax saved is the 2026 federal income tax on the salary minus the tax on the salary less the contribution.',
      },
      list: [
        `Workers age 50 or older at the end of the year can add up to ${usd(CATCH_UP)} in catch-up contributions if the plan allows it.`,
        `For ages 60 through 63, the higher catch-up limit is ${usd(CATCH_UP_60_63)} for 2026.`,
        'The limit applies to all your elective deferrals combined, across every plan you contribute to that year, and a plan can set a lower limit.',
      ],
    },
    {
      h2: 'Roth 401(k) contributions work differently',
      body: [
        'Designated Roth contributions are made with after-tax dollars. They come out of the paycheck after federal income tax is figured, so a Roth contribution lowers take-home pay by the full amount. Traditional and Roth contributions share the same yearly deferral limit. For the other end, taking money out, see [W-4R withholding on retirement withdrawals](/guides/retirement-withholding-w4r).',
        'States handle 401(k) contributions under their own rules, and the figures above leave state tax out. Our [401(k) paycheck calculator](/401k-paycheck-calculator) includes your state, and the [paycheck calculator](/paycheck-calculator) shows a full check.',
      ],
    },
  ],
  related: [
    { to: '/401k-paycheck-calculator', label: '401(k) paycheck impact calculator' },
    { to: '/guides/why-is-federal-withholding-so-low', label: 'Why federal withholding is low' },
    { to: '/guides/how-to-read-your-pay-stub', label: 'How to read your pay stub' },
    { to: '/guides/w4-2026', label: 'How to fill out the 2026 W-4' },
  ],
}
