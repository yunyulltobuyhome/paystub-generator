import { HOURS, LEVELS, RATE, FLAT_RATE } from './ptoScenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const usd2 = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

const h80 = HOURS.find((r) => r.hours === 80)

export default {
  slug: 'pto-payout-tax',
  category: 'Withholding',
  topic: 'tax',
  published: '2026-12-15',
  modified: '2026-12-15',
  readMins: 5,
  title: 'Is a PTO Payout Taxed? 2026 Vacation Payout Withholding',
  h1: 'How a PTO or Vacation Payout Is Taxed in 2026',
  description: `A payout of unused vacation is taxed as wages. 80 hours at $${RATE} is ${usd(h80.amount)} before tax and about ${usd(h80.netFlat)} after 22% federal withholding and FICA. Tables by hours.`,
  sources: [
    { label: 'IRS Publication 15 (2026), section 5 (Vacation pay) and section 7 (Supplemental Wages)', url: 'https://www.irs.gov/pub/irs-prior/p15--2026.pdf' },
    { label: 'IRS Publication 15-T (2026), Percentage Method tables', url: 'https://www.irs.gov/pub/irs-prior/p15t--2026.pdf' },
    { label: 'IRS Rev. Proc. 2025-32 (2026 brackets and standard deduction)', url: 'https://www.irs.gov/pub/irs-drop/rp-25-32.pdf' },
  ],
  tool: {
    path: '/pto-accrual-calculator',
    label: 'PTO Accrual Calculator',
    title: 'Count your hours first',
    desc: 'Work out how many PTO hours you have built up from your accrual rate and pay schedule.',
    cta: 'Open the PTO accrual calculator →',
  },
  intro: [
    'There is no special tax on paid time off. When you take vacation, the pay is an ordinary paycheck. When unused hours are paid out in one lump sum, often in a final paycheck, IRS Publication 15 says to treat the money as a **supplemental wage payment**, the same category as a bonus.',
    `That changes how federal income tax is withheld, not how much you owe. The examples below use an hourly rate of $${RATE}, paid every two weeks for 80 hours, which is ${usd(RATE * 2080)} a year.`,
  ],
  sections: [
    {
      h2: 'What a payout nets, by hours',
      table: {
        headers: ['Hours paid out', 'Gross payout', `Federal withheld at ${FLAT_RATE * 100}%`, 'Social Security and Medicare', 'Net after federal withholding'],
        rows: HOURS.map((r) => [String(r.hours), usd2(r.amount), usd2(r.flat), usd2(r.fica), usd2(r.netFlat)]),
        note: 'Single filer, 2026. State and local income tax are not included.',
      },
      after: [
        'Social Security (6.2%) and Medicare (1.45%) come out of the payout in full, unless the year\'s wages have already passed the $184,500 Social Security wage base.',
      ],
    },
    {
      h2: 'Flat 22% or added to the last paycheck',
      body: [
        'An employer can withhold a flat 22% on the payout, or add it to the regular wages for the period and withhold as if the total were one paycheck. For this worker the two methods land close together:',
      ],
      table: {
        headers: ['Hours paid out', 'Flat 22%', 'Combined with a regular check'],
        rows: HOURS.map((r) => [String(r.hours), usd2(r.flat), usd2(r.combined)]),
        note: 'Combined: federal withholding on one 80-hour check plus the payout, minus withholding on the 80-hour check alone, from Pub. 15-T (2026).',
      },
      after: [
        'Larger payouts pushed into one check are withheld at higher rates, because the tables treat that check as if every paycheck of the year were that size.',
      ],
    },
    {
      h2: 'The tax the payout actually adds',
      body: [
        `Withholding is a prepayment. The real cost of the payout depends on your total 2026 income. Here is the extra federal income tax on the same ${usd(h80.amount)} payout at four levels of other wages for the year:`,
      ],
      table: {
        headers: ['Other 2026 wages', 'Withheld at 22%', 'Federal tax the payout adds', 'Difference'],
        rows: LEVELS.map((r) => [usd(r.yearWages), usd2(r.flat), usd2(r.added), usd2(r.flat - r.added)]),
        note: 'Single filer, standard deduction of $16,100, no other income. A positive difference is over-withheld and is credited when you file; a negative one is still owed.',
      },
      after: [
        'Below about $66,500 of wages a single filer is in the 12% bracket, so 22% withholding takes more than the payout adds. In the 24% bracket, it takes a little less.',
      ],
    },
    {
      h2: 'Payout rules come from your state and employer',
      list: [
        'Whether unused PTO must be paid when a job ends is set by state law and the employer\'s written policy, not by the IRS. Rules differ widely, so the state labor department and your handbook are the places to check.',
        'Vacation taken as time off over a longer stretch than one pay period is spread over those pay periods for withholding, per Pub. 15.',
        'The payout is reported as wages on your Form W-2 for the year it is paid, along with the rest of your pay.',
        'A payout often arrives with severance or a final bonus. Those follow the same supplemental rules; see [how severance pay is taxed](/guides/severance-pay-tax).',
      ],
    },
  ],
  related: [
    { to: '/pto-accrual-calculator', label: 'PTO accrual calculator' },
    { to: '/guides/severance-pay-tax', label: 'How severance pay is taxed' },
    { to: '/guides/bonus-tax-rate-2026', label: 'Bonus tax rate in 2026' },
    { to: '/paycheck-calculator', label: 'Paycheck calculator' },
  ],
}
