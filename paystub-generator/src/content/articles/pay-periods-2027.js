import { biweeklyCycles, weeklyByWeekday } from './payCalendar.js'

const YEAR = 2027
const usd2 = (n) => '$' + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')

const cycles = biweeklyCycles(YEAR)
const weekly = weeklyByWeekday(YEAR)
const longCycle = cycles.find((c) => c.count === 27)
const FREQS = [
  ['Weekly', 52], ['Biweekly (every other week)', 26], ['Semimonthly (twice a month)', 24], ['Monthly', 12],
]
const SALARIES = [40000, 60000, 90000]

export default {
  slug: 'pay-periods-2027',
  category: 'Pay calendar',
  topic: 'pay',
  published: '2026-12-12',
  modified: '2026-12-12',
  readMins: 5,
  title: 'How Many Pay Periods in 2027? 3-Paycheck Months by Payday',
  h1: 'Pay Periods in 2027: Counts, Paydays and Three-Paycheck Months',
  description: `Most 2027 biweekly schedules have 26 paydays; a Friday cycle starting January 1 has 27. Three-paycheck months for every schedule, plus weekly counts.`,
  sources: [
    { label: 'IRS Publication 15-T (2026), Table 3: pay periods per year', url: 'https://www.irs.gov/pub/irs-prior/p15t--2026.pdf' },
  ],
  tool: {
    path: '/payroll-calendar',
    label: 'Payroll Calendar Generator',
    title: 'Print your own 2027 pay calendar',
    desc: 'Pick your pay frequency and first payday to list every payday in the year.',
    cta: 'Open the payroll calendar →',
  },
  intro: [
    `Standard payroll counts are 52 weekly, 26 biweekly, 24 semimonthly and 12 monthly pay periods a year; those are the figures the IRS withholding tables use. The calendar does not always agree. ${YEAR} starts on a Friday and is not a leap year, so it contains 53 Fridays, and a biweekly schedule that pays on Friday, January 1 reaches **27 paydays**.`,
    'For budgeting, the more useful number is which months bring a third biweekly check, or a fifth weekly one. The tables below list both for every weekday schedule. All dates are computed directly from the 2027 calendar.',
  ],
  sections: [
    {
      h2: 'Biweekly paydays in 2027, by schedule',
      body: [
        'A biweekly payroll has two possible cycles for each weekday, depending on whether the first payday falls in the first or second week of January.',
      ],
      table: {
        headers: ['Payday', 'First 2027 payday', 'Paydays in 2027', 'Months with 3 paychecks'],
        rows: cycles.map((c) => [c.weekday, c.first, String(c.count), c.threeMonths.join(', ')]),
        note: 'Computed from the 2027 calendar. Assumes paydays are not moved for holidays.',
      },
      after: [
        `Every schedule gets two three-paycheck months except the Friday cycle that starts on ${longCycle.first}, which gets three: ${longCycle.threeMonths.join(', ')}. That cycle is the 27-paycheck one.`,
        'January 1 is New Year\'s Day. An employer that moves a holiday payday to the business day before would pay that check on Thursday, December 31, 2026. The check then counts as 2026 pay on your W-2, and 2027 has 26 paydays after all. Your employer\'s payroll calendar settles which applies.',
      ],
    },
    {
      h2: 'Weekly paydays and five-paycheck months',
      table: {
        headers: ['Weekly payday', 'Paydays in 2027', 'Months with 5 paychecks'],
        rows: weekly.map((w) => [w.weekday, String(w.count), w.fiveMonths.join(', ')]),
        note: 'Computed from the 2027 calendar.',
      },
      after: [
        'Friday is the only weekday with 53 occurrences in 2027, so weekly Friday payrolls run one extra time, with the same January 1 holiday caveat as above.',
      ],
    },
    {
      h2: 'What each frequency pays per check',
      body: [
        'For a salaried worker, the yearly salary is divided by the standard number of periods. Gross pay per check before taxes and deductions:',
      ],
      table: {
        headers: ['Frequency', 'Periods', ...SALARIES.map((s) => `$${s.toLocaleString('en-US')} salary`)],
        rows: FREQS.map(([label, n]) => [label, String(n), ...SALARIES.map((s) => usd2(s / n))]),
        note: 'Annual salary ÷ periods. Hourly workers are paid for hours worked, so their checks follow the calendar instead.',
      },
      after: [
        'Semimonthly checks are about 8% larger than biweekly ones, because the same salary is split 24 ways instead of 26. Biweekly workers make up the difference with those two extra checks a year. Our [biweekly vs semimonthly comparison](/guides/biweekly-vs-semimonthly) shows the take-home side by side.',
        'In a 27-payday year, an employer either keeps the usual check and pays out more in total, or divides the salary by 27 so each check is smaller. The second approach can leave federal withholding short, since the tables still assume 26 periods. Our [27-paycheck years guide](/guides/27-paycheck-years) covers both approaches and every year through 2040.',
      ],
    },
  ],
  related: [
    { to: '/guides/27-paycheck-years', label: 'Which years have 27 paychecks? Every year through 2040' },
    { to: '/payroll-calendar', label: 'Payroll calendar generator' },
    { to: '/paycheck-calculator', label: 'Paycheck calculator' },
    { to: '/guides/why-is-federal-withholding-so-low', label: 'Why federal withholding can be low' },
  ],
}
