import { SINGLE, COUPLE, SENIOR, EXTRA_STD } from './seniorScenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const usd2 = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

const s50 = SINGLE.find((r) => r.wages === 50000)
const s90 = SINGLE.find((r) => r.wages === 90000)

export default {
  slug: 'senior-deduction-paycheck',
  category: 'Withholding',
  topic: 'tax',
  published: '2026-12-16',
  modified: '2026-12-16',
  readMins: 6,
  title: 'The $6,000 Senior Deduction and Your Paycheck (2026)',
  h1: 'Working Past 65: The $6,000 Senior Deduction and Withholding',
  description: `Workers 65 and older can deduct up to ${usd(SENIOR)} more in 2026. What it saves by wage level, the phase-out, and how W-4 Step 4(b) adds it to each paycheck.`,
  sources: [
    { label: 'IRS Fact Sheet FS-2025-03: Tax deductions for working Americans and seniors', url: 'https://www.irs.gov/newsroom/working-families-tax-cuts-tax-deductions-for-working-americans-and-seniors' },
    { label: 'IRS Schedule 1-A (Form 1040), Part V: Enhanced Deduction for Seniors', url: 'https://www.irs.gov/pub/irs-pdf/f1040s1a.pdf' },
    { label: 'IRS Form W-4 (2026), Step 4(b) Deductions Worksheet', url: 'https://www.irs.gov/pub/irs-pdf/fw4.pdf' },
    { label: 'IRS Rev. Proc. 2025-32 (2026 standard and additional standard deductions)', url: 'https://www.irs.gov/pub/irs-drop/rp-25-32.pdf' },
    { label: 'IRS Publication 15-T (2026), Percentage Method tables', url: 'https://www.irs.gov/pub/irs-prior/p15t--2026.pdf' },
  ],
  tool: {
    path: '/w4-withholding-calculator',
    label: 'W-4 Withholding Calculator',
    title: 'See the change per paycheck',
    desc: 'Enter your pay and a Step 4(b) amount to see how much less federal tax each check withholds.',
    cta: 'Open the W-4 calculator →',
  },
  intro: [
    `For 2025 through 2028, anyone who turns 65 by the end of the year can claim an extra deduction of up to **${usd(SENIOR)}**, or ${usd(SENIOR * 2)} for a married couple who both qualify. It comes on top of the older additional standard deduction for age 65, which is ${usd(EXTRA_STD.single)} for a single filer in 2026, and it is available whether or not you itemize.`,
    'The paycheck does not pick this up by itself. Employer withholding tables do not know your age, so a working senior has to enter the deduction on Form W-4 to see it during the year. Otherwise it shows up as a smaller tax bill or a larger refund at filing time.',
  ],
  sections: [
    {
      h2: 'How much the deduction is worth',
      body: [
        'A single filer age 65 or older, with wages as the only income:',
      ],
      table: {
        headers: ['2026 wages', 'Senior deduction', 'Federal tax it saves', 'Federal tax after it', 'Withheld, W-4 with no entries', 'Withheld, $6,000 in Step 4(b)'],
        rows: SINGLE.map((r) => [usd(r.wages), usd(r.ded), usd(r.saved), usd(r.tax), usd(r.wDefault), r.step4b ? usd(r.wSenior) : 'Not entered (income over $75,000)']),
        note: 'Tax uses the 2026 brackets, the $16,100 standard deduction and the $2,050 additional standard deduction for a single filer 65 or older. Withholding from Pub. 15-T (2026), paid biweekly. Social Security benefits and other income are not included; they can raise MAGI and change the result.',
      },
      after: [
        `At ${usd(s50.wages)} the deduction cuts the year's federal tax by ${usd(s50.saved)}. Adding ${usd(SENIOR)} in Step 4(b) lowers withholding by ${usd2(s50.perCheck)} a check, close to that amount over the year. The default withholding is higher than the actual tax at every level shown, partly because the tables also leave out the age-65 additional standard deduction.`,
      ],
    },
    {
      h2: 'The phase-out above $75,000',
      body: [
        `Schedule 1-A reduces the ${usd(SENIOR)} by 6% of modified adjusted gross income over $75,000 ($150,000 for joint filers). It disappears at $175,000 for a single filer. At ${usd(s90.wages)} the deduction is ${usd(s90.ded)}, still worth ${usd(s90.saved)} because that income is taxed at 22%.`,
        'A married couple must file jointly to claim it, and each spouse 65 or older needs a valid Social Security number. For a couple who are both 65 or older, with one spouse working:',
      ],
      table: {
        headers: ['Joint wages', 'Senior deduction (both spouses)', 'Federal tax it saves'],
        rows: COUPLE.map((r) => [usd(r.wages), usd(r.ded), usd(r.saved)]),
        note: 'Married filing jointly, 2026 standard deduction of $32,200 plus $1,650 additional standard deduction for each spouse 65 or older. Wages only.',
      },
    },
    {
      h2: 'Putting it on the W-4',
      list: [
        `The 2026 Step 4(b) Deductions Worksheet has a line for it: ${usd(SENIOR)} for you and ${usd(SENIOR)} for a spouse who is 65 or older before the end of the year, if total income is under $75,000 ($150,000 joint).`,
        'If you take the standard deduction and have no other entries, the worksheet total is just that amount, which goes in Step 4(b).',
        'With income above those limits, the worksheet leaves the line out, so the reduced deduction arrives with your return instead.',
        'Our [2026 W-4 guide](/guides/w4-2026) covers the other steps of the form.',
      ],
    },
  ],
  related: [
    { to: '/guides/w4-2026', label: 'How to fill out the 2026 W-4' },
    { to: '/w4-withholding-calculator', label: 'W-4 withholding calculator' },
    { to: '/guides/why-is-federal-withholding-so-low', label: 'Why federal withholding is low' },
    { to: '/guides/no-tax-on-overtime', label: 'No tax on overtime: the 2026 deduction' },
  ],
}
