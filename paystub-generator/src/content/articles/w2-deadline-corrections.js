import { TIERS, PENALTY_ROWS, INTENTIONAL, DEMIN_ROWS, SAFE_ROWS, ERR_EXAMPLE } from './w2DeadlineScenarios.js'

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')
const usd2 = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export default {
  slug: 'w2-deadline-corrections',
  category: 'Tax forms',
  topic: 'stub',
  published: '2026-12-30',
  modified: '2026-12-30',
  readMins: 6,
  title: 'When Do W-2s Come Out? The February 1, 2027 Deadline and W-2c',
  h1: 'Your 2026 W-2: When It Is Due, What If It Is Late, and How Errors Get Fixed',
  description: `2026 W-2s are due to employees and the SSA by February 1, 2027. Late forms can cost employers $${TIERS[0].per} to $${TIERS[2].per} each, per copy. What to do if yours is missing.`,
  sources: [
    { label: 'IRS General Instructions for Forms W-2 and W-3 (2026), including Forms W-2c and W-3c', url: 'https://www.irs.gov/pub/irs-pdf/iw2w3.pdf' },
    { label: 'IRS Tax Topic 154, Form W-2 and Form 1099-R (what to do if incorrect or not received)', url: 'https://www.irs.gov/taxtopics/tc154' },
  ],
  tool: {
    path: '/paycheck-checker',
    label: 'Paycheck Checker',
    title: 'Check your year-to-date totals',
    desc: 'Enter the figures from your last 2026 pay stub to see what your W-2 should roughly show.',
    cta: 'Open the paycheck checker →',
  },
  intro: [
    'For wages paid in 2026, the IRS instructions set one date for both copies of Form W-2: **February 1, 2027**. That is the deadline to give Copies B, C and 2 to employees and to file Copy A with the Social Security Administration. An employer meets the employee deadline if the form is properly addressed and mailed by that date, so a mailed W-2 can arrive a few days later.',
    'This guide covers the deadline from both sides: the penalties an employer faces for a late or wrong W-2, and the steps an employee can take when one does not show up or has an error.',
  ],
  sections: [
    {
      h2: 'Dates in the W-2 calendar',
      list: [
        '**February 1, 2027:** W-2s to employees, and Copy A with Form W-3 to the SSA, on paper or electronically.',
        '**Left the job during 2026:** the employer may give the W-2 any time after employment ends, no later than February 1, 2027. If the former employee asks for it, it is due within 30 days of the request or of the final wage payment, whichever is later.',
        '**Extensions:** one 30-day extension to file with the SSA (Form 8809), granted only in limited cases such as a fire or natural disaster. A separate request on Form 15397 can extend the employee deadline, generally by no more than 15 days. Neither is automatic.',
        '**August 1:** the cutoff for the middle penalty tier and for the de minimis correction rule below.',
      ],
      after: [
        'An employer that files at least 10 information returns in a year, counting W-2s and forms such as the 1099 series together, must e-file its W-2s.',
      ],
    },
    {
      h2: 'What a late W-2 costs an employer',
      body: [
        'The penalty depends on how late the correct form is filed. The instructions describe the failure-to-furnish penalty, for employee copies, as an additional penalty with the same amounts, so a form that is late both to the SSA and to the employee can be penalized twice.',
      ],
      table: {
        headers: ['Number of W-2s', ...TIERS.map((t) => `${t.when} ($${t.per} each)`)],
        rows: PENALTY_ROWS.map((r) => [r.n, ...r.tiers.map((t) => `${usd(t.file)} filing, ${usd(t.both)} with furnishing`)]),
        note: 'Amounts for returns due after December 31, 2026, before the yearly maximums. Penalties do not apply to failures due to reasonable cause and not willful neglect.',
      },
      after: [
        `A small business, defined as average annual gross receipts of $5 million or less, has lower yearly maximums. Intentional disregard of the rules carries at least ${usd(INTENTIONAL)} per form with no maximum.`,
      ],
    },
    {
      h2: 'Small errors the rules let go',
      body: [
        'Not every mistake requires a corrected form. A de minimis safe harbor applies when no single dollar amount is off by more than $100 and no amount of tax withheld is off by more than $25. In that case the employer does not have to correct the W-2 to avoid penalties, though an employee can elect out of the safe harbor, and the employer may then have to issue a correction.',
      ],
      table: {
        headers: ['Error on the W-2', 'Inside the safe harbor?'],
        rows: SAFE_ROWS.map((r) => [r.label, r.ok ? 'Yes' : 'No']),
      },
      after: [
        `For scale, the site's tax engine shows that ${usd(ERR_EXAMPLE.err)} of extra Box 1 wages adds ${usd2(ERR_EXAMPLE.tax)} to the 2026 federal income tax of a single filer earning ${usd(ERR_EXAMPLE.wages)}.`,
      ],
    },
    {
      h2: 'Corrections go on Form W-2c',
      body: [
        'A separate de minimis rule covers forms filed on time with errors that are corrected by August 1. It shields the greater of 10 forms or one-half of 1% of the information returns the employer must file for the year.',
      ],
      table: {
        headers: ['Information returns filed for the year', 'Forms covered by the de minimis correction rule'],
        rows: DEMIN_ROWS.map((r) => [r.returns.toLocaleString('en-US'), r.free]),
      },
      after: [
        'Errors in wages, withholding, a name or an SSN are fixed with Form W-2c, sent to the SSA with Form W-3c and given to the employee. The instructions say to file it as soon as possible after the error is found. A W-2c that changes tax amounts may also require an adjusted employment tax return, such as Form 941-X.',
        'A wrong address alone is handled differently: the employer does not file a W-2c with the SSA, and instead reissues the employee copy with the correct address or gives the employee a W-2c showing it.',
        'An employee who received the original W-2 electronically generally gets the W-2c electronically too.',
      ],
    },
    {
      h2: 'If your W-2 has not arrived',
      list: [
        'After February 1, 2027, IRS Tax Topic 154 says to check your IRS online account first, then contact the employer.',
        'If the form still has not come by the end of February, you can call the IRS. Have your name, address, birthdate and taxpayer ID, plus the employer\'s name, address and EIN if you have it. The IRS contacts the employer and sends you Form 4852, a substitute W-2.',
        'Form 4852 lets you file with your own estimate of wages and withholding; the year-to-date totals on a final pay stub are one place those figures appear. Topic 154 notes that Form 4852 cannot be used to figure the deductible amount of qualified overtime or qualified tips.',
        'If the real W-2 arrives later with different numbers, Topic 154 says to file Form 1040-X.',
      ],
      after: [
        'Once the form arrives, our [W-2 box 12 codes guide](/guides/w2-box-12-codes) explains the coded amounts, and the [W-2 vs. 1099 guide](/guides/w2-vs-1099) covers workers who get both forms.',
      ],
    },
  ],
  related: [
    { to: '/paycheck-checker', label: 'Paycheck checker' },
    { to: '/guides/w2-box-12-codes', label: 'W-2 box 12 codes explained' },
    { to: '/guides/w2-vs-1099', label: 'W-2 vs. 1099 take-home pay' },
    { to: '/guides/claim-exempt-w4-renewal', label: 'Exempt W-4 renewal' },
  ],
}
