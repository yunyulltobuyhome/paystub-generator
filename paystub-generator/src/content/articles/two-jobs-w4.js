import { ROWS } from './twoJobsScenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const usd2 = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const gap = (n) => (Math.round(n) === 0 ? 'about even' : (n > 0 ? 'refund of about ' : 'owe about ') + usd(Math.abs(n)))

const even = ROWS.find((r) => r.hi === r.lo)
const uneven = ROWS.find((r) => r.hi === 90000)
const first = ROWS[0]

export default {
  slug: 'two-jobs-w4',
  category: 'Withholding',
  topic: 'tax',
  published: '2026-12-23',
  modified: '2026-12-23',
  readMins: 6,
  title: 'Two Jobs W-4: Step 2 Checkbox vs. Worksheet (2026)',
  h1: 'Working Two Jobs: Filling Out W-4 Step 2 So You Don\'t Owe',
  description: `With two jobs paying ${usd(even.hi)} each and no Step 2, about ${usd(-even.gapPlain)} too little federal tax is withheld in 2026. Box 2(c) vs. the Multiple Jobs Worksheet, tested.`,
  sources: [
    { label: 'IRS Form W-4 (2026), Employee\'s Withholding Certificate, including the Multiple Jobs Worksheet', url: 'https://www.irs.gov/pub/irs-pdf/fw4.pdf' },
    { label: 'IRS Publication 15-T (2026), Federal Income Tax Withholding Methods', url: 'https://www.irs.gov/pub/irs-prior/p15t--2026.pdf' },
  ],
  tool: {
    path: '/w4-withholding-calculator',
    label: 'W-4 Withholding Calculator',
    title: 'Check one paycheck',
    desc: 'See how filing status, Step 2 and extra withholding change federal tax on a check.',
    cta: 'Open the W-4 calculator →',
  },
  intro: [
    'Each employer withholds as if its paycheck were your only income. Both apply the full standard deduction and start you in the lowest brackets, so with two jobs the deduction is counted twice and too little tax comes out.',
    'Step 2 of Form W-4 exists to fix that. The form offers three ways to do it: the IRS online estimator, the Multiple Jobs Worksheet with the result entered in Step 4(c), or a checkbox on both W-4s when there are only two jobs. Below are what the last two produce for one single filer.',
  ],
  sections: [
    {
      h2: 'What gets withheld with each Step 2 choice',
      table: {
        headers: ['Higher job', 'Lower job', 'Tax owed for 2026', 'No Step 2', 'Box 2(c) on both', 'Worksheet in Step 4(c)'],
        rows: ROWS.map((r) => [usd(r.hi), usd(r.lo), usd(r.tax), usd(r.plain), usd(r.box), usd(r.sheet)]),
        note: 'Single filer, both jobs biweekly, standard deduction, no credits or other income. Withholding per Pub. 15-T (2026) percentage method. Worksheet amount from the Single table on page 5 of the 2026 W-4, divided by 26 and entered on the higher job.',
      },
    },
    {
      h2: 'Result at tax time',
      table: {
        headers: ['Jobs', 'No Step 2', 'Box 2(c) on both', 'Worksheet in Step 4(c)'],
        rows: ROWS.map((r) => [`${usd(r.hi)} + ${usd(r.lo)}`, gap(r.gapPlain), gap(r.gapBox), gap(r.gapSheet)]),
      },
      after: [
        `Leaving Step 2 blank under-withholds in every case. On ${usd(even.hi)} plus ${usd(even.lo)}, the shortfall is about ${usd(-even.gapPlain)}, which would be due with the return.`,
        `With equal pay, the checkbox lands on the actual tax. With ${usd(uneven.hi)} and ${usd(uneven.lo)}, the checkbox over-withholds by about ${usd(uneven.gapBox)} while the worksheet is within about ${usd(uneven.gapSheet)}. That matches the W-4 instructions: the box is accurate for jobs with similar pay, and the extra withheld grows as the pay difference widens.`,
      ],
    },
    {
      h2: 'Picking between the box and the worksheet',
      list: [
        'The W-4 says option (c) is generally more accurate when pay at the lower job is more than half the pay at the higher job. Otherwise the worksheet is more accurate.',
        'Checking the box cuts the standard deduction and tax brackets in half for each job when withholding is figured. It only works if you check it on both W-4s.',
        `The worksheet gives one yearly amount for the pair. You divide it by the pay periods of the higher job and put it in Step 4(c) there; for ${usd(first.hi)} and ${usd(first.lo)} that is ${usd(first.table)} ÷ 26 = ${usd2(first.step4c)} per check. Each table cell covers a range of salaries, so the result may not match your exact pay. In the ${usd(first.hi)} and ${usd(first.lo)} example, the lower job is under half the higher one, yet the box came out closer than the worksheet.`,
        'The W-4 points people with self-employment income, or more than one job over $120,000, to the online estimator or Pub. 505 instead.',
      ],
    },
    {
      h2: 'Steps 3 and 4 go on one W-4 only',
      body: [
        'The form says to complete Steps 3 through 4(b) on only one of the W-4s and leave them blank on the others, with withholding most accurate when they go on the highest paying job. Entering a dependent credit on both forms would count it twice.',
        'Our [2026 W-4 guide](/guides/w4-2026) runs the same comparison for a married couple where both spouses work, and the [tax refund guide](/guides/tax-refund-from-paycheck) shows how to estimate where you will land.',
      ],
    },
  ],
  related: [
    { to: '/w4-withholding-calculator', label: 'W-4 withholding calculator' },
    { to: '/guides/w4-2026', label: 'How to fill out the 2026 W-4' },
    { to: '/guides/why-is-federal-withholding-so-low', label: 'Why is federal withholding so low?' },
    { to: '/guides/estimated-tax-side-gig', label: 'Estimated tax on a side gig' },
  ],
}
