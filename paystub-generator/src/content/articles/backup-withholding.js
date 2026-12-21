import { ROWS, RATE } from './backupScenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const pct = (n) => Math.round(n * 100) + '%'

const small = ROWS[0]
const big = ROWS[ROWS.length - 1]

export default {
  slug: 'backup-withholding',
  category: 'Taxes',
  topic: 'tax',
  published: '2026-12-21',
  modified: '2026-12-21',
  readMins: 5,
  title: 'Backup Withholding 24%: Why It Happens and How to Stop It',
  h1: 'Backup Withholding: The Flat 24% Taken From 1099 Payments',
  description: 'Backup withholding takes a flat 24% from 1099 payments when your TIN is missing or wrong. What triggers it, how to stop it, and how to claim it back.',
  sources: [
    { label: 'IRS Tax Topic 307, Backup Withholding', url: 'https://www.irs.gov/taxtopics/tc307' },
    { label: 'IRS Publication 15 (2026), Employer\'s Tax Guide (Backup withholding)', url: 'https://www.irs.gov/pub/irs-pdf/p15.pdf' },
    { label: 'IRS Publication 1281, Backup Withholding for Missing and Incorrect Name/TIN(s)', url: 'https://www.irs.gov/pub/irs-pdf/p1281.pdf' },
  ],
  tool: {
    path: '/1099-vs-w2-calculator',
    label: '1099 vs W-2 Calculator',
    title: 'Estimate tax on 1099 income',
    desc: 'Compare self-employment tax and income tax on 1099 pay with the same amount as W-2 wages.',
    cta: 'Open the 1099 vs W-2 calculator →',
  },
  intro: [
    `Backup withholding is federal income tax that a payer must take out of a payment that normally has no withholding. According to IRS Tax Topic 307, the payer withholds at a **flat ${pct(RATE)} rate** when, for example, you do not give a correct taxpayer identification number (TIN).`,
    'It applies to payments reported on Form 1099, such as freelance fees, interest and dividends. It does not apply to regular paychecks. The money is not lost: it counts as federal income tax withheld on your return.',
  ],
  sections: [
    {
      h2: 'When backup withholding starts',
      body: ['Tax Topic 307 lists four situations in which the payer must withhold 24%:'],
      list: [
        'You do not give the payer your TIN in the required manner, often on Form W-9.',
        'The IRS notifies the payer that the TIN you gave is incorrect.',
        'The IRS tells the payer to start withholding on interest or dividends because you underreported them on your return. The IRS does this only after mailing you four notices over at least 120 days.',
        'You fail to certify that you are not subject to backup withholding for underreported interest and dividends.',
      ],
      after: [
        'A TIN is usually a Social Security number, an employer identification number or an individual taxpayer identification number.',
      ],
    },
    {
      h2: 'Payments it can apply to',
      list: [
        'Commissions, fees and other payments to independent contractors (Form 1099-NEC)',
        'Interest (1099-INT), dividends (1099-DIV) and certain government payments (1099-G)',
        'Rents, royalties and other income (1099-MISC)',
        'Broker and barter exchange transactions (1099-B)',
        'Payment card and third party network transactions (1099-K)',
        'Gambling winnings not subject to regular gambling withholding (W-2G)',
      ],
      after: [
        'Publication 15 (2026) states that backup withholding does not apply to wages, pensions, annuities, IRAs, HSAs, long-term-care benefits or real estate transactions. Your W-2 paycheck is handled under the regular W-4 rules instead.',
        'Pub. 15 also notes that for certain payments made in 2026, P.L. 119-21 raised the aggregate reportable payment threshold that backup withholding is tied to from $600 to $2,000, with inflation adjustments after 2026.',
      ],
    },
    {
      h2: 'How 24% compares with the tax actually owed',
      body: [
        'Backup withholding is a flat prepayment, not a calculation of your real tax. Depending on your income, it can be more or less than what you end up owing.',
      ],
      table: {
        headers: ['1099-NEC income', 'Withheld at 24%', 'You receive', 'Federal income tax', 'Self-employment tax', 'Withheld minus total owed'],
        rows: ROWS.map((r) => [usd(r.paid), usd(r.withheld), usd(r.received), usd(r.incomeTax), usd(r.seTax), (r.diff >= 0 ? '+' : '-') + usd(Math.abs(r.diff))]),
        note: 'Estimates for 2026: single filer, standard deduction, no other income, no business expenses, qualified business income deduction applied. State tax not included. A positive number means the 24% covered more than the federal tax; a negative number means more is still due.',
      },
      after: [
        `On ${usd(small.paid)} of freelance income, ${usd(small.withheld)} is withheld while the estimated federal tax is ${usd(small.owed)}. In this example the extra ${usd(small.diff)} would come back as a refund when you file. On ${usd(big.paid)}, the ${usd(big.withheld)} withheld compares with an estimated ${usd(big.owed)} owed.`,
        'These rows assume the 1099 income is your only income. If you also have a W-2 job, a spouse\'s income or investment income, more of the freelance income can fall in higher brackets and the 24% may not cover it.',
        'Self-employment tax is not covered by any withholding from the payer, so freelancers usually still need to plan for it. Our [W-2 vs 1099 guide](/guides/w2-vs-1099) breaks that tax down.',
      ],
    },
    {
      h2: 'How to stop it',
      body: [
        'Tax Topic 307 says you stop backup withholding by fixing the reason it started. That can mean giving the payer your correct TIN, resolving underreported income and paying the amount owed, or filing missing returns.',
        'If a payer tells you the TIN you gave is incorrect, you can usually prevent or stop the withholding by giving the payer your correct name and TIN and certifying that it is correct. If you get a second notice from the same payer, you need to provide verification of your name and TIN. Publication 1281 has the details.',
      ],
    },
    {
      h2: 'Getting the money back',
      body: [
        'Backup withholding appears on your Form 1099. Report it as federal income tax withheld on your return for the year you received the income. It reduces the tax you owe, and any excess is refunded like other withholding.',
        'If the payment went to a partnership or S corporation, only the partners or shareholders can claim their share of the withholding on their own returns. It is not refundable to the business itself.',
      ],
    },
  ],
  related: [
    { to: '/guides/w2-vs-1099', label: 'W-2 vs 1099: take-home pay compared' },
    { to: '/self-employment-tax-calculator', label: 'Self-employment tax calculator' },
    { to: '/guides/tax-refund-from-paycheck', label: 'Estimate your tax refund from a paycheck' },
    { to: '/guides/supplemental-wages', label: 'Supplemental wages withholding' },
  ],
}
