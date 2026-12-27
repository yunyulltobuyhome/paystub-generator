import { SALARY, SINGLE_ROWS, SINGLE_TAX, EVEN, UNEVEN } from './w4Scenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const usd2 = (n) => '$' + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
const gap = (n) => (Math.round(n) === 0 ? 'even' : n > 0 ? `${usd(n)} refund` : `${usd(-n)} owed`)

const base = SINGLE_ROWS[0].perCheck
const coupleRows = (c) => c.options.map((o) => [o.label, usd(o.withheld), usd(c.tax), gap(o.gap)])

export default {
  slug: 'w4-2026',
  category: 'Form guide',
  topic: 'tax',
  published: '2026-12-11',
  modified: '2026-12-11',
  readMins: 8,
  title: 'How to Fill Out a W-4 in 2026: What Each Step Does to Your Pay',
  h1: 'How to Fill Out the 2026 W-4, Step by Step',
  description: `What each W-4 step does to a ${usd(SALARY)} paycheck, from the IRS 2026 withholding tables: dependents, Step 4(b) for overtime and tips, exempt, two-earner couples.`,
  sources: [
    { label: 'IRS Form W-4 (2026), Employee\'s Withholding Certificate', url: 'https://www.irs.gov/pub/irs-pdf/fw4.pdf' },
    { label: 'IRS Publication 15-T (2026), Federal Income Tax Withholding Methods', url: 'https://www.irs.gov/pub/irs-prior/p15t--2026.pdf' },
    { label: 'IRS Rev. Proc. 2025-32 (2026 brackets and standard deduction)', url: 'https://www.irs.gov/pub/irs-drop/rp-25-32.pdf' },
  ],
  tool: {
    path: '/w4-withholding-calculator',
    label: 'W-4 Withholding Calculator',
    title: 'Try your own W-4 entries',
    desc: 'Enter your pay, filing status and W-4 steps to see the federal withholding on each paycheck.',
    cta: 'Open the W-4 calculator →',
  },
  intro: [
    'The W-4 tells your employer how much federal income tax to take from each paycheck. Most people only need Step 1 (name and filing status) and Step 5 (signature). Steps 2 to 4 are for second jobs, working spouses, children, other income and deductions, and each one moves your paycheck by a predictable amount.',
    `We ran every step through the 2026 withholding tables in IRS Publication 15-T for a single worker earning ${usd(SALARY)}, paid every two weeks. With no extra entries, the employer withholds **${usd2(base)} a check**, which adds up to ${usd(base * 26)} for the year. That matches the ${usd(SINGLE_TAX)} of federal income tax our engine computes on the same salary, so a simple single filer with one job ends the year roughly even.`,
  ],
  sections: [
    {
      h2: 'The five steps on one page',
      list: [
        '**Step 1, personal information.** Name, address, Social Security number and filing status: single or married filing separately, married filing jointly, or head of household. The status sets which withholding table your employer uses.',
        '**Step 2, multiple jobs or spouse works.** Only if you hold more than one job at once, or you file jointly and your spouse also works. There are three ways to complete it, compared further down for a couple and in our [two jobs W-4 guide](/guides/two-jobs-w4) for one person.',
        '**Step 3, dependents and other credits.** Only if your total income will be $200,000 or less ($400,000 joint): $2,200 for each qualifying child under 17 and $500 for each other dependent, plus other credits you expect.',
        '**Step 4, other adjustments.** (a) income with no withholding, such as interest or retirement income; (b) deductions beyond the standard deduction, from the worksheet on page 4; (c) any extra dollar amount you want withheld each check.',
        '**Step 5, sign and date.** The form is not valid without a signature. An employer who does not get a properly completed form withholds as if you were single with no other entries.',
      ],
      after: [
        'With two or more jobs, fill in Steps 3 to 4(b) on one W-4 only, ideally the one for the highest-paying job, and leave them blank on the others.',
      ],
    },
    {
      h2: `What each entry does to a ${usd(SALARY)} paycheck`,
      body: [
        'Same worker, one change at a time. Withholding follows Worksheet 1A of Publication 15-T: the employer annualizes the check, adds Step 4(a), subtracts Step 4(b) and a built-in $8,600 allowance, applies the table, then takes off Step 3 and adds Step 4(c).',
      ],
      table: {
        headers: ['W-4 entry', 'Withheld per biweekly check', 'Change per check'],
        rows: SINGLE_ROWS.map((r) => [r.step, usd2(r.perCheck), r.perCheck === base ? '(baseline)' : `${r.perCheck > base ? '+' : '−'}${usd2(Math.abs(r.perCheck - base))}`]),
        note: 'Single filer, $60,000 a year, 26 pay periods. Computed from the 2026 Annual Percentage Method tables (Pub. 15-T, standard schedule).',
      },
      after: [
        'Step 3 is a straight dollar credit spread across the year: $2,200 divided by 26 checks is $84.62 less withheld each time ([more on Step 3 and dependents](/guides/child-tax-credit-w4)). Steps 4(a) and 4(b) move income instead of tax, so their effect is the amount times your bracket rate, here 12%, divided by 26. That is why a $6,000 deduction only lowers each check by about $27. Step 4(c) is the simplest place to cover tax on [side gig income](/guides/estimated-tax-side-gig) without quarterly payments.',
      ],
    },
    {
      h2: 'Step 4(b) is where the new deductions go',
      body: [
        'The 2026 Deductions Worksheet on page 4 of the form now has its own lines for the deductions that start with 2025 returns. Entering them lets you get the money during the year instead of waiting for a refund:',
      ],
      list: [
        'Qualified tips, up to $25,000, if your total income is under $150,000 ($300,000 joint). See [no tax on tips](/guides/no-tax-on-tips).',
        'The "and-a-half" part of overtime, up to $12,500 ($25,000 joint), with the same income limits. See [no tax on overtime](/guides/no-tax-on-overtime).',
        'Qualified passenger vehicle loan interest, up to $10,000, under $100,000 of income ($200,000 joint).',
        '$6,000 for each spouse 65 or older, under $75,000 of income ($150,000 joint). See [the senior deduction and your paycheck](/guides/senior-deduction-paycheck).',
        'Student loan interest, deductible IRA contributions and itemized deductions above the standard deduction.',
      ],
      after: [
        'Use estimates you are confident about. Overstating Step 4(b) shrinks withholding below your real tax, and the difference comes due when you file.',
      ],
    },
    {
      h2: 'Two earners: three ways to handle Step 2',
      body: [
        `Step 2 matters because each employer applies the full standard deduction and the bottom brackets to its own paycheck. We tested a married couple earning ${usd(EVEN.high)} and ${usd(EVEN.low)}, both paid biweekly, against the ${usd(EVEN.tax)} of tax they actually owe on ${usd(EVEN.high + EVEN.low)}:`,
      ],
      table: {
        headers: ['How Step 2 is done', 'Withheld for the year', 'Actual tax', 'Result at filing'],
        rows: coupleRows(EVEN),
        note: 'Married filing jointly, standard deduction, no other income. Worksheet amount from the 2026 Form W-4, page 5 (higher job $70,000-$79,999, lower job $50,000-$59,999).',
      },
      after: [
        `Skipping Step 2 is the expensive mistake: the couple is ${usd(-EVEN.options[0].gap)} short. With similar salaries, checking the 2(c) box on both W-4s gets close, which is what the form says to expect.`,
        `The box works less well when pay is lopsided. For a couple earning ${usd(UNEVEN.high)} and ${usd(UNEVEN.low)}:`,
      ],
    },
    {
      h2: 'When the two salaries are far apart',
      table: {
        headers: ['How Step 2 is done', 'Withheld for the year', 'Actual tax', 'Result at filing'],
        rows: coupleRows(UNEVEN),
        note: 'Worksheet amount from the 2026 Form W-4, page 5 (higher job $100,000-$149,999, lower job $20,000-$29,999).',
      },
      after: [
        `Both shortcuts over-withhold here, by several thousand dollars. The checkbox splits the standard deduction and brackets evenly between the jobs, which fits similar salaries; here it taxes much of the ${usd(UNEVEN.high)} salary at 22%, while the couple's joint return never leaves the 12% bracket. The worksheet uses one figure for every higher salary from $100,000 to $149,999, so a couple at the bottom of that band pays in as if they were further up it. The IRS estimator at irs.gov/W4App works from your actual pay and is the option the form calls most accurate.`,
      ],
    },
    {
      h2: 'Claiming exempt: the two-part test',
      body: [
        'You can write "Exempt" on a 2026 W-4 only if both are true: you had no federal income tax liability in 2025, and you expect none in 2026. No liability in 2025 means your total tax on line 24 of the 2025 Form 1040 was zero (or less than certain refundable credits), or your income was below the filing threshold.',
        'An exempt W-4 stops all federal income tax withholding, as the last row of the first table shows, but Social Security and Medicare are still withheld. The exemption lasts one year: a new W-4 is due by **February 16, 2027** to keep it ([what happens if it lapses](/guides/claim-exempt-w4-renewal)). Claiming exempt when you will owe tax means a bill, and possibly a penalty, at filing time. For how the 2027 withholding tables change each check, see [paycheck changes in 2027](/guides/paycheck-changes-2027).',
      ],
    },
    {
      h2: 'When to hand in a new one',
      list: [
        'You marry, divorce, or a spouse starts or stops working.',
        'You take a second job or leave one.',
        'Your stub shows little or no federal tax and you are not sure why. See [why federal withholding can be low or zero](/guides/why-is-federal-withholding-so-low).',
        'A child is born or a dependent ages out of the under-17 credit.',
        'You expect significant tips, overtime or other deductions you have not entered.',
        'Last year ended with a large refund or a balance due. Compare your pay stub\'s year-to-date federal tax against your expected tax with our [paycheck calculator](/paycheck-calculator).',
      ],
    },
  ],
  related: [
    { to: '/w4-withholding-calculator', label: 'W-4 withholding calculator' },
    { to: '/guides/no-tax-on-overtime', label: 'No tax on overtime in 2026' },
    { to: '/guides/no-tax-on-tips', label: 'No tax on tips in 2026' },
    { to: '/tax-refund-calculator', label: 'Tax refund calculator' },
  ],
}
