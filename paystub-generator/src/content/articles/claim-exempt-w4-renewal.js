import { LIABILITY, DEFAULTED } from './exemptScenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const usd2 = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const LABEL = { single: 'Single', head: 'Head of household', married: 'Married filing jointly' }

const mar = DEFAULTED.find((r) => r.status === 'married')

export default {
  slug: 'claim-exempt-w4-renewal',
  category: 'Withholding',
  topic: 'tax',
  published: '2026-12-27',
  modified: '2026-12-27',
  readMins: 5,
  title: 'Claiming Exempt on Your W-4: It Expires in February (2027)',
  h1: 'Exempt From Withholding? Your W-4 Runs Out in February',
  description: 'An exempt W-4 lasts one calendar year. Without a new one by mid-February, the employer must withhold as Single. Who qualifies and what each check loses.',
  sources: [
    { label: 'IRS Form W-4 (2027), Exemption from withholding', url: 'https://www.irs.gov/pub/irs-pdf/fw4.pdf' },
    { label: 'IRS Form W-4 (2026), Exemption from withholding (renewal date for 2026 exemptions)', url: 'https://www.irs.gov/pub/irs-prior/fw4--2026.pdf' },
    { label: 'IRS Publication 15 (2027), Employer\'s Tax Guide (Exemption from federal income tax withholding; calendar)', url: 'https://www.irs.gov/pub/irs-pdf/p15.pdf' },
    { label: 'IRS Publication 505 (2026), Tax Withholding and Estimated Tax', url: 'https://www.irs.gov/pub/irs-pdf/p505.pdf' },
  ],
  tool: {
    path: '/w4-withholding-calculator',
    label: 'W-4 Withholding Calculator',
    title: 'Check a paycheck after February',
    desc: 'Compare federal withholding as Single with your actual filing status.',
    cta: 'Open the W-4 calculator →',
  },
  intro: [
    'Checking the "Exempt from withholding" box on Form W-4 stops federal income tax withholding from your pay. It does not last. Publication 505 says an exemption is good for only one year, and a new W-4 is needed each year to continue it.',
    'If no new form arrives in time, the employer has no choice about what happens next. Publication 15 tells employers to start withholding as if the employee had checked Single or Married filing separately with nothing in Steps 2, 3 or 4.',
  ],
  sections: [
    {
      h2: 'The deadline',
      list: [
        'Publication 15 (2027) sets the general rule: to stay exempt, give your employer a new W-4 by February 15. Exempt forms for the prior year expire on February 16.',
        'The 2026 W-4 tells employees who claimed exemption for 2026 to submit a new form by February 16, 2027. Pub. 15 (2027) lists February 15, 2027 as Washington\'s Birthday, a legal holiday.',
        'The 2027 W-4 tells employees who claim exemption for 2027 that a new form is due by February 15, 2028.',
        'A new exempt W-4 given after the deadline applies only to future pay. Pub. 15 says employers do not refund tax already withheld while the exemption was not in place.',
      ],
    },
    {
      h2: 'Who can claim exempt',
      body: [
        'Both conditions on the W-4 have to be true: no federal income tax liability last year, and none expected this year. For 2027, no liability in 2026 means your total tax on line 24a of the 2026 Form 1040 was zero (or less than certain refundable credits), or your income was below the filing threshold.',
        'Pub. 505 adds that if you claimed exempt and your situation changes so that you will owe tax, you must give your employer a new W-4 within 10 days.',
      ],
      table: {
        headers: ['2026 wages (single, no other income)', '2026 federal income tax'],
        rows: LIABILITY.map((r) => [usd(r.wages), usd(r.tax)]),
        note: '2026 standard deduction of $16,100 for single filers, no credits. A worker in the first rows had no liability on these wages alone; one in the last rows did and would not meet the test for the next year.',
      },
      after: [
        'Exempt status covers federal income tax only. Social Security and Medicare are still taken out of every check.',
      ],
    },
    {
      h2: 'What one check loses if the exemption lapses',
      table: {
        headers: ['Actual filing status', 'Yearly wages', 'Social Security and Medicare (always)', 'Withheld as Single after Feb. 15', 'With a W-4 matching your status', 'Withheld over the rest of the year as Single'],
        rows: DEFAULTED.map((r) => [LABEL[r.status], usd(r.wages), usd2(r.fica), usd2(r.deflt), usd2(r.matching), usd(r.remaining)]),
        note: 'Per biweekly check under the 2027 Pub. 15-T percentage method, no other W-4 entries. The last column assumes 23 of 26 checks are paid after the exemption expires.',
      },
      after: [
        `The lapse hurts most when the default status does not fit you. A married worker earning ${usd(mar.wages)} would have nothing withheld with a W-4 showing Married filing jointly, but ${usd2(mar.deflt)} a check is taken out under the Single default. Withholding is a prepayment, so any excess comes back when the 2027 return is filed.`,
        'A single worker with low wages may see no change at all, because withholding under the tables is zero at that pay even without the exemption.',
      ],
    },
    {
      h2: 'Renewing or switching back',
      body: [
        'To renew, check the exempt box again on a new W-4 and complete Steps 1(a), 1(b) and 5 only. To start normal withholding, fill out the form without the box. Our [2027 W-4 guide](/guides/w4-2027) covers what is new on this year\'s form, and the [2026 W-4 guide](/guides/w4-2026) explains each step.',
        'The IRS may review a claim of exempt status, according to Pub. 505. Claiming exempt when you will owe tax can mean a bill and possibly a penalty at filing time.',
      ],
    },
  ],
  related: [
    { to: '/w4-withholding-calculator', label: 'W-4 withholding calculator' },
    { to: '/guides/w4-2027', label: 'The 2027 W-4: what changed' },
    { to: '/guides/why-is-federal-withholding-so-low', label: 'Why is federal withholding so low?' },
    { to: '/guides/tax-refund-from-paycheck', label: 'Estimate your refund from a paycheck' },
  ],
}
