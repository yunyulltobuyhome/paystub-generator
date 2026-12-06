import { Link } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'
import { FICA } from '../../data/stateTaxRates'
import { ArticleJsonLd, ArticleByline, ToolCTA, RelatedGuides, ArticleDisclaimer } from './blogShared'
import AdSlot from '../AdSlot'
import { AD_SLOTS } from '../../config/ads'

const usd2 = (n) => '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

// Grouped the way stubs group them. Codes vary by payroll provider; these are
// the spellings seen most often.
const GROUPS = [
  {
    title: 'Earnings',
    rows: [
      ['REG', 'Regular hours or salary'],
      ['OT / OT 1.5', 'Overtime, normally 1.5 times the regular rate'],
      ['DT', 'Double time (required in some states, such as California, after 12 hours in a day)'],
      ['HOL', 'Holiday pay'],
      ['PTO / VAC / SICK', 'Paid time off, vacation, sick leave used this period'],
      ['SHIFT / SHF DIFF', 'Shift differential: extra per hour for nights, weekends or similar'],
      ['BON / COMM', 'Bonus / commission (often withheld at the 22% supplemental rate)'],
      ['RETRO', 'Retroactive pay: a correction or raise applied to earlier periods'],
      ['CC TIPS / ALLOC TIPS', 'Card tips paid through payroll / tips allocated by the employer for tax purposes'],
      ['REIMB / PER DIEM', 'Expense reimbursement; usually not taxed if it follows an accountable plan'],
    ],
  },
  {
    title: 'Taxes withheld from you',
    rows: [
      ['FIT / FWT / FITW / FED', 'Federal income tax withholding'],
      ['SS / OASDI / FICA-SS', 'Social Security tax, 6.2% (OASDI stands for Old-Age, Survivors, and Disability Insurance)'],
      ['MED / MEDI / FICA-MED', 'Medicare tax, 1.45%, plus 0.9% on wages over $200,000'],
      ['SIT / SWT / ST', 'State income tax withholding, usually followed by the state code'],
      ['LIT / LWT / CITY / LOCAL', 'City, county or school district income tax'],
      ['SDI / CASDI / VPDI', 'State disability insurance (California, New Jersey, New York, Hawaii, Rhode Island); VPDI is a private plan that replaces it'],
      ['PFL / FLI / PFML / FAMLI', 'Paid family leave contribution, under a different name in each state that has one'],
      ['SUI / SUTA (employee)', 'State unemployment; only Alaska, New Jersey and Pennsylvania take a share from employees'],
    ],
  },
  {
    title: 'Deductions',
    rows: [
      ['401K / 403B / 457', 'Traditional retirement contribution, taken before income tax'],
      ['ROTH / R401K', 'Roth retirement contribution, taken after tax'],
      ['401K CU / CATCH', 'Catch-up contribution for employees 50 and older'],
      ['401K LN / LOAN', 'Repayment of a loan from your 401(k), taken after tax'],
      ['S125 / CAF / SEC125', 'Section 125 (cafeteria plan): health, dental or vision premiums taken before tax'],
      ['HSA / FSA / DCFSA', 'Health savings account / flexible spending / dependent care FSA'],
      ['STD / LTD', 'Short-term / long-term disability insurance premium'],
      ['GTL / GTLI', 'Group-term life insurance: imputed income on employer-paid coverage above $50,000'],
      ['AD&D / ADD', 'Accidental death and dismemberment insurance'],
      ['GARN / CS / LEVY', 'Garnishment, child support order, or tax levy'],
    ],
  },
  {
    title: 'Other labels',
    rows: [
      ['EE / ER', 'Employee share / employer share (ER lines do not come out of your pay)'],
      ['YTD', 'Year-to-date running total from January 1'],
      ['DD / DIR DEP / ADV', 'Direct deposit amount; "advice" is a stub for a direct deposit rather than a check'],
      ['NET', 'Take-home pay after every tax and deduction'],
      ['FUTA / SUTA', 'Federal and state unemployment tax paid by the employer; shown on some stubs for information'],
    ],
  },
]

