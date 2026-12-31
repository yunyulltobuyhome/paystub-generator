import { CARDS, LOW, HIGH } from './fringeScenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const usd2 = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

const c100 = CARDS.find((c) => c.value === 100)

export default {
  slug: 'taxable-fringe-benefits',
  category: 'Benefits',
  topic: 'stub',
  published: '2026-12-24',
  modified: '2026-12-24',
  readMins: 5,
  title: 'Are Employer Gift Cards Taxable? Holiday Gifts and Perks (2026)',
  h1: 'Gift Cards, Holiday Gifts and Other Perks: Which Ones Are Taxed',
  description: `A ${usd(c100.value)} gift card from your employer is taxable wages; about ${usd2(c100.withheld)} can be withheld at the flat rate. A low-value holiday ham can be excluded. Pub. 15-B rules.`,
  sources: [
    { label: 'IRS Publication 15-B (2026), Employer\'s Tax Guide to Fringe Benefits', url: 'https://www.irs.gov/pub/irs-pdf/p15b.pdf' },
  ],
  tool: {
    path: '/bonus-tax-calculator',
    label: 'Bonus Tax Calculator',
    title: 'Tax on a gift or award',
    desc: 'A taxable gift is withheld like a bonus. Enter the amount to see what comes out.',
    cta: 'Open the bonus tax calculator →',
  },
  intro: [
    'Most perks an employer hands out are fringe benefits. Publication 15-B starts from the rule that a fringe benefit is taxable pay unless the law specifically excludes it, and then lists the exclusions.',
    'Two holiday gifts of similar value can be treated very differently. A modest non-cash gift can be excluded as a de minimis benefit. A gift card cannot, no matter how small.',
  ],
  sections: [
    {
      h2: 'The de minimis line',
      body: [
        'A de minimis benefit is one so small, considering how often it is given, that accounting for it would be unreasonable. Pub. 15-B gives examples that can be excluded from wages:',
      ],
      list: [
        'Holiday or birthday gifts, other than cash, with a low fair market value',
        'Flowers, fruit or similar items given for special circumstances such as illness or outstanding performance',
        'Occasional parties or picnics for employees and guests',
        'Occasional tickets for theater or sporting events',
        'Occasional personal use of a company copier that is mostly used for business',
      ],
      after: [
        'Pub. 15-B is explicit that **cash and cash equivalents**, including gift certificates, gift cards and the use of a charge or credit card, are never excludable as de minimis, however little they are worth. Season tickets, a country club membership and weekend use of a company boat or apartment are also on its list of items that do not qualify. Transit passes and work parking follow their own monthly limits; see [commuter benefits](/guides/commuter-benefits-paycheck).',
      ],
    },
    {
      h2: 'What a gift card costs in tax',
      table: {
        headers: ['Gift card', 'Withheld at 22% + 7.65%', `Actual extra tax, ${usd(LOW)} salary`, `Actual extra tax, ${usd(HIGH)} salary`, 'Card value if grossed up'],
        rows: CARDS.map((c) => [usd(c.value), usd2(c.withheld), usd2(c.owed50), usd2(c.owedHigh), usd2(c.grossUp)]),
        note: '2026 federal only, single filer, standard deduction. Withholding assumes the employer uses the flat 22% supplemental rate plus Social Security and Medicare. Actual extra tax is the change in federal income tax plus the 7.65%. The gross-up column is what the employer would need to report for the employee to keep the full card value.',
      },
      after: [
        `On a ${usd(c100.value)} card, ${usd2(c100.withheld)} could be taken out of the next paycheck. For a single filer earning ${usd(LOW)}, the card adds about ${usd2(c100.owed50)} to the year's tax, so part of the withholding comes back at filing. At ${usd(HIGH)} the added tax is about ${usd2(c100.owedHigh)}.`,
        'Employers that want the employee to keep the full card value sometimes gross it up. Our [gross-up guide](/guides/gross-up-net-to-gross) shows the math.',
      ],
    },
    {
      h2: 'How the employer handles it on payroll',
      list: [
        'Pub. 15-B lets the employer add the value of taxable fringe benefits to regular wages for the pay period, or withhold federal income tax on them at the flat 22% supplemental rate.',
        'For noncash benefits, the employer can treat the value as paid each pay period, quarterly, or on another schedule, as long as everything provided in a year is treated as paid by December 31.',
        'That flexibility does not apply to cash fringe benefits, which are taxed on the date they are actually paid.',
        'The value of taxable benefits goes on Form W-2 as wages.',
      ],
      after: [
        'This is why a holiday gift card may show up as its own line on a December pay stub, adding to taxable wages without adding to the deposit. See [supplemental wages](/guides/supplemental-wages) for how the flat rate works.',
      ],
    },
    {
      h2: 'Service awards are a separate rule',
      body: [
        'Pub. 15-B also has an exclusion for achievement awards given for length of service or safety. The award must be tangible personal property, given as part of a meaningful presentation, under conditions that do not suggest disguised pay.',
        'The excludable amount is generally up to $400 a year, or $1,600 for qualified plan awards. Cash, cash equivalents, gift cards and certificates do not qualify, and neither do vacations, meals, lodging, event tickets or securities. An arrangement that lets the employee choose only from a limited set of items picked by the employer is treated differently from a gift card.',
      ],
    },
  ],
  related: [
    { to: '/bonus-tax-calculator', label: 'Bonus tax calculator' },
    { to: '/guides/supplemental-wages', label: 'Supplemental wages withholding' },
    { to: '/guides/gross-up-net-to-gross', label: 'How to gross up a bonus' },
    { to: '/guides/group-term-life-imputed-income', label: 'Imputed income for group life insurance' },
  ],
}
