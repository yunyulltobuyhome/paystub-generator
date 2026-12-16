import { UNEVEN, LEVELS, BASE, FLAT_RATE } from './commissionScenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const usd2 = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

const big = UNEVEN.rows.find((r) => r.commission === 6000)
const small = UNEVEN.rows.find((r) => r.commission === 1000)
const overCombined = UNEVEN.combined - UNEVEN.actual
const overFlat = UNEVEN.flat - UNEVEN.actual

export default {
  slug: 'commission-tax',
  category: 'Withholding',
  topic: 'tax',
  published: '2026-12-14',
  modified: '2026-12-14',
  readMins: 6,
  title: 'How Is Commission Taxed? 2026 Withholding Explained',
  h1: 'How Commission Is Taxed and Withheld in 2026',
  description: `Commission is taxed like salary, but withholding can run high: in one 2026 example a rep has ${usd(overFlat)} too much withheld under the 22% method. Monthly figures.`,
  sources: [
    { label: 'IRS Publication 15 (2026), section 7: Supplemental Wages', url: 'https://www.irs.gov/pub/irs-prior/p15--2026.pdf' },
    { label: 'IRS Publication 15-T (2026), Percentage Method tables', url: 'https://www.irs.gov/pub/irs-prior/p15t--2026.pdf' },
    { label: 'IRS Rev. Proc. 2025-32 (2026 brackets and standard deduction)', url: 'https://www.irs.gov/pub/irs-drop/rp-25-32.pdf' },
  ],
  tool: {
    path: '/bonus-tax-calculator',
    label: 'Bonus Tax Calculator',
    title: 'Check one commission payment',
    desc: 'Commission paid separately follows the same withholding rules as a bonus. Enter the amount and your salary to see what comes out.',
    cta: 'Open the calculator →',
  },
  intro: [
    'Commission is ordinary wage income. On your tax return it is added to your salary and taxed at the same rates, with the same Social Security and Medicare taxes. There is no separate commission tax rate.',
    'What differs is **withholding**. IRS Publication 15 lists commissions as [supplemental wages](/guides/supplemental-wages), so an employer can withhold on them in a different way from regular pay. Depending on the method and how uneven your months are, the amount taken out during the year can be well above the tax you end up owing.',
  ],
  sections: [
    {
      h2: 'The three ways an employer can withhold',
      list: [
        '**Included in regular pay.** When the commission is paid with salary and not shown as a separate amount, the whole check is withheld on as one regular paycheck.',
        `**Flat ${FLAT_RATE * 100}%.** When the commission is identified separately and income tax was withheld from your regular wages this year or last, the employer may withhold a flat 22% from it. No other percentage is allowed.`,
        '**Aggregate method.** The commission is added to the regular wages for the period, withholding is figured on the total as if it were one paycheck, and the amount already withheld from the regular wages is subtracted.',
        'Commission above $1 million in a year is withheld at 37% no matter what your W-4 says.',
      ],
      after: [
        'Social Security, Medicare and, where it applies, state tax come out of commission the same way as from salary.',
      ],
    },
    {
      h2: 'A year with uneven months',
      body: [
        `A single sales rep is paid a ${usd(BASE)} base salary each month plus commission, ${usd(UNEVEN.total)} for the year. Commission is light most months and heavy at the end of each quarter:`,
      ],
      table: {
        headers: ['Month', 'Commission', 'Federal withheld, paid with salary', `Federal withheld, ${FLAT_RATE * 100}% flat on commission`],
        rows: [
          ...UNEVEN.rows.map((r) => [r.month, usd(r.commission), usd2(r.combined), usd2(r.flat)]),
          ['Year', usd(UNEVEN.total - BASE * 12), usd2(UNEVEN.combined), usd2(UNEVEN.flat)],
        ],
        note: 'Single filer, 2026 W-4 with no other entries, paid monthly. Withholding from the Pub. 15-T (2026) Percentage Method tables. Flat column: regular withholding on the base salary plus 22% of the commission.',
      },
      after: [
        `The actual 2026 federal income tax on ${usd(UNEVEN.total)} is ${usd(UNEVEN.actual)}. Paid with salary, withholding comes to ${usd(overCombined)} more than that; withheld at 22% flat, ${usd(overFlat)} more. The extra is not lost. It comes back as part of a refund when the return is filed.`,
      ],
    },
    {
      h2: 'Why big months are over-withheld',
      body: [
        `The withholding tables treat each paycheck as if you earned that much every period. A ${usd(BASE + big.commission)} month is withheld on as if your pay were ${usd((BASE + big.commission) * 12)} a year, which reaches the 22% bracket. A ${usd(BASE + small.commission)} month is withheld as if you made ${usd((BASE + small.commission) * 12)}. The lighter months do not fully offset the heavy ones.`,
        'The flat method over-withholds for a different reason. At this income, much of the commission is actually taxed at 12%, and the standard deduction has already been applied against the base salary, so 22% is more than the commission adds to the tax bill.',
      ],
    },
    {
      h2: 'When commission is steady',
      body: [
        `With the same ${usd(BASE * 12)} base and commission spread evenly across the year, the two methods compare like this:`,
      ],
      table: {
        headers: ['Yearly commission', 'Total pay', 'Withheld, paid with salary', 'Withheld, 22% flat', 'Actual federal tax'],
        rows: LEVELS.map((l) => [usd(l.commission), usd(l.total), usd(l.combined), usd(l.flat), usd(l.actual)]),
        note: 'Single filer, standard deduction, no other income. Equal commission every month.',
      },
      after: [
        'Even pay withheld as regular wages lands on the actual tax because the tables are built from the same brackets and standard deduction. The flat rate still runs ahead, by $1,200 to $3,050 a year in these examples. Once commission is taxed in the 24% bracket or higher (taxable income above $105,700 for a single filer in 2026), the flat rate can fall short instead.',
      ],
    },
    {
      h2: 'Reading a commission check',
      list: [
        'A separate "Commission" line with federal tax close to 22% of it means the flat method is in use.',
        'Commission folded into "Regular" or "Gross" pay means it was treated as one paycheck.',
        'To bring withholding closer to the real tax, an amount can be entered in Step 4(b) of a new W-4 to reduce it, or Step 4(c) to increase it. Our [W-4 guide](/guides/w4-2026) explains each step, and the [paycheck calculator](/paycheck-calculator) shows a regular check.',
        'A sale paid as a bonus follows the same supplemental-wage rules; see the [bonus tax rate guide](/guides/bonus-tax-rate-2026).',
      ],
    },
  ],
  related: [
    { to: '/guides/bonus-tax-rate-2026', label: 'Bonus tax rate in 2026' },
    { to: '/bonus-tax-calculator', label: 'Bonus tax calculator' },
    { to: '/guides/w4-2026', label: 'How to fill out the 2026 W-4' },
    { to: '/guides/why-is-federal-withholding-so-low', label: 'Why federal withholding is low' },
  ],
}
