import { COMPARE } from '../../utils/w2vs1099.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const pct = (n) => (n * 100).toFixed(1) + '%'

const mid = COMPARE[1]
const gapMid = mid.w2.takeHome - mid.c.takeHome

export default {
  slug: 'w2-vs-1099',
  category: 'Self-Employment',
  topic: 'tax',
  published: '2026-12-13',
  modified: '2026-12-13',
  readMins: 7,
  title: 'W-2 vs 1099: Take-Home Pay Compared for 2026',
  h1: 'W-2 vs 1099: Which Pays More After Taxes in 2026?',
  description: `On ${usd(mid.salary)}, a 1099 contractor keeps ${usd(gapMid)} less than a W-2 employee after federal tax in 2026. SE tax, the QBI deduction and the break-even rate.`,
  sources: [
    { label: 'IRS: Self-Employment Tax (Social Security and Medicare Taxes)', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes' },
    { label: 'IRS: Independent Contractor (Self-Employed) or Employee?', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee' },
    { label: 'IRS: Qualified Business Income Deduction', url: 'https://www.irs.gov/newsroom/qualified-business-income-deduction' },
    { label: 'IRS Schedule SE (Form 1040), 2026', url: 'https://www.irs.gov/pub/irs-pdf/f1040sse.pdf' },
    { label: 'IRS Rev. Proc. 2025-32 (2026 brackets, standard deduction and QBI thresholds)', url: 'https://www.irs.gov/pub/irs-drop/rp-25-32.pdf' },
  ],
  tool: {
    path: '/1099-vs-w2-calculator',
    label: '1099 vs W-2 Calculator',
    title: 'Find your break-even contract rate',
    desc: 'Enter a salary and state to see the 1099 rate that leaves you with the same take-home pay.',
    cta: 'Open the 1099 vs W-2 calculator →',
  },
  intro: [
    'A W-2 employee and a 1099 contractor earning the same amount do not take home the same pay. The contractor pays **both halves of Social Security and Medicare**, a 15.3% self-employment tax, while the employee pays 7.65% and the employer covers the rest.',
    'Two deductions close part of that gap: the deductible half of self-employment tax and the 20% qualified business income (QBI) deduction, which wages do not qualify for. The figures below are computed for 2026 from IRS rates.',
  ],
  sections: [
    {
      h2: 'Same income, different take-home',
      body: [
        'Each column is one year of income: a W-2 salary, or 1099 net profit of the same amount with no business expenses.',
      ],
      table: {
        headers: ['Income', 'W-2 take-home', '1099 take-home', '1099 keeps less by'],
        rows: COMPARE.map((r) => [usd(r.salary), usd(r.w2.takeHome), usd(r.c.takeHome), usd(r.w2.takeHome - r.c.takeHome)]),
        note: 'Federal income tax plus Social Security and Medicare only. Single filer, 2026 standard deduction ($16,100), no other income or credits. State and local taxes are not included.',
      },
      after: [
        `The gap is smaller than the 7.65% of extra payroll tax suggests. On ${usd(mid.salary)}, the contractor pays ${usd(mid.c.payrollTax - mid.w2.payrollTax)} more in Social Security and Medicare, but ${usd(mid.w2.incomeTax - mid.c.incomeTax)} less in income tax, thanks to the two deductions below.`,
      ],
    },
    {
      h2: 'Where the difference comes from',
      table: {
        headers: ['On ' + usd(mid.salary), 'W-2 employee', '1099 contractor'],
        rows: [
          ['Social Security and Medicare', usd(mid.w2.payrollTax) + ' (7.65%)', usd(mid.c.payrollTax) + ' (self-employment tax)'],
          ['Deduction for half of SE tax', 'None', usd(mid.c.halfSe)],
          ['QBI deduction', 'None (wages do not qualify)', usd(mid.c.qbiDed)],
          ['Federal income tax', usd(mid.w2.incomeTax), usd(mid.c.incomeTax)],
          ['Federal take-home', usd(mid.w2.takeHome), usd(mid.c.takeHome)],
        ],
        note: `The employer also pays ${usd(mid.w2.employerFica)} of matching Social Security and Medicare for the W-2 employee, plus federal unemployment tax. None of that appears on the employee's pay stub.`,
      },
      list: [
        '**Self-employment tax** is 15.3% (12.4% Social Security plus 2.9% Medicare) on 92.35% of net earnings. The Social Security part stops at the 2026 wage base of $184,500. Below $400 of net earnings, none is due.',
        '**Half of the SE tax is deductible** in figuring adjusted gross income. Employees cannot deduct their share of FICA.',
        '**The QBI deduction** is up to 20% of qualified business income, capped at 20% of taxable income before the deduction. It is taken whether or not you itemize. Starting in 2026, a minimum deduction of $400 applies for taxpayers with at least $1,000 of qualified business income.',
      ],
    },
    {
      h2: 'The 1099 rate that matches a salary',
      body: [
        'To end up with the same federal take-home as a W-2 job, a contractor needs a little more income:',
      ],
      table: {
        headers: ['W-2 salary', '1099 income to match', 'Extra needed', 'Hourly at 2,080 hours'],
        rows: COMPARE.map((r) => [usd(r.salary), usd(r.match), pct(r.match / r.salary - 1), '$' + (r.match / 2080).toFixed(2)]),
        note: 'Federal taxes only, same assumptions as above. 2,080 hours is 40 hours a week for 52 weeks.',
      },
      after: [
        'That number covers taxes only. A W-2 job often comes with paid time off, health insurance, retirement matching and unemployment coverage, and a contractor pays for equipment and unbilled hours. Contractors commonly price well above the tax break-even for that reason. Our [1099 vs W-2 calculator](/1099-vs-w2-calculator) adds your state tax to the comparison.',
      ],
    },
    {
      h2: 'Who decides if you are W-2 or 1099',
      body: [
        'It is not a choice the worker and the company simply agree on. The IRS looks at the whole relationship under the common-law rules, grouped into three kinds of evidence:',
      ],
      list: [
        '**Behavioral control:** does the company control what you do and how you do it?',
        '**Financial control:** who pays expenses, provides tools, and can you make or lose money?',
        '**Type of relationship:** written contracts, benefits, and whether the work is a key part of the business and expected to continue.',
      ],
      after: [
        'If the company controls the work like an employer, the worker is generally an employee no matter what the contract says. Either the business or the worker can ask the IRS for an official determination on Form SS-8, which can take six months or more.',
      ],
    },
    {
      h2: 'Paying tax without an employer',
      list: [
        'Nothing is withheld from 1099 payments, so contractors generally make quarterly estimated payments with Form 1040-ES.',
        'Business expenses reduce net profit, which lowers both SE tax and income tax. The examples above assume none.',
        'Above $201,750 of taxable income ($403,500 married filing jointly) in 2026, the QBI deduction starts to be limited for some businesses.',
        'Our [self-employment tax calculator](/self-employment-tax-calculator) estimates the SE tax and quarterly payment amounts for your own numbers. If a client asks for a Form W-9 and you do not return it, they may have to hold back 24% of each payment as [backup withholding](/guides/backup-withholding).',
      ],
    },
  ],
  related: [
    { to: '/1099-vs-w2-calculator', label: '1099 vs W-2 calculator' },
    { to: '/self-employment-tax-calculator', label: 'Self-employment tax calculator' },
    { to: '/guides/what-is-fica-tax', label: 'What is FICA tax?' },
    { to: '/guides/no-tax-on-overtime', label: 'No tax on overtime: the 2026 deduction' },
  ],
}
