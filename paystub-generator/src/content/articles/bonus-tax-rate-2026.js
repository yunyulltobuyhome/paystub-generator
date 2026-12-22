import { bonusCase, FLAT_RATE, MILLION_RATE } from './bonusScenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const pct = (n) => (n * 100).toFixed(1).replace(/\.0$/, '') + '%'
const settle = (withheld, owed) => {
  const d = Math.round(withheld - owed)
  return d === 0 ? 'even' : d > 0 ? `${usd(d)} back` : `${usd(-d)} more due`
}

const GRID = [45000, 75000, 150000].flatMap((s) => [2000, 10000, 25000].map((b) => bonusCase(s, b)))
const pick = (s, b) => GRID.find((c) => c.salary === s && c.bonus === b)
const low = pick(45000, 25000)
const mid = pick(75000, 10000)
const high = pick(150000, 25000)
const example = bonusCase(75000, 5000)

export default {
  slug: 'bonus-tax-rate-2026',
  category: 'Withholding',
  topic: 'pay',
  published: '2026-12-11',
  modified: '2026-12-11',
  readMins: 7,
  title: 'Bonus Tax Rate 2026: Why Your Bonus Looks Taxed So High',
  h1: 'Bonus Tax Rate in 2026: Withheld vs. What You Owe',
  description: `Federal withholding on a bonus is a flat 22% or the aggregate method, but the tax it adds depends on your bracket. Nine bonuses compared, from ${usd(2000)} to ${usd(25000)}.`,
  sources: [
    { label: 'IRS Publication 15 (2026), section 7: Supplemental Wages', url: 'https://www.irs.gov/pub/irs-prior/p15--2026.pdf' },
    { label: 'IRS Publication 15-T (2026), Federal Income Tax Withholding Methods', url: 'https://www.irs.gov/pub/irs-prior/p15t--2026.pdf' },
    { label: 'IRS Rev. Proc. 2025-32 (2026 brackets and standard deduction)', url: 'https://www.irs.gov/pub/irs-drop/rp-25-32.pdf' },
  ],
  tool: {
    path: '/bonus-tax-calculator',
    label: 'Bonus Tax Calculator',
    title: 'Check your own bonus',
    desc: 'Enter the bonus and your state to see federal, Social Security, Medicare and state tax, and what lands in your account.',
    cta: 'Open the bonus tax calculator →',
  },
  intro: [
    `There is no separate tax rate for bonuses. The IRS treats a bonus as supplemental wages, which changes how much your employer **withholds**, not how much tax you **owe**. Federal withholding is usually a flat ${pct(FLAT_RATE)}, or the "aggregate" method, which can take far more. Social Security and Medicare come out on top.`,
    `What the bonus finally costs is set by your tax bracket when you file. For a single filer on ${usd(75000)}, a ${usd(5000)} bonus has ${usd(example.flat)} of federal tax withheld under the flat method and ${usd(example.fica)} of FICA, leaving ${usd(example.takeHomeFlat)} before any state tax. In that bracket, the flat rate happens to match the tax the bonus adds.`,
  ],
  sections: [
    {
      h2: 'The two ways your employer can withhold',
      body: [
        'Publication 15 gives employers who already withhold from your regular pay a choice when the bonus is paid or itemized separately:',
      ],
      table: {
        headers: ['Method', 'How it works', 'When it hurts'],
        rows: [
          ['Flat rate (1a)', `${pct(FLAT_RATE)} of the bonus, no other percentage allowed, whatever your W-4 says`, 'Over-withholds if you are in the 10% or 12% bracket'],
          ['Aggregate (1b)', 'Bonus added to a regular check, tax figured as if that one big check were normal pay, minus what the regular check already withheld', 'A large bonus looks like a huge salary for that one period'],
          ['Combined, not itemized', 'Bonus and salary paid together with no split: treated as one regular paycheck', 'Same effect as the aggregate method'],
          ['Over $1 million in the year', `${pct(MILLION_RATE)} on the part above $1 million, mandatory`, 'Applies regardless of the W-4'],
        ],
        note: 'IRS Publication 15 (2026), section 7. If no income tax was withheld from your regular wages this year or last year, the employer must use the aggregate method.',
      },
    },
    {
      h2: 'Withheld vs. owed, nine bonuses',
      body: [
        'Single filer, standard deduction, paid every two weeks, bonus paid with a regular check. "Aggregate" uses the 2026 withholding tables in Publication 15-T. "Tax it adds" is the difference in the year\'s federal income tax with and without the bonus.',
      ],
      table: {
        headers: ['Salary', 'Bonus', 'Flat 22% withheld', 'Aggregate withheld', 'Tax it adds', 'Flat method at filing'],
        rows: GRID.map((c) => [usd(c.salary), usd(c.bonus), usd(c.flat), usd(c.aggregate), usd(c.actual), settle(c.flat, c.actual)]),
        note: 'Computed with the MyFreePayStub engine and a Pub. 15-T (2026) Worksheet 1A model. Federal income tax only; FICA and state tax not included.',
      },
      after: [
        `The bracket decides it. On ${usd(45000)}, a ${usd(25000)} bonus adds ${usd(low.actual)} of tax, ${pct(low.actual / low.bonus)} of the bonus, yet the flat method withholds ${usd(low.flat)} and the aggregate method ${usd(low.aggregate)}. Most of that comes back as a refund.`,
        `On ${usd(150000)} the flat rate falls short, because the bonus is taxed at 24%: ${usd(high.actual - high.flat)} more is due at filing on a ${usd(high.bonus)} bonus.`,
      ],
    },
    {
      h2: 'Why the aggregate method takes so much',
      body: [
        `Payroll treats the combined check as if you were paid that much every period. A ${usd(mid.salary)} earner receiving a ${usd(mid.bonus)} bonus with a biweekly check looks, for that one check, like someone earning about ${usd((mid.salary / 26 + mid.bonus) * 26)} a year. The withholding tables then reach rates as high as 35% on that check, far above the 22% bracket the worker is actually in.`,
        `That is why the aggregate column climbs from ${pct(pick(75000, 2000).aggregate / 2000)} of a ${usd(2000)} bonus to ${pct(pick(75000, 25000).aggregate / 25000)} of a ${usd(25000)} one at the same salary, while the tax the bonus adds stays at 22%. The extra is not lost; it is credited against your tax when you file.`,
      ],
    },
    {
      h2: 'Social Security, Medicare and state tax',
      list: [
        'Bonuses are wages for FICA: 6.2% Social Security up to the $184,500 wage base and 1.45% Medicare, plus 0.9% Additional Medicare withheld on wages above $200,000.',
        'If your salary plus bonus crosses $184,500, Social Security stops for the rest of the year, which raises later paychecks.',
        'States tax bonuses as income too, each with its own withholding rules. Our [paycheck calculators by state](/states) show each state\'s 2026 brackets.',
        'Commissions are supplemental wages too and follow the same rules. Our guide to [how commission is taxed](/guides/commission-tax) works through a year of uneven commission checks.',
        'Severance is a supplemental wage as well; see [how severance pay is taxed](/guides/severance-pay-tax) for the effect of a mid-year layoff.',
      ],
    },
    {
      h2: 'Ways to change the outcome',
      list: [
        'If a large refund is likely because you are in the 10% or 12% bracket, the money returns at filing; there is no way to make the employer withhold less than 22% under the flat method.',
        'If you are in the 24% bracket or higher, the flat method under-withholds. An extra amount in Step 4(c) of the W-4 can cover the gap; see [how to fill out the 2026 W-4](/guides/w4-2026).',
        'A pre-tax 401(k) contribution taken from the bonus lowers federal income tax on it, though not FICA.',
        'An employer that wants the employee to receive an exact amount can [gross up the bonus](/guides/gross-up-net-to-gross), dividing the target by one minus the tax rates.',
      ],
    },
  ],
  related: [
    { to: '/bonus-tax-calculator', label: 'Bonus tax calculator' },
    { to: '/guides/w4-2026', label: 'How to fill out the 2026 W-4' },
    { to: '/guides/what-is-fica-tax', label: 'What is FICA tax?' },
    { to: '/paycheck-calculator', label: 'Paycheck calculator' },
  ],
}
