import { SPLITS, MONTHLY, MONTHS, OTHER_WAGES } from './sickPayScenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const pct = (n) => Math.round(n * 100) + '%'

const full = SPLITS[0]
const none = SPLITS[SPLITS.length - 1]

export default {
  slug: 'sick-pay-disability-tax',
  category: 'Payroll',
  topic: 'pay',
  published: '2026-12-25',
  modified: '2026-12-25',
  readMins: 6,
  title: 'Is Short-Term Disability Taxable? Who Paid the Premium Decides',
  h1: 'Short-Term Disability and Sick Pay: When Benefits Are Taxed',
  description: `The same ${usd(MONTHLY * MONTHS)} of short-term disability can be fully taxable or tax-free, depending on who paid the premium and how. IRS Pub. 15-A rules, worked out.`,
  sources: [
    { label: 'IRS Publication 15-A (2027), Employer\'s Supplemental Tax Guide, section 6: Sick Pay Reporting', url: 'https://www.irs.gov/pub/irs-pdf/p15a.pdf' },
  ],
  tool: {
    path: '/paycheck-calculator',
    label: 'Paycheck Calculator',
    title: 'See a reduced paycheck',
    desc: 'Enter a lower monthly amount to see federal withholding and FICA on a partial-pay month.',
    cta: 'Open the paycheck calculator →',
  },
  intro: [
    'IRS Publication 15-A uses the term sick pay for any amount paid under a plan because an employee is temporarily away from work due to injury, sickness or disability. It covers short-term and long-term disability benefits, whether paid by the employer or by an insurance company.',
    'Sick pay is usually subject to Social Security and Medicare and can be subject to income tax. The big exception is the part of a benefit that comes from premiums the employee paid with after-tax money.',
  ],
  sections: [
    {
      h2: 'Four ways the premium can be paid',
      table: {
        headers: ['How the premium is paid', 'Taxable part of benefits', 'Social Security and Medicare', 'Added federal income tax', 'Kept after these taxes'],
        rows: SPLITS.map((s) => [s.label, usd(s.taxable), usd(s.fica), usd(s.incomeTax), usd(s.keep)]),
        note: `${usd(MONTHLY)} a month for ${MONTHS} months (${usd(MONTHLY * MONTHS)}), with ${usd(OTHER_WAGES)} of other wages in the year. 2026 federal figures, single filer, standard deduction. State tax not included.`,
      },
      after: [
        `When the employer pays the premium, all ${usd(full.total)} is taxable and about ${usd(full.keep)} is left after Social Security, Medicare and the added income tax. When the employee pays the whole premium with after-tax dollars, none of the benefit is taxable sick pay and the full ${usd(none.total)} is kept.`,
        'The second row surprises people. Pub. 15-A says contributions made through a cafeteria plan with pre-tax salary reductions count as employer contributions, so benefits bought that way are taxed just as if the employer had paid.',
      ],
    },
    {
      h2: 'Splitting a shared premium',
      body: [
        `If both sides contribute under a group policy, Pub. 15-A figures the taxable share from the percentage of the policy's cost the employer paid over the 3 policy years before the year of the benefit. With a 70% employer share, ${usd(SPLITS[2].perMonthTaxable)} of each ${usd(MONTHLY)} payment is taxable and the rest is not.`,
      ],
    },
    {
      h2: 'When Social Security and Medicare stop',
      list: [
        'Sick pay paid more than 6 calendar months after the last month the employee worked is not subject to Social Security, Medicare or FUTA. Working even one day restarts the 6-month count.',
        'Social Security stops once wages plus sick pay for the year pass the wage base. Medicare has no wage base, so it continues.',
        'Payments to an employee who became entitled to Social Security disability benefits in an earlier year, and does no work for the employer, are exempt from Social Security and Medicare tax.',
        'The 6-month and disability exceptions apply to Social Security and Medicare only. Income tax follows its own rules.',
      ],
    },
    {
      h2: 'Who withholds income tax',
      body: [
        'Sick pay paid by the employer, or by an agent of the employer, has mandatory federal income tax withholding based on the employee\'s Form W-4. An agent that does not pay regular wages may withhold at the flat 22% supplemental rate.',
        'An insurance company that is not the employer\'s agent does not have to withhold income tax. The employee can ask for withholding by giving it Form W-4S. The smallest amount that can be requested is $4 a day, $20 a week or $88 a month, and nothing is withheld if it would leave a payment under $10.',
        'If no income tax is withheld on taxable benefits, it is still owed when you file. Our [estimated tax guide](/guides/estimated-tax-side-gig) covers paying tax that was not withheld.',
      ],
    },
    {
      h2: 'Payments that are not sick pay',
      list: [
        'Workers\' compensation under a workers\' compensation law, which is not subject to employment taxes',
        'Disability retirement payments, which follow the rules for pensions and annuities',
        'Payments for medical and hospital expenses',
        'Accident or health insurance payments unrelated to time away from work, such as for the permanent loss of a body part or function',
      ],
    },
  ],
  related: [
    { to: '/paycheck-calculator', label: 'Paycheck calculator' },
    { to: '/guides/supplemental-wages', label: 'Supplemental wages withholding' },
    { to: '/guides/health-fsa-paycheck', label: 'Health FSA limit 2026' },
    { to: '/guides/what-is-fica-tax', label: 'What is FICA tax?' },
  ],
}
