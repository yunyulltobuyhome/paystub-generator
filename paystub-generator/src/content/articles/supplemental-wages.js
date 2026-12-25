import { CASES, FLAT, OVER_MILLION } from './supplementalScenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const pct = (n) => (n * 100).toFixed(1) + '%'

const big = CASES.find((r) => r.supplemental === 1200000)
const small = CASES[0]

export default {
  slug: 'supplemental-wages',
  category: 'Withholding',
  topic: 'tax',
  published: '2026-12-16',
  modified: '2026-12-16',
  readMins: 6,
  title: 'Supplemental Wages Explained: 22% and 37% Withholding (2026)',
  h1: 'Supplemental Wages: What Counts and How They Are Withheld',
  description: `Bonuses, commissions, severance and PTO payouts are supplemental wages. The 2026 rules for 22% and 37% withholding, and what each rate means at six pay levels.`,
  sources: [
    { label: 'IRS Publication 15 (2026), section 7: Supplemental Wages', url: 'https://www.irs.gov/pub/irs-prior/p15--2026.pdf' },
    { label: 'IRS Rev. Proc. 2025-32 (2026 brackets and standard deduction)', url: 'https://www.irs.gov/pub/irs-drop/rp-25-32.pdf' },
  ],
  tool: {
    path: '/bonus-tax-calculator',
    label: 'Bonus Tax Calculator',
    title: 'Check a supplemental payment',
    desc: 'Enter a bonus or other one-time payment and your salary to see federal, FICA and state tax on it.',
    cta: 'Open the bonus tax calculator →',
  },
  intro: [
    'Supplemental wages are pay that is not your regular salary or hourly wage. They are taxed as ordinary income on your return, but the IRS lets employers withhold federal income tax on them under separate rules, including a flat 22% rate.',
    `Those rules decide what lands in your account on the day of the payment, not your final tax. For a ${usd(small.salary)} earner, ${pct(FLAT)} withholding on a ${usd(small.supplemental)} bonus takes ${usd(small.withheld)}, while the bonus adds only ${usd(small.added)} to the year's tax.`,
  ],
  sections: [
    {
      h2: 'What IRS Publication 15 treats as supplemental',
      list: [
        'Bonuses, awards and prizes. See our [bonus tax rate guide](/guides/bonus-tax-rate-2026).',
        'Commissions. See [how commission is taxed](/guides/commission-tax).',
        'Severance pay. See [how severance pay is taxed](/guides/severance-pay-tax).',
        'Payments for accumulated sick leave, and a lump sum for unused vacation. See [PTO payout tax](/guides/pto-payout-tax). Disability benefits paid while you are out sick follow separate rules; see [is short-term disability taxable](/guides/sick-pay-disability-tax).',
        'Back pay and retroactive pay increases.',
        'Taxable fringe benefits, such as [employer gift cards](/guides/taxable-fringe-benefits), payments for nondeductible moving expenses, and expense allowances paid under a nonaccountable plan.',
        'Overtime pay and reported tips, though employers may choose to treat these as regular wages instead.',
      ],
    },
    {
      h2: 'Which withholding method applies',
      list: [
        '**Paid together with regular wages, amounts not shown separately:** the whole check is withheld on as one regular paycheck.',
        `**Shown or paid separately, and income tax was withheld from your regular wages this year or last:** the employer may withhold a flat ${pct(FLAT).replace('.0', '')}, with no other percentage allowed, or use the aggregate method (add the payment to regular wages for the period, figure withholding on the total, subtract what was already withheld from the regular wages).`,
        '**Shown separately, but no income tax was withheld from your regular wages this year or last:** only the aggregate method is allowed.',
        `**Supplemental wages above $1 million in the calendar year:** the excess must be withheld at ${pct(OVER_MILLION).replace('.0', '')}, regardless of the W-4. Payments from businesses under common control count toward the $1 million.`,
      ],
      after: [
        'Whatever the income tax method, supplemental wages are subject to Social Security, Medicare and federal unemployment tax.',
      ],
    },
    {
      h2: 'Withheld vs. tax added, from a small bonus to a large one',
      body: [
        'Each row is a single filer with the salary shown and one supplemental payment in 2026, withheld under the flat-rate rules. The last column is the federal income tax the payment actually adds when the return is filed.',
      ],
      table: {
        headers: ['Salary', 'Supplemental pay', 'Federal withheld', 'Effective withholding rate', 'Tax the payment adds', 'Rate it is taxed at'],
        rows: CASES.map((r) => [usd(r.salary), usd(r.supplemental), usd(r.withheld), pct(r.rate), usd(r.added), pct(r.addedRate)]),
        note: '2026 brackets and the $16,100 standard deduction, no other income. Social Security, Medicare and state tax are not included.',
      },
      after: [
        `Withholding runs ahead of the tax at lower incomes and behind it at higher ones. On ${usd(big.supplemental)} of supplemental pay over a ${usd(big.salary)} salary, the first $1 million is withheld at 22% and the rest at 37%, ${usd(big.withheld)} in total, while the payment adds ${usd(big.added)} of tax. The shortfall is still owed with the return, or it can be covered with extra withholding or estimated payments.`,
      ],
    },
    {
      h2: 'Social Security and Medicare on large payments',
      list: [
        'Social Security (6.2%) stops once your wages from an employer reach $184,500 for 2026, so a large payment can end it for the rest of the year.',
        'Medicare (1.45%) has no cap. Employers also withhold the 0.9% Additional Medicare Tax on wages above $200,000.',
        'Our [paycheck calculator](/paycheck-calculator) shows the same taxes on a regular check, and the [W-4 guide](/guides/w4-2026) explains how Step 4(c) adds extra withholding.',
      ],
    },
  ],
  related: [
    { to: '/guides/bonus-tax-rate-2026', label: 'Bonus tax rate in 2026' },
    { to: '/guides/commission-tax', label: 'How commission is taxed' },
    { to: '/guides/severance-pay-tax', label: 'How severance pay is taxed' },
    { to: '/guides/pto-payout-tax', label: 'PTO payout tax' },
  ],
}
