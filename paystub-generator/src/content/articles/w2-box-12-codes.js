import { STEPS, GROSS, BOX1, BOX3, BOX5, K401, HSA, GTL, TT, DD } from './w2Box12Scenarios.js'

const usd = (n) => (n < 0 ? '-' : '') + '$' + Math.abs(Math.round(n)).toLocaleString('en-US')

export default {
  slug: 'w2-box-12-codes',
  category: 'Tax forms',
  topic: 'stub',
  published: '2026-12-26',
  modified: '2026-12-26',
  readMins: 6,
  title: 'W-2 Box 12 Codes Explained, Including New TP, TT and TA (2026)',
  h1: 'Reading Box 12 on Your 2026 W-2: Every Code and What It Means',
  description: 'W-2 box 12 codes from A to TT, including the new 2026 codes TP (tips), TT (overtime) and TA. A sample W-2 shows why box 1 is lower than box 3 and 5.',
  sources: [
    { label: 'IRS General Instructions for Forms W-2 and W-3 (2026), including the Form W-2 Reference Guide for Box 12 Codes', url: 'https://www.irs.gov/pub/irs-pdf/iw2w3.pdf' },
    { label: 'IRS Publication 15-B (2026), Employer\'s Tax Guide to Fringe Benefits', url: 'https://www.irs.gov/pub/irs-pdf/p15b.pdf' },
  ],
  tool: {
    path: '/paycheck-checker',
    label: 'Paycheck Checker',
    title: 'Match your stub to your W-2',
    desc: 'Enter year-to-date figures from your last pay stub and check the taxes add up.',
    cta: 'Open the paycheck checker →',
  },
  intro: [
    'Box 12 of Form W-2 holds amounts that need their own label, each marked with a one- or two-letter code. Some explain why your taxable wages in box 1 are lower than your pay. Others are there only for information and change nothing on your return.',
    'The 2026 W-2 adds three codes tied to new law: **TP** for cash tips reported to the employer, **TT** for qualified overtime, and **TA** for employer contributions to a Trump account. W-2s for 2026 are the first to carry them, and they are due by February 1, 2027 (see [W-2 deadline and corrections](/guides/w2-deadline-corrections)).',
  ],
  sections: [
    {
      h2: 'The three new codes for 2026',
      list: [
        '**TP: total cash tips reported to the employer.** The W-2 instructions say tips are still generally subject to income tax withholding and Social Security and Medicare. Employers also list the Treasury Tipped Occupation Code in the new box 14b. See [no tax on tips](/guides/no-tax-on-tips) for the deduction.',
        '**TT: total qualified overtime compensation.** Only the amount above the regular rate counts, for example the "half" of time-and-a-half. Overtime stays in box 1 and is still subject to withholding and FICA. See [no tax on overtime](/guides/no-tax-on-overtime).',
        '**TA: employer contributions to a Trump account** for an employee or an employee\'s dependent under a section 128 program. The instructions say employers may contribute up to $2,500 a year beginning July 4, 2026, toward a $5,000 account limit, excluded from the employee\'s income. See [Trump account employer contributions](/guides/trump-account-employer-contribution).',
      ],
    },
    {
      h2: 'Codes you are most likely to see',
      table: {
        headers: ['Code', 'What it reports', 'Effect on taxable wages'],
        rows: [
          ['D', 'Elective deferrals to a 401(k), including a SIMPLE 401(k)', 'Left out of box 1; still in boxes 3 and 5'],
          ['E', 'Elective deferrals to a 403(b)', 'Left out of box 1; still in boxes 3 and 5'],
          ['G', 'Elective deferrals and employer contributions to a 457(b) plan', 'Deferrals included in boxes 3 and 5'],
          ['AA', 'Designated Roth contributions to a 401(k)', 'Included in boxes 1, 3 and 5'],
          ['C', 'Taxable cost of group-term life insurance over $50,000', 'Included in boxes 1, 3 and 5'],
          ['W', 'Employer HSA contributions, including your cafeteria plan contributions', 'Excluded'],
          ['DD', 'Cost of employer-sponsored health coverage', 'Not taxable; information only'],
          ['L', 'Substantiated employee business expense reimbursements', 'The nontaxable part; any excess is in wages'],
          ['J', 'Nontaxable sick pay from a third party, due to your own contributions', 'Not in boxes 1, 3 or 5'],
          ['V', 'Income from exercising nonstatutory stock options', 'Included in boxes 1, 3 and 5'],
          ['TP', 'Cash tips reported to the employer', 'Information; tips are in wages'],
          ['TT', 'Qualified overtime compensation', 'Information; overtime is in wages'],
          ['TA', 'Employer contributions to a Trump account', 'Excluded'],
        ],
        note: 'From the Form W-2 Reference Guide for Box 12 Codes and the box 1 and box 3 instructions (2026). The full guide lists more codes, A through II.',
      },
    },
    {
      h2: 'One W-2, three different wage boxes',
      body: [
        `Here is a sample employee with ${usd(GROSS)} of pay, including overtime, a 6% pre-tax 401(k), a ${usd(HSA)} HSA election through a cafeteria plan, and employer life insurance of $150,000 at age 52. Each line shows how much it moves each box.`,
      ],
      table: {
        headers: ['Item', 'Box 1 (income tax wages)', 'Box 3 (Social Security wages)', 'Box 5 (Medicare wages)'],
        rows: [
          ...STEPS.map(([label, b1, b3, b5]) => [label, usd(b1), usd(b3), usd(b5)]),
          ['Total', usd(BOX1), usd(BOX3), usd(BOX5)],
        ],
        note: `Box 12 on this W-2 would show D ${usd(K401)}, W ${usd(HSA)}, C ${usd(GTL)}, TT ${usd(TT)} and DD ${usd(DD)} (a sample amount).`,
      },
      after: [
        `Box 1 is ${usd(BOX3 - BOX1)} lower than box 3 because the 401(k) deferral skips income tax but not Social Security or Medicare. Neither difference is an error. Our [401(k) paycheck guide](/guides/401k-paycheck) shows the same effect on each paycheck, and the [imputed income guide](/guides/group-term-life-imputed-income) explains the code C amount.`,
      ],
    },
    {
      h2: 'Checking your own W-2',
      list: [
        'Compare box 12 amounts with the year-to-date totals on your last pay stub of the year.',
        'Box 3 plus box 7 (Social Security tips) cannot be more than $184,500 for 2026, the Social Security wage base.',
        'A code DD amount does not mean you owe tax on your health insurance; the instructions state it is not taxable.',
        'A paper W-2 has room for four box 12 entries, so an employee with more codes may receive more than one form.',
      ],
    },
  ],
  related: [
    { to: '/paycheck-checker', label: 'Paycheck checker' },
    { to: '/guides/401k-paycheck', label: 'How a 401(k) changes your paycheck' },
    { to: '/guides/no-tax-on-overtime', label: 'No tax on overtime' },
    { to: '/guides/no-tax-on-tips', label: 'No tax on tips' },
  ],
}
