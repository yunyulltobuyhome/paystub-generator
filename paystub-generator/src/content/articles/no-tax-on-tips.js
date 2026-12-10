import { tipsScenario, tipsDeduction, TIPS_CAP, TIPS_PHASEOUT_START } from './tipsDeduction.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')

const WORKERS = [
  { label: 'Restaurant server', wages: 18000, tips: 22000 },
  { label: 'Hairstylist (employee)', wages: 35000, tips: 12000 },
  { label: 'Bartender', wages: 30000, tips: 35000 },
  { label: 'Casino dealer, high earner', wages: 140000, tips: 30000 },
].map((w) => ({ ...w, ...tipsScenario(w) }))

const couple = tipsScenario({ wages: 18000, tips: 22000, otherWages: 60000, status: 'married' })
const server = WORKERS[0]
const bartender = WORKERS[2]
const dealer = WORKERS[3]
const OVER = [0, 25000, 50000, 100000, 150000, 250000]

export default {
  slug: 'no-tax-on-tips',
  category: 'Tax change',
  topic: 'tax',
  published: '2026-12-10',
  modified: '2026-12-10',
  readMins: 7,
  title: 'No Tax on Tips 2026: Who Qualifies, Income Limit and What You Save',
  h1: 'No Tax on Tips in 2026: Who Qualifies and What It Saves',
  description: `Deduct up to ${usd(TIPS_CAP)} of tips through 2028 if your job is on the IRS list of 71 tipped occupations. Savings for five workers, the income limit and W-2 code TP.`,
  sources: [
    { label: 'IRS Schedule 1-A (Form 1040) 2026, Part II', url: 'https://www.irs.gov/pub/irs-pdf/f1040s1a.pdf' },
    { label: 'IRS: Occupations that customarily and regularly received tips on or before Dec. 31, 2024', url: 'https://www.irs.gov/TippedOccupations' },
    { label: 'IRS fact sheet FS-2025-03: deductions for working Americans and seniors', url: 'https://www.irs.gov/newsroom/one-big-beautiful-bill-act-tax-deductions-for-working-americans-and-seniors' },
    { label: 'IRS IR-2025-114: guidance for tips and overtime received in 2025', url: 'https://www.irs.gov/newsroom/treasury-irs-provide-guidance-for-individuals-who-received-tips-or-overtime-during-tax-year-2025' },
    { label: 'IRS Notice 2025-69', url: 'https://www.irs.gov/pub/irs-drop/n-25-69.pdf' },
  ],
  tool: {
    path: '/paycheck-calculator',
    label: 'Paycheck Calculator',
    title: 'See what your tips do to each paycheck',
    desc: 'Tips are still withheld like wages during the year. Enter your total pay to see the federal, state and FICA amounts on each check.',
    cta: 'Open the paycheck calculator →',
  },
  intro: [
    `From 2025 through 2028, tips you earn in an IRS-listed tipped job can be deducted from federal taxable income, up to ${usd(TIPS_CAP)} on a return. A server with ${usd(server.tips)} of tips and ${usd(server.wages)} of hourly wages cuts federal income tax by about **${usd(server.saving)}** for 2026.`,
    'Two details trip people up. The job has to appear on the IRS occupation list, and the cap is per return, so a married couple filing jointly shares one $25,000 limit. The figures below are computed with our tax engine on the 2026 brackets; the rules come from the IRS form and guidance listed at the end.',
  ],
  sections: [
    {
      h2: 'Which jobs qualify',
      body: [
        'Only tips received in an occupation that customarily and regularly received tips on or before December 31, 2024 count. The IRS publishes that list, and each job carries a Treasury Tipped Occupation Code (TTOC). It holds 71 occupations in eight groups:',
      ],
      table: {
        headers: ['Group (TTOC series)', 'Occupations', 'Examples from the list'],
        rows: [
          ['Beverage and food service (100s)', '10', 'Bartenders, wait staff, bussers, cooks, baristas, dishwashers'],
          ['Entertainment and events (200s)', '11', 'Casino dealers, musicians, DJs, digital content creators, ushers'],
          ['Hospitality and guest services (300s)', '4', 'Bellhops, concierges, hotel desk clerks, housekeepers'],
          ['Home services (400s)', '9', 'Handyman work, home electricians and plumbers, locksmiths, tow truck drivers'],
          ['Personal services (500s)', '10', 'Personal care aides, event planners, photographers, tutors, nannies'],
          ['Personal appearance and wellness (600s)', '11', 'Hairstylists, barbers, nail technicians, massage therapists, trainers'],
          ['Recreation and instruction (700s)', '6', 'Golf caddies, tour guides, ski and diving instructors'],
          ['Transportation and delivery (800s)', '10', 'Rideshare and taxi drivers, delivery drivers, valets, movers'],
        ],
        note: 'Counted from the IRS list (page last reviewed June 28, 2026). Check your exact job title and description on the list itself.',
      },
      after: [
        'Two further exclusions apply. Self-employed people in a "specified service trade or business" under section 199A cannot claim it, and neither can employees whose employer is in one. Notice 2025-69 gave transition relief on that point for 2025 only.',
      ],
    },
    {
      h2: 'What counts as a qualified tip',
      list: [
        'Voluntary cash or charged tips paid by customers, including tips you receive through a tip-sharing arrangement.',
        'Tips reported to your employer, which appear on your W-2, plus tips you report yourself on **Form 4137**.',
        'For the self-employed, tips shown on Form 1099-NEC, 1099-MISC or 1099-K, and the deduction cannot exceed your net income from that business.',
      ],
      after: [
        'A service charge the customer has no choice about is not voluntary, so it does not fit the IRS description of a qualified tip.',
      ],
    },
    {
      h2: 'Five tipped workers, run through the 2026 brackets',
      body: [
        `Each worker is a single filer with the ${usd(16100)} standard deduction and no income beyond wages and tips, so wages plus tips equal modified AGI. The last row is a married couple filing jointly where one spouse earns the tips.`,
      ],
      table: {
        headers: ['Worker', 'Wages', 'Tips', 'Deduction', 'Federal tax saved'],
        rows: [
          ...WORKERS.map((w) => [w.label, usd(w.wages), usd(w.tips), usd(w.deduction), usd(w.saving)]),
          ['Server, married filing jointly (spouse earns $60,000)', usd(couple.wages + couple.otherWages), usd(couple.tips), usd(couple.deduction), usd(couple.saving)],
        ],
        note: 'Computed with the MyFreePayStub engine (2026 brackets, Rev. Proc. 2025-32). Saving = federal income tax without the deduction minus tax with it.',
      },
      after: [
        `The server saves a little less than 12% of the tips, because the deduction reaches down into the 10% bracket: of ${usd(server.tips)} deducted, part comes off income taxed at 12% and the rest off income taxed at 10%.`,
        `The bartender earned ${usd(bartender.tips)} in tips but deducts the ${usd(TIPS_CAP)} cap. The dealer is over the cap too, and ${usd(dealer.magi)} of income is ${usd(dealer.magi - TIPS_PHASEOUT_START.single)} past the single threshold, which trims the deduction to ${usd(dealer.deduction)}. At a 24% rate that still saves ${usd(dealer.saving)}, the largest figure in the table.`,
      ],
    },
    {
      h2: 'Where high earners lose it',
      body: [
        `The deduction drops by $100 for each full $1,000 of modified AGI above ${usd(TIPS_PHASEOUT_START.single)}, or ${usd(TIPS_PHASEOUT_START.married)} on a joint return. Because joint filers share the same ${usd(TIPS_CAP)} cap, the full amount runs out at the same distance above each threshold:`,
      ],
      table: {
        headers: ['Income above the threshold', 'Single filer MAGI', 'Joint MAGI', 'Deduction left (from $25,000)'],
        rows: OVER.map((o) => [
          usd(o),
          usd(TIPS_PHASEOUT_START.single + o),
          usd(TIPS_PHASEOUT_START.married + o),
          usd(tipsDeduction(TIPS_CAP, TIPS_PHASEOUT_START.single + o)),
        ]),
        note: 'Schedule 1-A lines 9 to 15. Partial thousands are dropped before multiplying by $100.',
      },
    },
    {
      h2: 'Filing: Schedule 1-A, Part II',
      list: [
        'Employees: from 2026, qualified tips appear in **box 12 of the W-2 with code TP**. Schedule 1-A asks for that amount and for any tips on Form 4137, line 1, and uses the larger of the two for each employer.',
        'Self-employed: the tip amounts come from box 1(b) of Form 1099-NEC, box 13(a) of Form 1099-MISC or box 1(c) of Form 1099-K, capped at the business\'s net profit.',
        'Everyone: a valid Social Security number, and a joint return if married. It works whether you itemize or take the standard deduction.',
        '2025 returns: W-2s did not break tips out yet. The IRS lets employees use the Social Security tips in box 7, and self-employed workers can rely on their own tip logs.',
      ],
    },
    {
      h2: 'Social Security, Medicare and state tax still apply',
      body: [
        `Schedule 1-A only changes federal income tax. Tips remain wages for Social Security and Medicare, so the server above still pays about ${usd(server.ficaOnTips)} of FICA on ${usd(server.tips)} in tips. Your employer keeps withholding as before, so the saving shows up as a smaller tax bill or a larger refund. See [how FICA is calculated](/guides/what-is-fica-tax).`,
        'The deduction is taken after adjusted gross income, so states that start from federal AGI do not pick it up on their own. Whether your state offers a similar break is up to its legislature; check your state revenue department. Our [state paycheck calculators](/states) show what each state takes from wages.',
        'The overtime deduction works the same way and can be claimed alongside this one. See [no tax on overtime](/guides/no-tax-on-overtime).',
      ],
    },
  ],
  related: [
    { to: '/guides/no-tax-on-overtime', label: 'No tax on overtime in 2026: what it saves you' },
    { to: '/paycheck-calculator', label: 'Paycheck calculator, all 50 states' },
    { to: '/tax-refund-calculator', label: 'Tax refund calculator' },
    { to: '/guides/what-is-fica-tax', label: 'What is FICA tax?' },
  ],
}
