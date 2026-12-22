import { BONUS_ROWS, FICA_ROWS, FED, FICA_RATE, FICA_FACTOR, FICA_LIMIT, SS_BASE } from './grossUpScenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const usd2 = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const pct = (n) => +(n * 100).toFixed(2) + '%'

const k = BONUS_ROWS.find((r) => r.net === 1000)
const big = BONUS_ROWS[BONUS_ROWS.length - 1]
const total = FED + FICA_RATE

export default {
  slug: 'gross-up-net-to-gross',
  category: 'Payroll',
  topic: 'pay',
  published: '2026-12-22',
  modified: '2026-12-22',
  readMins: 5,
  title: 'How to Gross Up a Bonus: Net to Gross Pay Formula (2026)',
  h1: 'Grossing Up a Bonus: Working Back From the Check You Want',
  description: `To hand someone a ${usd(k.net)} bonus check in 2026, the gross must be about ${usd2(k.gross)}. The gross-up formula, a table of amounts and the shortcut that falls short.`,
  sources: [
    { label: 'IRS Publication 15 (2026), Employer\'s Tax Guide (supplemental wages; employee\'s portion of taxes paid by employer)', url: 'https://www.irs.gov/pub/irs-pdf/p15.pdf' },
    { label: 'IRS Publication 15-A (2027), Employer\'s Supplemental Tax Guide (Employee\'s Portion of Taxes Paid by Employer)', url: 'https://www.irs.gov/pub/irs-pdf/p15a.pdf' },
  ],
  tool: {
    path: '/net-to-gross-calculator',
    label: 'Net to Gross Calculator',
    title: 'Run your own gross-up',
    desc: 'Enter the take-home amount you want and see the gross pay needed, with state tax included.',
    cta: 'Open the net to gross calculator →',
  },
  intro: [
    'A gross-up means the employer covers the taxes on a payment so the employee receives a set amount. The catch is that tax paid on someone\'s behalf counts as more pay. IRS Publication 15 says that if an employer pays the employee\'s Social Security and Medicare taxes without deducting them, those payments are added to wages and are themselves taxed again.',
    'That loop is why you cannot simply add the tax on top of the amount you want. You divide instead.',
  ],
  sections: [
    {
      h2: 'The divide-by formula',
      body: [
        `When a bonus is paid separately and withheld at the flat ${pct(FED)} supplemental rate from Pub. 15, the federal rates add up to ${pct(total)}: ${pct(FED)} income tax withholding, 6.2% Social Security and 1.45% Medicare.`,
        `**Gross = desired net ÷ (1 − ${total.toFixed(4)})**, or desired net ÷ ${(1 - total).toFixed(4)}. For ${usd(k.net)} in hand, that is ${usd(k.net)} ÷ ${(1 - total).toFixed(4)}, or ${usd2(k.gross)} rounded up to the cent.`,
        'If state or local tax is withheld from the bonus too, add that rate to the total before dividing.',
      ],
    },
    {
      h2: 'Gross needed for common bonus checks',
      table: {
        headers: ['Check you want', 'Gross bonus', 'Federal 22%', 'Social Security', 'Medicare', 'Check after tax'],
        rows: BONUS_ROWS.map((r) => [usd(r.net), usd2(r.gross), usd2(r.fed), usd2(r.ss), usd2(r.med), usd2(r.check)]),
        note: `2026 federal only. Assumes the employee already has income tax withheld from regular pay (so the flat 22% method is allowed), has not reached the ${usd(SS_BASE)} Social Security wage base and is under the Additional Medicare Tax threshold. Each line rounded to the cent, so the result can be a cent over.`,
      },
      after: [
        `Withholding is not the final tax. The employee's actual tax on the bonus depends on their whole year, as our [bonus tax rate guide](/guides/bonus-tax-rate-2026) shows.`,
      ],
    },
    {
      h2: 'Why adding the tax on top falls short',
      body: [
        `A frequent shortcut is to multiply the amount by 1.${(total * 10000).toFixed(0)}, treating ${pct(total)} as tax on the net. That taxes the net amount but not the extra dollars added to cover it.`,
      ],
      table: {
        headers: ['Check you want', 'Shortcut gross', 'Check it produces', 'Short by'],
        rows: BONUS_ROWS.map((r) => [usd(r.net), usd2(r.naive), usd2(r.naiveNet), usd2(r.shortBy)]),
      },
      after: [
        `On a ${usd(big.net)} target the shortcut leaves the check ${usd2(big.shortBy)} light. Dividing by ${(1 - total).toFixed(4)} closes the gap.`,
      ],
    },
    {
      h2: 'When only Social Security and Medicare are covered',
      body: [
        `Some employers, household employers for example, agree to pay just the employee's share of Social Security and Medicare. Pub. 15-A explains the math: divide the stated pay by ${FICA_FACTOR} (1 − 0.0765). The result is the wage reported in boxes 1, 3 and 5 of Form W-2, and it is also the wage for federal income tax withholding and FUTA.`,
      ],
      table: {
        headers: ['Stated pay', 'Wages to report', 'Social Security (box 4)', 'Medicare (box 6)'],
        rows: FICA_ROWS.map((r) => [usd2(r.stated), usd2(r.wages), usd2(r.ss), usd2(r.med)]),
        note: 'The first row matches the worked example in Pub. 15-A. The employer reports these amounts as withheld and also pays its own matching share.',
      },
      after: [
        `This simple division works while stated pay stays at or below the wage base times ${FICA_FACTOR}, which is ${usd2(FICA_LIMIT)} for 2026 using the ${usd(SS_BASE)} base. Above that, Pub. 15-A uses a separate calculation, because Social Security tax stops at the wage base while Medicare continues.`,
      ],
    },
    {
      h2: 'Limits of a flat-rate gross-up',
      list: [
        'Pub. 15 allows the flat 22% only when income tax was withheld from the employee\'s regular wages in the current or preceding year; otherwise the bonus is added to regular wages and withheld under the tables.',
        'Supplemental wages above $1 million in a calendar year must be withheld at 37%, so the divisor changes.',
        'Pub. 15-A notes its gross-up method does not account for an employer paying the Additional Medicare Tax for the employee.',
        `Once the employee passes the ${usd(SS_BASE)} wage base, Social Security drops out and the divisor gets smaller.`,
      ],
      after: [
        'To check the withholding on a grossed-up amount, run the gross figure through our [bonus tax calculator](/bonus-tax-calculator).',
      ],
    },
  ],
  related: [
    { to: '/net-to-gross-calculator', label: 'Net to gross calculator' },
    { to: '/bonus-tax-calculator', label: 'Bonus tax calculator' },
    { to: '/guides/bonus-tax-rate-2026', label: 'Bonus tax rate 2026' },
    { to: '/guides/supplemental-wages', label: 'Supplemental wages withholding' },
  ],
}
