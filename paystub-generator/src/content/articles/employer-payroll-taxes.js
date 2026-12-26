import { TABLE, TEAM, TEAM_TOTAL, TEAM_PAY, employerTaxes, FUTA_GROSS } from '../../utils/employerTaxes.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const usd2 = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const pct = (n) => (n * 100).toFixed(2) + '%'

const r50 = TABLE.find((r) => r.salary === 50000)
const r250 = TABLE.find((r) => r.salary === 250000)
const noCredit = employerTaxes(50000, FUTA_GROSS)

export default {
  slug: 'employer-payroll-taxes',
  category: 'Employers',
  topic: 'pay',
  published: '2026-12-13',
  modified: '2026-12-13',
  readMins: 6,
  title: 'Employer Payroll Taxes in 2026: FICA and FUTA by Salary',
  h1: 'How Much Does an Employer Pay in Payroll Taxes in 2026?',
  description: `For a ${usd(r50.salary)} employee, federal employer payroll taxes come to ${usd(r50.total)} in 2026: matching FICA plus $42 of FUTA. A table by salary, and the caps.`,
  sources: [
    { label: 'IRS Publication 15 (2026), Employer\'s Tax Guide (sections 9 and 14)', url: 'https://www.irs.gov/pub/irs-prior/p15--2026.pdf' },
    { label: 'IRS: Instructions for Form 940 (credit reduction states)', url: 'https://www.irs.gov/forms-pubs/about-form-940' },
  ],
  tool: {
    path: '/employee-cost-calculator',
    label: 'True Cost of an Employee',
    title: 'Add benefits and state taxes',
    desc: 'Estimate the full yearly cost of a hire: wages, employer payroll taxes, benefits and overhead.',
    cta: 'Open the employee cost calculator →',
  },
  intro: [
    'On top of every paycheck, an employer owes its own share of federal payroll taxes. The employee never sees these amounts on the pay stub, but they are part of what each job costs.',
    `For most wages, the federal bill is **7.65% matching FICA plus $42 a year of FUTA** per employee. On a ${usd(r50.salary)} salary that totals ${usd2(r50.total)}, or ${pct(r50.pct)} of pay. The figures below follow IRS Publication 15 for 2026. State unemployment tax is extra and varies by state.`,
  ],
  sections: [
    {
      h2: 'Federal employer taxes at six salary levels',
      table: {
        headers: ['Salary', 'Social Security (6.2%)', 'Medicare (1.45%)', 'FUTA', 'Employer total', 'Share of salary'],
        rows: TABLE.map((r) => [usd(r.salary), usd2(r.ss), usd2(r.medicare), usd(r.futa), usd2(r.total), pct(r.pct)]),
        note: 'One employee, full year, 2026 rates. FUTA assumes the full 5.4% state credit (0.6% net rate). State unemployment tax, workers\' compensation and benefits are not included.',
      },
      after: [
        `The percentage drops at higher pay for two reasons. FUTA stops after the first $7,000 of wages, and the 6.2% Social Security tax stops at the 2026 wage base of $184,500. Medicare has no cap, so a ${usd(r250.salary)} salary still costs the employer ${usd2(r250.medicare)} in Medicare.`,
      ],
    },
    {
      h2: 'The three federal pieces',
      list: [
        '**Social Security, 6.2%.** The employer matches the 6.2% withheld from the employee, on wages up to $184,500 for 2026. Above that, neither side pays more for the year.',
        '**Medicare, 1.45%.** Matched on all wages with no limit. The extra 0.9% Additional Medicare Tax on wages over $200,000 is withheld from the employee only; Publication 15 states there is no employer share.',
        `**FUTA, 6.0% on the first $7,000.** Employers who pay state unemployment tax in full and on time can take a credit of up to 5.4%, leaving 0.6%, or $42 per employee. Without the credit, FUTA on a ${usd(noCredit.salary)} employee would be ${usd(noCredit.futa)} instead of $42.`,
      ],
      after: [
        `So the employer side is almost a mirror of the employee's FICA lines. At ${usd(r250.salary)}, the employee pays ${usd2(r250.employee)} because of the Additional Medicare Tax, while the employer pays ${usd2(r250.total)}.`,
      ],
    },
    {
      h2: 'Example: a four-person payroll',
      body: [
        'A small business with four employees, each paid all year:',
      ],
      table: {
        headers: ['Employee', 'Salary', 'Employer FICA', 'FUTA', 'Federal employer tax'],
        rows: [
          ...TEAM.map((r, i) => [`Employee ${String.fromCharCode(65 + i)}`, usd(r.salary), usd2(r.ss + r.medicare), usd(r.futa), usd2(r.total)]),
          ['Total', usd(TEAM_PAY), usd2(TEAM_TOTAL - TEAM.length * 42), usd(TEAM.length * 42), usd2(TEAM_TOTAL)],
        ],
        note: 'Hypothetical salaries. Full 5.4% FUTA credit assumed.',
      },
      after: [
        `That is ${usd2(TEAM_TOTAL / 26)} per biweekly payroll on top of ${usd(TEAM_PAY)} of wages. FUTA is mostly owed early in the year, because each employee's $7,000 is usually reached within the first few months.`,
      ],
    },
    {
      h2: 'When FUTA applies and how it is paid',
      list: [
        'A business owes FUTA for 2026 if it paid wages of $1,500 or more in any calendar quarter of 2025 or 2026, or had at least one employee on some part of a day in 20 or more different weeks in either year. Household and farm employers have separate tests.',
        'FUTA is reported yearly on Form 940. Deposits are due quarterly once the accumulated tax is more than $500; at $500 or less, it carries over to the next quarter.',
        'In a year when a state is a credit reduction state, employers there get less than the full credit and owe the extra with the fourth-quarter deposit. The Form 940 instructions list those states.',
        'Employer FICA is reported on Form 941 (or 944) along with the employee\'s withheld taxes.',
      ],
    },
    {
      h2: 'Costs this table leaves out',
      body: [
        'State unemployment insurance is usually the largest addition. Each state sets its own rates and wage base, which can differ from the federal $7,000. Workers\' compensation insurance, health benefits, retirement matching and paid leave come on top. Our [employee cost calculator](/employee-cost-calculator) adds those to the federal figures, and the [paycheck calculator](/paycheck-calculator) shows the employee side of the same wages. Families who hire a nanny or housekeeper follow separate household employer rules; see our [nanny tax guide](/guides/nanny-tax-household-employee).',
      ],
    },
  ],
  related: [
    { to: '/employee-cost-calculator', label: 'True cost of an employee' },
    { to: '/guides/what-is-fica-tax', label: 'What is FICA tax?' },
    { to: '/guides/w2-vs-1099', label: 'W-2 vs 1099 take-home pay' },
    { to: '/payroll-calendar', label: 'Payroll calendar generator' },
  ],
}
