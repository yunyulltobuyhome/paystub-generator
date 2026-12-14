import { BY_MONTH, BY_WEEKS, SALARY, FLAT_RATE } from './severanceScenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const MONTH = { 3: 'End of March', 6: 'End of June', 9: 'End of September', 12: 'End of December' }

const june = BY_MONTH[1]
const march = BY_MONTH[0]
const dec = BY_MONTH[3]

export default {
  slug: 'severance-pay-tax',
  category: 'Withholding',
  topic: 'tax',
  published: '2026-12-14',
  modified: '2026-12-14',
  readMins: 6,
  title: 'How Is Severance Pay Taxed? 2026 Withholding vs. Tax Owed',
  h1: 'How Severance Pay Is Taxed in 2026',
  description: `Severance is taxed as wages and often withheld at 22%. After a mid-year layoff, a ${usd(SALARY)} earner in our 2026 example has ${usd(june.withheldFlat - june.actual)} more withheld than owed.`,
  sources: [
    { label: 'IRS Publication 525, Taxable and Nontaxable Income (severance pay, outplacement services)', url: 'https://www.irs.gov/pub/irs-pdf/p525.pdf' },
    { label: 'IRS Publication 15 (2026), section 7: Supplemental Wages', url: 'https://www.irs.gov/pub/irs-prior/p15--2026.pdf' },
    { label: 'IRS Publication 15-T (2026), Percentage Method tables', url: 'https://www.irs.gov/pub/irs-prior/p15t--2026.pdf' },
    { label: 'IRS Rev. Proc. 2025-32 (2026 brackets and standard deduction)', url: 'https://www.irs.gov/pub/irs-drop/rp-25-32.pdf' },
  ],
  tool: {
    path: '/bonus-tax-calculator',
    label: 'Bonus Tax Calculator',
    title: 'Estimate the withholding on a lump sum',
    desc: 'Severance paid as a separate check follows the same supplemental-wage rules as a bonus. Enter the amount to see what is withheld.',
    cta: 'Open the calculator →',
  },
  intro: [
    'Severance pay counts as wages. IRS Publication 525 says it must be included in income, along with any payment for canceling an employment contract, and it is subject to Social Security, Medicare and income tax withholding like a paycheck.',
    `Because it is a supplemental wage, a lump-sum severance check is often withheld at a **flat ${FLAT_RATE * 100}%** for federal income tax. That rate ignores the fact that a layoff usually cuts your income for the rest of the year, so the amount withheld can be far more than the tax the severance adds.`,
  ],
  sections: [
    {
      h2: 'Layoff date changes what you owe',
      body: [
        `A single filer earning ${usd(SALARY)}, paid monthly, is laid off and receives 16 weeks of pay, ${usd(june.severance)}, as one lump sum. There is no other income for the rest of 2026.`,
      ],
      table: {
        headers: ['Laid off', '2026 wages incl. severance', `Federal withheld (${FLAT_RATE * 100}% on severance)`, 'Actual 2026 federal tax', 'Withheld above tax'],
        rows: BY_MONTH.map((r) => [MONTH[r.months], usd(r.total), usd(r.withheldFlat), usd(r.actual), usd(r.withheldFlat - r.actual)]),
        note: 'Regular pay withheld from the Pub. 15-T (2026) Percentage Method tables with a 2026 W-4 and no other entries. Actual tax uses the 2026 brackets and the $16,100 standard deduction. Social Security and Medicare are not included.',
      },
      after: [
        `A layoff at the end of March leaves only ${usd(march.total)} of income for the year, so the tax is ${usd(march.actual)} while ${usd(march.withheldFlat)} was withheld. In this example the gap closes for a December layoff, where the full salary and the severance land in the same year and 22% matches the bracket the severance falls into. Any amount withheld above the tax is credited on the return and comes back as a refund.`,
      ],
    },
    {
      h2: 'Larger packages after a June layoff',
      body: [
        'The same employee, laid off at the end of June, with severance of different lengths. The second withholding column shows what happens when the employer adds the severance to the last regular paycheck and withholds on the total as one payment:',
      ],
      table: {
        headers: ['Weeks of pay', 'Severance', 'Withheld at 22%', 'Withheld with final paycheck', 'Actual 2026 tax'],
        rows: BY_WEEKS.map((r) => [String(r.weeks), usd(r.severance), usd(r.withheldFlat), usd(r.withheldCombined), usd(r.actual)]),
        note: 'Six months of salary plus the severance. Both withholding columns include regular withholding on the six paychecks.',
      },
      after: [
        'Folding a large lump sum into one paycheck withholds the most, because the tables treat that month as if it were paid every month of the year. Over $1 million of supplemental wages in a year, the excess is withheld at 37%.',
      ],
    },
    {
      h2: 'Social Security and Medicare on severance',
      body: [
        `These come out in full: 6.2% Social Security and 1.45% Medicare, ${usd(june.ficaOnSeverance)} on the 16-week package. Social Security stops once the year's wages from that employer reach $184,500, and 0.9% Additional Medicare is withheld on wages above $200,000. Federal unemployment tax (FUTA) also applies, but that is paid by the employer, not taken from the check.`,
      ],
    },
    {
      h2: 'Details that affect the tax',
      list: [
        '**Lump sum or installments.** Severance spread over several paychecks is still a supplemental wage, but each check is smaller. Payments received in January are generally income for the year they are received, not the layoff year.',
        '**Outplacement trade-offs.** Per Pub. 525, if you accept less severance in exchange for outplacement services such as resume help, the full unreduced amount is still included in income.',
        '**State tax.** States tax severance as wages too, with their own withholding rules. Our [state paycheck calculators](/states) use each state\'s 2026 brackets.',
        '**Your final pay stub.** Severance usually appears as its own earnings line, with the 22% federal amount beside it. Our [guide to reading a pay stub](/guides/how-to-read-your-pay-stub) explains each line.',
        '**Other income later in the year.** A new job raises the year\'s income and shrinks the refund shown above. Commissions and bonuses follow the same supplemental rules; see [how commission is taxed](/guides/commission-tax).',
      ],
    },
  ],
  related: [
    { to: '/guides/bonus-tax-rate-2026', label: 'Bonus tax rate in 2026' },
    { to: '/guides/commission-tax', label: 'How commission is taxed' },
    { to: '/bonus-tax-calculator', label: 'Bonus tax calculator' },
    { to: '/paycheck-calculator', label: 'Paycheck calculator' },
  ],
}
