import { MONTHS, HALF_YEAR, RATE_H1, RATE_H2, ALLOWANCE, OVER_RATE } from './mileageScenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const usd2 = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const cents = (r) => +(r * 100).toFixed(1) + ' cents'

const mid = MONTHS.find((m) => m.miles === 600)

export default {
  slug: 'mileage-reimbursement-tax',
  category: 'Payroll',
  topic: 'pay',
  published: '2026-12-24',
  modified: '2026-12-24',
  readMins: 5,
  title: 'Is Mileage Reimbursement Taxable? 2026 IRS Rate and Car Allowances',
  h1: 'Mileage Reimbursement vs. Car Allowance: What Gets Taxed in 2026',
  description: `Mileage paid at or under the IRS rate (${cents(RATE_H2)} from July 2026) under an accountable plan is tax-free. A flat ${usd(ALLOWANCE)} car allowance is wages. Side by side.`,
  sources: [
    { label: 'IRS: Standard mileage rates (2026 rates, IR-2025-128 and IR-2026-29)', url: 'https://www.irs.gov/tax-professionals/standard-mileage-rates' },
    { label: 'IRS Publication 15 (2026), Employer\'s Tax Guide (Accountable plan, Nonaccountable plan, Per diem or other fixed allowance)', url: 'https://www.irs.gov/pub/irs-pdf/p15.pdf' },
  ],
  tool: {
    path: '/mileage-reimbursement-calculator',
    label: 'Mileage Reimbursement Calculator',
    title: 'Total up your miles',
    desc: 'Enter business miles and the rate to see the reimbursement or deduction amount.',
    cta: 'Open the mileage calculator →',
  },
  intro: [
    'Whether money for driving your own car shows up as taxable pay depends on how the employer pays it, not on what it is called. IRS Publication 15 draws the line between an accountable plan, whose payments are not wages, and a nonaccountable plan, whose payments are taxed like a bonus.',
    `The IRS business standard mileage rate changed partway through 2026: **${cents(RATE_H1)} a mile** from January 1 to June 30 and **${cents(RATE_H2)} a mile** from July 1 to December 31.`,
  ],
  sections: [
    {
      h2: 'Three rules for a tax-free reimbursement',
      body: ['Under Pub. 15, payments are made under an accountable plan only when employees:'],
      list: [
        'Paid or incurred the expenses while working for the employer, and the payment is not something that would otherwise have been paid as wages.',
        'Substantiate the expenses within a reasonable period, for mileage meaning records such as dates, business purpose and miles driven.',
        'Return any amount above the substantiated expenses within a reasonable period.',
      ],
      after: [
        'Pub. 15 describes a reasonable period as generally an advance within 30 days of the expense, an accounting within 60 days, and a return of any excess within 120 days. A reimbursement by the mile counts as accounted for when it does not exceed the federal rate and the miles are documented.',
      ],
    },
    {
      h2: 'Same driving, three ways to be paid',
      table: {
        headers: ['Business miles per month', `Per mile at ${cents(RATE_H2)} (tax-free)`, `Flat ${usd(ALLOWANCE)} allowance, after tax`, `Per mile at ${cents(OVER_RATE)}, after tax`, `Taxable part at ${cents(OVER_RATE)}`],
        rows: MONTHS.map((m) => [m.miles.toLocaleString('en-US'), usd2(m.taxFree), usd2(m.allowNet), usd2(m.overNet), usd2(m.excess)]),
        note: 'July to December 2026 rate. Taxable amounts withheld at the flat 22% federal supplemental rate plus 6.2% Social Security and 1.45% Medicare. State tax not included. The flat allowance assumes no mileage records are required.',
      },
      after: [
        `At ${mid.miles} miles a month, per-mile reimbursement at the IRS rate pays ${usd2(mid.taxFree)} with nothing withheld. A flat ${usd(ALLOWANCE)} allowance looks larger but is all wages, leaving about ${usd2(mid.allowNet)} after federal withholding and FICA.`,
        `Paying more than the IRS rate does not make the whole amount taxable. Pub. 15 says only the excess over the substantiated amount is reported as wages, here ${usd2(mid.excess)} for the month.`,
      ],
    },
    {
      h2: 'On the W-2 and the pay stub',
      list: [
        'Accountable plan reimbursements are not subject to income tax, Social Security, Medicare or FUTA, so they are left out of taxable wages.',
        'Nonaccountable payments are supplemental wages, so they raise taxable wages on the stub and can be withheld at the flat 22% rate. Our [supplemental wages guide](/guides/supplemental-wages) explains that rate.',
        'When an allowance paid per mile is more than the federal rate, the excess goes in wages and the nontaxable part is shown in box 12 of Form W-2 with code L.',
        'Unsubstantiated amounts, or excess not returned in time, are treated as paid under a nonaccountable plan and taxed in the first payroll period after the reasonable period ends.',
      ],
    },
    {
      h2: 'What the mid-year rate change is worth',
      table: {
        headers: ['Business miles', `At ${cents(RATE_H1)}`, `At ${cents(RATE_H2)}`, 'Difference'],
        rows: HALF_YEAR.map((h) => [h.miles.toLocaleString('en-US'), usd(h.h1), usd(h.h2), usd(h.diff)]),
      },
      after: [
        'The IRS rate is a ceiling for tax-free treatment, not a required amount; an employer may reimburse less. Our [mileage reimbursement calculator](/mileage-reimbursement-calculator) totals any number of miles at the rate you enter.',
      ],
    },
  ],
  related: [
    { to: '/mileage-reimbursement-calculator', label: 'Mileage reimbursement calculator' },
    { to: '/guides/supplemental-wages', label: 'Supplemental wages withholding' },
    { to: '/guides/taxable-fringe-benefits', label: 'Are employer gift cards taxable?' },
    { to: '/guides/w2-vs-1099', label: 'W-2 vs 1099 take-home pay' },
  ],
}