// Which taxes each common deduction reduces. General federal rules; state
// treatment can differ (noted where the exceptions are well known).
const TAX_EFFECT = [
  ['Traditional 401(k), 403(b), 457', 'Yes', 'No', 'Most states; Pennsylvania does not exclude it', 'Box 12 code D (401k), E (403b), G (457)'],
  ['Roth 401(k)', 'No', 'No', 'No', 'Box 12 code AA'],
  ['Section 125 health, dental, vision', 'Yes', 'Yes', 'Most states', 'Not shown, already left out of boxes 1, 3, 5'],
  ['HSA through payroll', 'Yes', 'Yes', 'Not in California or New Jersey', 'Box 12 code W'],
  ['Health or dependent care FSA', 'Yes', 'Yes', 'Most states', 'Dependent care in box 10'],
  ['GTL imputed income', 'Adds to it', 'Adds to it', 'Usually adds to it', 'Box 12 code C'],
]

const SAMPLE = 2000

export default function PayStubAbbreviations() {
  usePageMeta({
    title: 'Pay Stub Abbreviations and Codes: What Each One Means (2026)',
    description: 'Decode every common pay stub code: FIT, OASDI, SDI, S125, GTL, ER and more, grouped by earnings, taxes and deductions, with which taxes each deduction lowers and where it lands on your W-2.',
    canonicalPath: '/guides/pay-stub-abbreviations',
  })

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <ArticleJsonLd
        headline="Pay Stub Abbreviations and Codes: What Each One Means (2026)"
        description="Common pay stub codes grouped by earnings, taxes and deductions, which taxes each deduction lowers, and where it shows up on the W-2."
        slug="/guides/pay-stub-abbreviations"
      />

      <ArticleByline slug="/guides/pay-stub-abbreviations" />

      <div className="mb-6">
        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full font-semibold">Guide</span>
        <h1 className="text-2xl font-extrabold text-gray-800 mt-3 mb-2">
          Pay Stub Abbreviations and Codes, Decoded
        </h1>
        <p className="text-sm text-gray-400">2026 rates · Grouped as they appear on a stub</p>
      </div>

      <div className="space-y-6 text-sm text-gray-600">
        <p className="leading-relaxed text-base">
          Payroll systems squeeze each line into a few characters, and every provider abbreviates
          differently, so the same Social Security tax can read SS, OASDI or FICA-SS. The codes below
          are grouped the way a stub groups them. If a code is not listed, its position on the stub
          (earnings, taxes or deductions) and the arithmetic test further down usually tell you what it is.
        </p>

        {GROUPS.map((g, gi) => (
          <section key={g.title}>
            <h2 className="text-base font-bold text-gray-800 mb-3">{g.title}</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <tbody>
                  {g.rows.map(([abbr, meaning], i) => (
                    <tr key={abbr} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="p-2 border border-gray-200 font-semibold text-blue-600 w-40 align-top">{abbr}</td>
                      <td className="p-2 border border-gray-200">{meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {gi === 1 && <div className="mt-6"><AdSlot slot={AD_SLOTS.article} /></div>}
          </section>
        ))}

        <section>
          <h2 className="text-base font-bold text-gray-800 mb-3">Codes that mean two different things</h2>
          <ul className="space-y-2 list-disc pl-5">
            <li>
              <strong>MED</strong> can be Medicare tax or a medical insurance premium. If it sits with the
              taxes and equals 1.45% of gross (less any Section 125 premiums), it is Medicare.
            </li>
            <li>
              <strong>DD</strong> on a stub is almost always direct deposit. On a W-2, box 12 code DD is the
              total cost of your employer health coverage, reported for information and not taxed.
            </li>
            <li>
              <strong>STD</strong> is short-term disability on a stub, but some people read it as the standard
              deduction, which never appears on a pay stub.
            </li>
            <li>
              <strong>FICA</strong> sometimes labels a single combined line (7.65%) and sometimes only the
              Social Security part. Check the percentage.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-bold text-gray-800 mb-3">Identifying an unlabeled tax line by arithmetic</h2>
          <p className="leading-relaxed mb-3">
            Payroll taxes with fixed rates give themselves away. On {usd2(SAMPLE)} of gross pay with no
            pre-tax health premiums:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left p-2 border border-gray-200 font-semibold">If the line is</th>
                  <th className="text-right p-2 border border-gray-200 font-semibold">Share of gross</th>
                  <th className="text-left p-2 border border-gray-200 font-semibold">It is</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [SAMPLE * FICA.socialSecurityRate, '6.2%', 'Social Security'],
                  [SAMPLE * FICA.medicareRate, '1.45%', 'Medicare'],
                  [SAMPLE * (FICA.socialSecurityRate + FICA.medicareRate), '7.65%', 'Both, combined as FICA'],
                  [SAMPLE * (FICA.medicareRate + FICA.additionalMedicareRate), '2.35%', 'Medicare including the additional 0.9% (wages over $200,000)'],
                ].map(([amt, share, what], i) => (
                  <tr key={share} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="p-2 border border-gray-200 font-semibold">{usd2(amt)}</td>
                    <td className="p-2 border border-gray-200 text-right">{share}</td>
                    <td className="p-2 border border-gray-200">{what}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="leading-relaxed mt-3">
            Income tax lines will not match a round percentage, because they depend on brackets and your
            W-4. A line that changes from period to period while gross stays the same is usually a
            deduction being started, stopped or caught up.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-gray-800 mb-3">Which taxes each deduction lowers, and where it goes on your W-2</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left p-2 border border-gray-200 font-semibold">Deduction</th>
                  <th className="text-left p-2 border border-gray-200 font-semibold">Federal income tax</th>
                  <th className="text-left p-2 border border-gray-200 font-semibold">Social Security &amp; Medicare</th>
                  <th className="text-left p-2 border border-gray-200 font-semibold">State income tax</th>
                  <th className="text-left p-2 border border-gray-200 font-semibold">W-2</th>
                </tr>
              </thead>
              <tbody>
                {TAX_EFFECT.map((row, i) => (
                  <tr key={row[0]} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    {row.map((cell, j) => (
                      <td key={j} className={`p-2 border border-gray-200 ${j === 0 ? 'font-medium text-gray-700' : ''}`}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="leading-relaxed mt-3">
            "Yes" means the deduction is subtracted before that tax is calculated. This is why a
            traditional 401(k) lowers your income tax but your Social Security line stays the same, and
            why box 1 of a W-2 is usually lower than boxes 3 and 5. The{' '}
            <Link to="/guides/pay-stub-vs-w2" className="text-blue-600 hover:underline">pay stub vs W-2 guide</Link>{' '}
            works through a full example.
          </p>
        </section>

        <ToolCTA
          to="/paycheck-checker"
          title="Check the Numbers Behind the Codes"
          desc="Enter the amounts from your stub to see whether each tax line is in the expected range."
          label="Open Paycheck Checker →"
        />

        <p className="text-xs text-gray-400 leading-relaxed border-t border-gray-200/80 pt-4">
          Abbreviations vary by payroll provider and employer, and this list is not exhaustive. The tax
          treatment table reflects general federal rules; state rules and plan details can differ. When
          a code is unclear, your payroll or HR department can tell you exactly what it covers.
        </p>

        <RelatedGuides items={[
          { to: '/guides/how-to-read-your-pay-stub', label: 'How to Read Your Pay Stub, Line by Line' },
          { to: '/guides/what-is-ytd-on-a-paycheck', label: 'What Is YTD on a Paycheck?' },
          { to: '/guides/what-is-fica-tax', label: 'What Is FICA Tax?' },
        ]} />

        <ArticleDisclaimer />
      </div>
    </div>
  )
}
