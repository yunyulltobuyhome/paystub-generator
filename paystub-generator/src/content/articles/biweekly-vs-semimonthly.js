import { COMPARE, HOURS, FRIDAYS_2027 } from './payFrequency.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const usd2 = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

const m = COMPARE.find((r) => r.salary === 60000)
const twoChecks = m.bw.net * 2
const smMonth = m.sm.net * 2
const jan1 = FRIDAYS_2027.find((c) => c.first === 'Jan 1')
const jan8 = FRIDAYS_2027.find((c) => c.first === 'Jan 8')

export default {
  slug: 'biweekly-vs-semimonthly',
  category: 'Pay Schedules',
  topic: 'pay',
  published: '2026-12-18',
  modified: '2026-12-18',
  readMins: 5,
  title: 'Biweekly vs. Semimonthly Pay: 26 vs. 24 Paychecks Compared',
  h1: 'Biweekly vs. Semimonthly Pay: What Changes on Each Check',
  description: `Biweekly pay means 26 checks a year, semimonthly 24. On ${usd(m.salary)}, take-home is ${usd2(m.bw.net)} vs ${usd2(m.sm.net)} a check, the same for the year. Tables and 2027 calendars.`,
  sources: [
    { label: 'IRS Publication 15-T (2026), Worksheet 1A and Table 3 (pay periods)', url: 'https://www.irs.gov/pub/irs-prior/p15t--2026.pdf' },
    { label: 'IRS Rev. Proc. 2025-32 (2026 brackets and standard deduction)', url: 'https://www.irs.gov/pub/irs-drop/rp-25-32.pdf' },
  ],
  tool: {
    path: '/payroll-calendar',
    label: 'Payroll Calendar Generator',
    title: 'List every payday',
    desc: 'Generate a full-year payday calendar for a biweekly, semimonthly, weekly or monthly schedule, with holiday alerts.',
    cta: 'Open the payroll calendar →',
  },
  intro: [
    '**Biweekly** means every other week, on the same weekday: 26 paychecks in most years. **Semimonthly** means twice a month, usually on fixed dates such as the 15th and the last day: always 24 paychecks.',
    'The salary is the same either way. What changes is the size of each check, how many checks land in a month, and how many hours one check covers for hourly workers.',
  ],
  sections: [
    {
      h2: 'Take-home per check at four salaries',
      table: {
        headers: ['Salary', 'Biweekly gross', 'Biweekly take-home', 'Semimonthly gross', 'Semimonthly take-home'],
        rows: COMPARE.map((r) => [usd(r.salary), usd2(r.bw.gross), usd2(r.bw.net), usd2(r.sm.gross), usd2(r.sm.net)]),
        note: 'Single filer, 2026 W-4 with no other entries. Federal withholding from Pub. 15-T (2026); Social Security and Medicare included; no state tax or benefits.',
      },
      after: [
        'Multiply each take-home figure by its number of checks and the yearly totals are identical. The IRS withholding tables annualize every paycheck by its pay frequency (26 or 24 periods), so neither schedule withholds more over a full year.',
      ],
    },
    {
      h2: 'Budgeting month to month',
      body: [
        `A semimonthly worker on ${usd(m.salary)} receives ${usd2(smMonth)} every month. A biweekly worker receives ${usd2(twoChecks)} in most months, ${usd2(smMonth - twoChecks)} less, and then gets a third check in two months of the year. Rent and other monthly bills line up more easily with semimonthly pay; biweekly pay brings two months with an extra check.`,
        `Which months get three checks depends on the calendar. For a Friday biweekly schedule in 2027:`,
      ],
      list: [
        `First payday Friday, January 8: ${jan8.count} paychecks, with three in ${jan8.threeMonths.join(' and ')}.`,
        `First payday Friday, January 1: ${jan1.count} paychecks, with three in ${jan1.threeMonths.join(', ')}. January 1 is a federal holiday, and employers handle a holiday payday in different ways. Our guide to [pay periods in 2027](/guides/pay-periods-2027) covers every weekday.`,
      ],
    },
    {
      h2: 'Hourly pay on each schedule',
      list: [
        `A biweekly check always covers two full workweeks, ${HOURS.biweekly} hours for a 40-hour schedule.`,
        `A semimonthly period covers 13 to 16 days, so the hours vary. They average ${HOURS.semimonthly.toFixed(2)} hours a check over the year, and a period can split a workweek in two.`,
        'Per-check deductions such as health premiums or a flat 401(k) amount are spread over 24 or 26 checks depending on the schedule, so the same yearly cost looks different on each stub.',
      ],
      after: [
        'To see one check at your own pay, the [paycheck calculator](/paycheck-calculator) accepts either frequency.',
      ],
    },
  ],
  related: [
    { to: '/guides/pay-periods-2027', label: 'How many pay periods in 2027' },
    { to: '/payroll-calendar', label: 'Payroll calendar generator' },
    { to: '/paycheck-calculator', label: 'Paycheck calculator' },
    { to: '/guides/401k-paycheck', label: 'How much a 401(k) lowers your paycheck' },
  ],
}
