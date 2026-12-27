import { SINGLE, OTHER, SS_2026, SS_2027 } from './changes2027.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const usd2 = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const LABEL = { single: 'Single', married: 'Married filing jointly', head: 'Head of household' }

const s75 = SINGLE.find((r) => r.salary === 75000)
const s250 = SINGLE.find((r) => r.salary === 250000)

export default {
  slug: 'paycheck-changes-2027',
  category: 'Withholding',
  topic: 'tax',
  published: '2026-12-19',
  modified: '2026-12-19',
  readMins: 5,
  title: 'Paycheck Changes for 2027: New Withholding Tables Compared',
  h1: 'What Changes on Your Paycheck in 2027',
  description: `The 2027 IRS withholding tables take slightly less from most paychecks. On ${usd(s75.salary)} paid biweekly, federal withholding drops ${usd2(s75.perCheck)} a check. Tables by salary.`,
  sources: [
    { label: 'IRS Publication 15-T (2027), Percentage Method Tables', url: 'https://www.irs.gov/pub/irs-pdf/p15t.pdf' },
    { label: 'IRS Publication 15-T (2026), Percentage Method Tables', url: 'https://www.irs.gov/pub/irs-prior/p15t--2026.pdf' },
    { label: 'IRS Publication 15 (2027), Employer\'s Tax Guide (Social Security wage base $192,300)', url: 'https://www.irs.gov/pub/irs-pdf/p15.pdf' },
    { label: 'IRS Publication 15 (2026), Employer\'s Tax Guide (Social Security wage base $184,500)', url: 'https://www.irs.gov/pub/irs-prior/p15--2026.pdf' },
  ],
  tool: {
    path: '/paycheck-calculator',
    label: 'Paycheck Calculator',
    title: 'Check your current paycheck',
    desc: 'Enter your pay, filing status and state to see each tax on one check.',
    cta: 'Open the paycheck calculator →',
  },
  intro: [
    'Each year the IRS publishes new withholding tables in Publication 15-T, adjusted for inflation. The 2027 edition is marked for use in 2027, so the first paychecks of the year are where any change shows up.',
    'For most workers the change is small: a few dollars more take-home per check. The figures below compare the same salary under the 2026 and 2027 tables.',
  ],
  sections: [
    {
      h2: 'Federal withholding per biweekly check, 2026 vs. 2027',
      table: {
        headers: ['Salary (single)', '2026 withholding', '2027 withholding', 'Less per check', 'Less for the year'],
        rows: SINGLE.map((r) => [usd(r.salary), usd2(r.w26), usd2(r.w27), usd2(r.perCheck), usd(r.year)]),
        note: 'Single filer, 2020-or-later W-4 with no entries in Steps 2 to 4, paid every two weeks. Worksheet 1A with the STANDARD Annual Percentage Method tables from each year\'s Pub. 15-T.',
      },
      after: [
        'The 2027 tables start withholding at a higher amount of wages and widen each bracket. The adjustment allowance built into Worksheet 1A stays at $8,600 for single filers and $12,900 for married filing jointly, so the change comes from the brackets themselves.',
      ],
    },
    {
      h2: 'Other filing statuses',
      table: {
        headers: ['W-4 filing status', 'Salary', '2026 withholding', '2027 withholding', 'Less for the year'],
        rows: OTHER.map((r) => [LABEL[r.status], usd(r.salary), usd2(r.w26), usd2(r.w27), usd(r.year)]),
        note: 'One earner, paid biweekly, no other W-4 entries.',
      },
    },
    {
      h2: 'Social Security: a higher wage base',
      body: [
        `The Social Security wage base rises from ${usd(SS_2026)} in 2026 to ${usd(SS_2027)} in 2027. Below ${usd(SS_2026)}, nothing changes. Above it, 6.2% applies to more of your pay, up to ${usd((SS_2027 - SS_2026) * 0.062)} more for the year, and the paycheck where Social Security stops comes later.`,
        `For a ${usd(s250.salary)} salary, federal withholding drops by ${usd(s250.year)} over 2027 while Social Security rises by ${usd(s250.ssExtra)}. Our [2026 wage base guide](/guides/social-security-wage-base) shows how the cutoff check is figured.`,
      ],
    },
    {
      h2: 'Other items to look at in January',
      list: [
        'Medicare stays at 1.45%, and the 0.9% Additional Medicare Tax still begins above $200,000 of wages from one employer.',
        'A W-4 that claimed exempt from withholding for 2026 must be renewed to stay exempt in 2027. The [2027 W-4](/guides/w4-2027) also raises the Step 3 child amount to $2,300.',
        'A raise, new benefit elections or a new 401(k) percentage often start in January too, which can mask or exaggerate the table change.',
        'Withholding is an estimate of the tax. The [2026 W-4 guide](/guides/w4-2026) explains how to adjust it.',
      ],
    },
  ],
  related: [
    { to: '/guides/w4-2026', label: 'How to fill out the W-4' },
    { to: '/guides/social-security-wage-base', label: 'Social Security wage base' },
    { to: '/guides/pay-periods-2027', label: 'How many pay periods in 2027' },
    { to: '/guides/why-is-federal-withholding-so-low', label: 'Why federal withholding is low' },
  ],
}
