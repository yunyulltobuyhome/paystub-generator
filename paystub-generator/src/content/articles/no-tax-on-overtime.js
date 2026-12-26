import { overtimeScenario, overtimeDeduction, OT_CAP, OT_PHASEOUT_START } from './overtimeDeduction.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')

const WORKERS = [
  { label: 'Warehouse associate', rate: 22, otHoursPerWeek: 5 },
  { label: 'Electrician', rate: 30, otHoursPerWeek: 8 },
  { label: 'Nurse', rate: 40, otHoursPerWeek: 10 },
  { label: 'Lineworker', rate: 55, otHoursPerWeek: 15 },
].map((w) => ({ ...w, ...overtimeScenario(w) }))

const couple = overtimeScenario({ rate: 40, otHoursPerWeek: 10, status: 'married' })
const lineworker = WORKERS[3]
const nurse = WORKERS[2]
const zeroAt = OT_PHASEOUT_START.single + (OT_CAP.single / 100) * 1000

export default {
  slug: 'no-tax-on-overtime',
  category: 'Tax change',
  topic: 'tax',
  published: '2026-12-08',
  modified: '2026-12-08',
  readMins: 7,
  title: 'No Tax on Overtime 2026: Income Limit, How Much You Save, How to Claim',
  h1: 'No Tax on Overtime in 2026: What It Saves You',
  description: `Only the "half" of time-and-a-half is deductible, up to ${usd(OT_CAP.single)} (${usd(OT_CAP.married)} joint), shrinking above ${usd(OT_PHASEOUT_START.single)} of income. Worked savings for four hourly workers, the phase-out table and the Schedule 1-A steps.`,
  sources: [
    { label: 'IRS Schedule 1-A (Form 1040) 2026, Part III', url: 'https://www.irs.gov/pub/irs-pdf/f1040s1a.pdf' },
    { label: 'IRS IR-2025-114: guidance for tips and overtime received in 2025', url: 'https://www.irs.gov/newsroom/treasury-irs-provide-guidance-for-individuals-who-received-tips-or-overtime-during-tax-year-2025' },
    { label: 'IRS Notice 2025-69', url: 'https://www.irs.gov/pub/irs-drop/n-25-69.pdf' },
    { label: 'IRS Rev. Proc. 2025-32 (2026 brackets and standard deduction)', url: 'https://www.irs.gov/pub/irs-drop/rp-25-32.pdf' },
  ],
  tool: {
    path: '/overtime-calculator',
    label: 'Overtime Pay Calculator',
    title: 'Find your overtime premium first',
    desc: 'Enter your hourly rate and overtime hours. The premium is one third of what the calculator shows as time-and-a-half pay.',
    cta: 'Open the overtime calculator →',
  },
  intro: [
    `"No tax on overtime" is a federal income tax deduction, not an exemption on your paycheck. For 2025 through 2028 you can deduct the extra half you earn for FLSA overtime, up to ${usd(OT_CAP.single)} a year (${usd(OT_CAP.married)} on a joint return). Your employer still withholds as before; the saving arrives when you file.`,
    `For most hourly workers that saving is a few hundred to a couple of thousand dollars. A nurse earning $40 an hour with 10 overtime hours a week saves about **${usd(nurse.saving)}** in federal income tax for 2026. The figures below come from our tax engine and the 2026 brackets, and the rules from the IRS's own form.`,
  ],
  sections: [
    {
      h2: 'Only the "half" counts',
      body: [
        'The deduction covers the pay above your regular rate that the Fair Labor Standards Act requires. At time-and-a-half, that is one third of your total overtime pay. The IRS works this out in its own examples:',
      ],
      table: {
        headers: ['What your pay stub shows', 'Qualified amount', 'IRS example'],
        rows: [
          ['"Overtime premium" of $5,000', '$5,000', 'Andrew, first example'],
          ['Total overtime of $15,000 at 1.5×', '$5,000 (÷ 3)', 'Andrew, second example'],
          ['Total overtime of $20,000 at 2× (employer policy)', '$5,000 (÷ 4)', 'Brad'],
          ['$4,500 paid out for comp time earned at 1.5×', '$1,500 (÷ 3)', 'Diane, public employee'],
        ],
        note: 'Source: IRS IR-2025-114. Double time only counts up to the half the FLSA requires; the rest is employer generosity.',
      },
      after: [
        'Two groups get nothing. Salaried workers classed as exempt have no FLSA overtime to deduct, whatever hours they work. And overtime that only a state law requires does not meet the "required by the FLSA" test in the IRS wording, so overtime paid only because of a state rule, such as California\'s daily overtime after 8 hours in a week that stays under 40 hours, does not qualify.',
      ],
    },
    {
      h2: 'How much you will get back',
      body: [
        `We ran four single filers through the 2026 federal brackets. Each works 40 regular hours for 52 weeks plus overtime in 50 of them, with no other income, so wages are their modified AGI. The saving is federal income tax before and after the deduction, using the ${usd(16100)} standard deduction.`,
      ],
      table: {
        headers: ['Worker', 'Rate / OT hours a week', 'Total wages', 'Qualified premium', 'Deduction', 'Federal tax saved'],
        rows: WORKERS.map((w) => [
          w.label,
          `$${w.rate} / ${w.otHoursPerWeek}`,
          usd(w.wages),
          usd(w.premium),
          usd(w.deduction),
          usd(w.saving),
        ]),
        note: 'Computed with the MyFreePayStub engine (2026 brackets, Rev. Proc. 2025-32). Saving = premium deducted × the bracket it comes out of.',
      },
      after: [
        `The saving is the deduction times your top bracket: 12% for the warehouse associate, 22% for the electrician and the nurse, 24% for the lineworker. The lineworker earned ${usd(lineworker.premium)} of premium but hit two limits. The ${usd(OT_CAP.single)} cap applies first, then ${usd(lineworker.wages)} of income is ${usd(lineworker.wages - OT_PHASEOUT_START.single)} over the threshold, which takes ${usd(Math.floor((lineworker.wages - OT_PHASEOUT_START.single) / 1000) * 100)} off and leaves ${usd(lineworker.deduction)}.`,
        `Married couples often save less per dollar. The same nurse filing jointly, with no other household income, deducts the same ${usd(couple.deduction)} but saves ${usd(couple.saving)}, because joint brackets are twice as wide and the deduction comes out of the 12% band.`,
      ],
    },
    {
      h2: 'The income limit and phase-out',
      body: [
        `The deduction shrinks by $100 for every full $1,000 of modified AGI over ${usd(OT_PHASEOUT_START.single)} (${usd(OT_PHASEOUT_START.married)} joint). Partial thousands are dropped, so ${usd(150999)} loses nothing. For a single filer with the full ${usd(OT_CAP.single)} of premium:`,
      ],
      table: {
        headers: ['Modified AGI', 'Reduction', 'Deduction left'],
        rows: [150000, 160000, 175000, 200000, 250000, zeroAt].map((magi) => [
          usd(magi),
          usd(OT_CAP.single - overtimeDeduction(OT_CAP.single, magi)),
          usd(overtimeDeduction(OT_CAP.single, magi)),
        ]),
        note: 'Schedule 1-A lines 21 to 27. Modified AGI is Form 1040 line 11b plus certain excluded foreign and territory income.',
      },
      after: [
        `A smaller premium disappears sooner. Someone with ${usd(5000)} of premium loses it all once income reaches ${usd(OT_PHASEOUT_START.single + 50000)}, since 50 steps of $100 use it up.`,
      ],
    },
    {
      h2: 'How to claim it',
      list: [
        'Find the amount. For 2026 your W-2 reports qualified overtime in box 12 with code **TT** (see [all W-2 box 12 codes](/guides/w2-box-12-codes)). Contractors paid overtime see it in box 1d of Form 1099-NEC or box 14 of Form 1099-MISC.',
        'Fill in Part III of **Schedule 1-A** and attach it to Form 1040. You do not need to itemize; the deduction sits alongside the standard deduction.',
        'Use a valid Social Security number, and if you are married, file jointly. Married filing separately cannot claim it.',
        'For 2025 returns, W-2s did not split overtime out. Notice 2025-69 lets you use a pay stub or employer statement, and divide total time-and-a-half pay by 3 if only the total is shown.',
      ],
      after: [
        'If you expect a large deduction and would rather have the money during the year, the W-4 has a line for deductions beyond the standard deduction (Step 4(b)); see [how to fill out the 2026 W-4](/guides/w4-2026). Our [W-4 calculator](/w4-withholding-calculator) shows what a change does to each paycheck.',
      ],
    },
    {
      h2: 'What it does not change',
      list: [
        '**Social Security and Medicare.** Schedule 1-A is an income tax form. The 7.65% FICA withholding on overtime stays the same. See [what FICA covers](/guides/what-is-fica-tax).',
        '**Your paycheck.** Overtime is still withheld at your normal rate, so each stub looks the same as before.',
        '**State income tax.** The deduction is taken after adjusted gross income, so states that start from federal AGI do not pick it up automatically. Each state decides whether to offer its own version; check your state revenue department. Our [state paycheck calculators](/states) show what each state takes from your wages.',
        '**The years.** It runs for tax years 2025 through 2028 unless Congress extends it.',
        '**Tips.** Tipped workers get a separate deduction of up to $25,000 that can be claimed alongside this one. See [no tax on tips](/guides/no-tax-on-tips).',
      ],
    },
  ],
  related: [
    { to: '/overtime-calculator', label: 'Overtime pay calculator (time-and-a-half and double time)' },
    { to: '/guides/how-to-calculate-overtime', label: 'How to calculate overtime under the FLSA' },
    { to: '/w4-withholding-calculator', label: 'W-4 withholding calculator' },
    { to: '/tax-refund-calculator', label: 'Tax refund calculator' },
  ],
}
