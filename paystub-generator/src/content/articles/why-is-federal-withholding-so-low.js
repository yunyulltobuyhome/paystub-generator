import { ZERO_TABLE, twoJobs, pretaxEffect } from './lowWithholding.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const usd2 = (n) => '$' + n.toFixed(2)

const even = twoJobs(30000, 30000)
const uneven = twoJobs(40000, 20000)
const k401 = pretaxEffect(50000, 6000)
const single0 = ZERO_TABLE[0].values[0]

export default {
  slug: 'why-is-federal-withholding-so-low',
  category: 'Withholding',
  topic: 'tax',
  published: '2026-12-12',
  modified: '2026-12-12',
  readMins: 6,
  title: 'Why Is No Federal Tax Withheld From My Paycheck? (2026)',
  h1: 'Why Is My Federal Withholding So Low, or Zero?',
  description: `In 2026 a single filer has no federal tax withheld until pay passes ${usd(single0)} a year. Where withholding starts by filing status and children, plus six other causes.`,
  sources: [
    { label: 'IRS Publication 15-T (2026), Worksheet 1A and Percentage Method tables', url: 'https://www.irs.gov/pub/irs-prior/p15t--2026.pdf' },
    { label: 'IRS Form W-4 (2026)', url: 'https://www.irs.gov/pub/irs-pdf/fw4.pdf' },
    { label: 'IRS Publication 15 (2026), Employer\'s Tax Guide', url: 'https://www.irs.gov/pub/irs-prior/p15--2026.pdf' },
    { label: 'IRS Rev. Proc. 2025-32 (2026 brackets and standard deduction)', url: 'https://www.irs.gov/pub/irs-drop/rp-25-32.pdf' },
  ],
  tool: {
    path: '/w4-withholding-calculator',
    label: 'W-4 Withholding Calculator',
    title: 'Test a different W-4',
    desc: 'See how filing status, Step 2, dependents and extra withholding change the federal tax on each paycheck.',
    cta: 'Open the W-4 calculator →',
  },
  intro: [
    `A pay stub with **$0 in the federal income tax line** is often correct. The 2026 withholding tables build the standard deduction into every paycheck, so a single filer paid at a rate of ${usd(single0)} a year or less has nothing withheld at all. Social Security and Medicare still come out, which is why the stub is not tax-free.`,
    'When the amount is low for your pay, the cause is usually something on your W-4 or a second paycheck the first employer cannot see. The thresholds and examples below are computed from the IRS withholding tables in Publication 15-T.',
  ],
  sections: [
    {
      h2: 'The pay level where withholding starts',
      body: [
        'Each figure is the highest yearly salary, paid every two weeks, at which federal withholding is still $0. Children are entered in Step 3 of the W-4 at $2,200 each.',
      ],
      table: {
        headers: ['W-4 filing status', 'No children', '1 child', '2 children', '3 children'],
        rows: ZERO_TABLE.map((r) => [r.label, ...r.values.map(usd)]),
        note: 'Computed from Pub. 15-T (2026) Worksheet 1A and the standard Annual Percentage Method tables, with no other W-4 entries. Weekly or monthly pay gives the same annual thresholds.',
      },
      after: [
        'Without children, the thresholds equal the 2026 standard deductions: $16,100, $24,150 and $32,200. Step 3 credits push them much higher, because each $2,200 credit cancels a full year of tax on a slice of income. A head of household with two children has nothing withheld up to about ' + usd(ZERO_TABLE[1].values[2]) + ' of salary.',
      ],
    },
    {
      h2: 'Six other reasons the number is small',
      list: [
        '**The exempt box is checked.** An exempt W-4 stops federal income tax withholding entirely. It is only for people who owed no tax last year and expect none this year, and it expires: a new form is due by February 16, 2027.',
        '**Married filing jointly with a working spouse, Step 2 left blank.** Each employer withholds as if its paycheck were the household\'s only income.',
        '**A second job.** The same problem for a single filer with two employers. See the comparison below.',
        '**Step 4(b) deductions.** Expected tips, overtime or itemized deductions entered here lower withholding on purpose.',
        `**Pre-tax deductions.** 401(k) contributions and pre-tax health premiums reduce the wages withholding is figured on. On a ${usd(k401.salary)} salary, ${usd(k401.pretax)} a year of pre-tax deductions cuts federal withholding from ${usd2(k401.before)} to ${usd2(k401.after)} a check.`,
        '**An old W-4, or none.** A W-4 from 2019 or earlier still uses withholding allowances; an employee with no W-4 on file is treated as single with no adjustments.',
      ],
    },
    {
      h2: 'Two jobs: each employer sees only half the picture',
      body: [
        `A single filer working two jobs at ${usd(even.a)} each owes ${usd(even.tax)} of federal income tax on ${usd(even.a + even.b)}. Each employer gives the full standard deduction and lowest brackets to its own paycheck:`,
      ],
      table: {
        headers: ['Jobs', 'Withheld if Step 2 is skipped', 'Withheld with the Step 2(c) box on both', 'Actual tax'],
        rows: [even, uneven].map((j) => [`${usd(j.a)} + ${usd(j.b)}`, usd(j.neither), usd(j.box), usd(j.tax)]),
        note: 'Single filer, both jobs paid biweekly, standard deduction, no other income.',
      },
      after: [
        `Skipping Step 2 leaves ${usd(even.tax - even.neither)} unwithheld on the even pair and ${usd(uneven.tax - uneven.neither)} on the uneven one. The checkbox matches the tax exactly when the two jobs pay the same and over-collects when they do not. The IRS estimator at irs.gov/W4App works from your actual pay and is the option the form calls most accurate. Our [guide to the 2026 W-4](/guides/w4-2026) walks through each option.`,
      ],
    },
    {
      h2: 'Reading your stub to find the cause',
      list: [
        'Federal line at $0 and FICA lines normal: check the pay level table above, then your W-4 status and exemption.',
        'Federal amount drops after a raise in 401(k) or benefits elections: the pre-tax deductions are doing it.',
        'Federal amount fine on each stub but a balance due every April: look for a second job or a working spouse with Step 2 blank. Our guide to [estimating your refund from a pay stub](/guides/tax-refund-from-paycheck) shows how to check before you file.',
        'Year-to-date federal tax far below what our [paycheck calculator](/paycheck-calculator) estimates for your salary: a new W-4 with an amount in Step 4(c) spreads the shortfall over the remaining checks.',
      ],
    },
  ],
  related: [
    { to: '/guides/w4-2026', label: 'How to fill out the 2026 W-4' },
    { to: '/w4-withholding-calculator', label: 'W-4 withholding calculator' },
    { to: '/guides/bonus-tax-rate-2026', label: 'Bonus tax rate in 2026' },
    { to: '/guides/how-to-read-your-pay-stub', label: 'How to read your pay stub' },
  ],
}
