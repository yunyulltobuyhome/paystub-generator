import { Link } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'
import { FICA, STANDARD_DEDUCTIONS } from '../../data/stateTaxRates'
import { calcFederalTax } from '../../utils/taxCalculator'
import { ArticleJsonLd, ArticleByline, ToolCTA, RelatedGuides, ArticleDisclaimer } from './blogShared'
import AdSlot from '../AdSlot'
import { AD_SLOTS } from '../../config/ads'

const usd2 = (n) => (n < 0 ? '−' : '') + '$' + Math.abs(Number(n)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const usd = (n) => '$' + Math.round(Number(n)).toLocaleString('en-US')
const r2 = (n) => Math.round(n * 100) / 100

// One bi-weekly stub, computed line by line. Texas keeps state tax out of the
// way so every number on the stub can be reproduced by hand from federal rules.
// The 401(k) and the health premium are treated differently on purpose: a
// traditional 401(k) lowers income-tax wages only, while a Section 125 health
// premium lowers both income-tax and FICA wages.
const PERIODS = 26
const RATE = 31.25
const HOURS = 80
const PERIOD_NO = 10
const gross = RATE * HOURS
const k401 = r2(gross * 0.06)
const health = 92
const fitWages = gross - k401 - health
const ficaWages = gross - health
const fit = r2(calcFederalTax(fitWages * PERIODS, 'single') / PERIODS)
const ss = r2(ficaWages * FICA.socialSecurityRate)
const med = r2(ficaWages * FICA.medicareRate)
const net = r2(gross - k401 - health - fit - ss - med)

const STUB = [
  { label: 'Regular 80.00 hrs @ $31.25', cur: gross, kind: 'earn' },
  { label: 'Gross pay', cur: gross, kind: 'total' },
  { label: '401(k) 6%', cur: -k401, kind: 'pre' },
  { label: 'Medical (Sec. 125)', cur: -health, kind: 'pre' },
  { label: 'Federal income tax', cur: -fit, kind: 'tax' },
  { label: 'Social Security', cur: -ss, kind: 'tax' },
  { label: 'Medicare', cur: -med, kind: 'tax' },
  { label: 'State income tax (TX)', cur: 0, kind: 'tax' },
  { label: 'Net pay', cur: net, kind: 'total' },
]

const box1 = fitWages * PERIODS
const box3 = ficaWages * PERIODS

export default function HowToReadPayStub() {
  usePageMeta({
    title: 'How to Read Your Pay Stub: A Worked Example, Line by Line (2026)',
    description: `A real-format bi-weekly stub (${usd2(gross)} gross, ${usd2(net)} net) decoded line by line, with the arithmetic to check each tax yourself and why the 401(k) and health insurance lines change different taxes.`,
    canonicalPath: '/guides/how-to-read-your-pay-stub',
  })

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <ArticleJsonLd
        headline="How to Read Your Pay Stub: A Worked Example, Line by Line (2026)"
        description="A sample bi-weekly pay stub decoded line by line, with the arithmetic to verify each tax and deduction yourself."
        slug="/guides/how-to-read-your-pay-stub"
      />

      <ArticleByline slug="/guides/how-to-read-your-pay-stub" />

      <div className="mb-6">
        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full font-semibold">Guide</span>
        <h1 className="text-2xl font-extrabold text-gray-800 mt-3 mb-2">
          How to Read Your Pay Stub, Line by Line
        </h1>
        <p className="text-sm text-gray-400">2026 rates · Worked example computed from our tax engine</p>
      </div>

      <div className="space-y-6 text-sm text-gray-600">
        <p className="leading-relaxed text-base">
          Below is a bi-weekly stub for someone paid {usd2(RATE)} an hour in Texas who puts 6% into a
          401(k) and pays {usd2(health)} for health insurance. Gross pay is {usd2(gross)}; {usd2(net)} reaches
          the bank. Every line in between can be checked with a calculator in under two minutes, and
          the sections below show how.
        </p>

        <section>
          <h2 className="text-base font-bold text-gray-800 mb-3">The sample stub</h2>
          <div className="bg-white border border-gray-200/80 rounded-xl overflow-hidden">
            <div className="flex justify-between text-xs bg-gray-50 px-4 py-2 border-b border-gray-200 text-gray-500">
              <span>Pay period {PERIOD_NO} of {PERIODS} · Single · Texas</span>
              <span className="font-semibold">This period · YTD</span>
            </div>
            {STUB.map((row) => (
              <div key={row.label}
                className={`flex justify-between px-4 py-1.5 text-xs ${row.kind === 'total' ? 'font-bold text-gray-800 bg-gray-50 border-y border-gray-200' : ''}`}>
                <span className={row.kind === 'pre' ? 'text-green-700' : row.kind === 'tax' ? 'text-orange-700' : ''}>{row.label}</span>
                <span className="tabular-nums">
                  {usd2(row.cur)} <span className="text-gray-400 font-normal">· {usd2(row.cur * PERIOD_NO)}</span>
                </span>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-2">
            Green lines are pre-tax deductions. Orange lines are taxes. Layout varies by payroll provider; the labels and the order do not change much.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-gray-800 mb-3">Top half: earnings</h2>
          <p className="leading-relaxed mb-3">
            Each earnings line is hours times rate. Hourly stubs list regular, overtime, holiday and
            paid time off separately; salaried stubs usually show one line equal to the annual salary
            divided by the number of pay periods ({usd(gross * PERIODS)} ÷ {PERIODS} here). Gross pay is
            the sum of these lines and is the figure landlords and lenders ask about.
          </p>
          <p className="leading-relaxed">
            The header carries details worth reading once: the pay period dates (work done) and the
            pay date (money paid) are different, and the filing status printed there is what payroll is
            using from your W-4. If it says Married and you filed Single, every federal line below is wrong.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-gray-800 mb-3">Why the 401(k) and the health premium behave differently</h2>
          <p className="leading-relaxed mb-3">
            Both are taken out before tax, but not before the same taxes. That one rule explains most
            confusion about pre-tax deductions:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left p-2 border border-gray-200 font-semibold"></th>
                  <th className="text-right p-2 border border-gray-200 font-semibold">Income tax wages</th>
                  <th className="text-right p-2 border border-gray-200 font-semibold">Social Security &amp; Medicare wages</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white"><td className="p-2 border border-gray-200">Gross pay</td><td className="p-2 border border-gray-200 text-right">{usd2(gross)}</td><td className="p-2 border border-gray-200 text-right">{usd2(gross)}</td></tr>
                <tr className="bg-gray-50"><td className="p-2 border border-gray-200">Less 401(k)</td><td className="p-2 border border-gray-200 text-right">−{usd2(k401)}</td><td className="p-2 border border-gray-200 text-right text-gray-400">not subtracted</td></tr>
                <tr className="bg-white"><td className="p-2 border border-gray-200">Less health premium</td><td className="p-2 border border-gray-200 text-right">−{usd2(health)}</td><td className="p-2 border border-gray-200 text-right">−{usd2(health)}</td></tr>
                <tr className="bg-blue-50 font-bold"><td className="p-2 border border-gray-200">Taxed on</td><td className="p-2 border border-gray-200 text-right">{usd2(fitWages)}</td><td className="p-2 border border-gray-200 text-right">{usd2(ficaWages)}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="leading-relaxed mt-3">
            Over a full year that gives {usd(box1)} of federal taxable wages and {usd(box3)} of Social
            Security wages. Those are the numbers that land in boxes 1 and 3 of this person's W-2, which is
            why neither matches their {usd(gross * PERIODS)} salary. A Roth 401(k) is different again: it
            reduces none of these.
          </p>
        </section>

        <AdSlot slot={AD_SLOTS.article} />

        <section>
          <h2 className="text-base font-bold text-gray-800 mb-3">Checking each tax line yourself</h2>
          <ul className="space-y-3">
            <li className="bg-white border border-gray-200/80 rounded-xl p-4">
              <p className="font-bold text-gray-800">Social Security: {usd2(ficaWages)} × 6.2% = {usd2(ss)}</p>
              <p className="text-xs mt-1 leading-relaxed">
                Always exactly 6.2% of Social Security wages, until year-to-date wages pass the{' '}
                {usd(FICA.socialSecurityWageBase)} wage base. After that this line should read zero for the
                rest of the year.
              </p>
            </li>
            <li className="bg-white border border-gray-200/80 rounded-xl p-4">
              <p className="font-bold text-gray-800">Medicare: {usd2(ficaWages)} × 1.45% = {usd2(med)}</p>
              <p className="text-xs mt-1 leading-relaxed">
                No cap. Once your wages from this employer pass {usd(FICA.additionalMedicareThreshold)} in the
                year, the rate on further wages rises to 2.35%.
              </p>
            </li>
            <li className="bg-white border border-gray-200/80 rounded-xl p-4">
              <p className="font-bold text-gray-800">Federal income tax: about {usd2(fit)}</p>
              <p className="text-xs mt-1 leading-relaxed">
                Payroll annualizes the period's taxable wages ({usd2(fitWages)} × {PERIODS} = {usd(box1)}),
                subtracts the {usd(STANDARD_DEDUCTIONS.single)} standard deduction, applies the brackets
                and divides by {PERIODS}. This one cannot be checked to the cent by hand, because employers use
                IRS withholding tables that round, but you should land within a few dollars. If you are
                far off, the W-4 on file is the first suspect.
              </p>
            </li>
            <li className="bg-white border border-gray-200/80 rounded-xl p-4">
              <p className="font-bold text-gray-800">State income tax: $0.00</p>
              <p className="text-xs mt-1 leading-relaxed">
                Texas has no income tax on wages. In most other states this line is a separate
                calculation with its own rules; see{' '}
                <Link to="/guides/federal-vs-state-income-tax" className="text-blue-600 hover:underline">federal vs state income tax</Link>.
              </p>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-bold text-gray-800 mb-3">The YTD column</h2>
          <p className="leading-relaxed mb-3">
            Next to each current amount is a year-to-date running total. On a stub with steady pay it
            should equal the current amount times the period number ({PERIOD_NO} here). When it does not,
            something changed earlier in the year: a raise, overtime, a missed deduction or a correction.
          </p>
          <p className="leading-relaxed">
            YTD is also what you use to project your W-2 and to spot the Social Security cap coming. More
            on that in{' '}
            <Link to="/guides/what-is-ytd-on-a-paycheck" className="text-blue-600 hover:underline">what YTD means on a paycheck</Link>.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-gray-800 mb-3">Lines that are not on this example</h2>
          <ul className="space-y-2 list-disc pl-5">
            <li><strong>State disability or paid leave</strong> (SDI, PFL, PFML): small payroll contributions in states like California, New Jersey, New York and Washington.</li>
            <li><strong>Local tax</strong>: city or county income tax in places like New York City, Philadelphia and much of Ohio.</li>
            <li><strong>Imputed income</strong>: the value of a benefit that is taxed but not paid in cash, such as employer-paid life insurance above $50,000 of coverage. It raises taxes without raising net pay.</li>
            <li><strong>Garnishment</strong>: a court- or agency-ordered deduction, taken after tax.</li>
            <li><strong>Employer contributions</strong>: some stubs list the employer's 401(k) match or health premium share. These are informational and do not reduce your pay.</li>
          </ul>
          <p className="leading-relaxed mt-3">
            Unfamiliar codes are decoded in the{' '}
            <Link to="/guides/pay-stub-abbreviations" className="text-blue-600 hover:underline">pay stub abbreviations guide</Link>.
          </p>
        </section>

        <ToolCTA
          to="/paycheck-checker"
          title="Check Your Own Stub"
          desc="Enter the numbers from your stub and see which lines are off and by how much."
          label="Open Paycheck Checker →"
        />

        <p className="text-xs text-gray-400 leading-relaxed border-t border-gray-200/80 pt-4">
          The example assumes a single filer with no other income, no W-4 adjustments and no state
          income tax. Federal withholding is computed on annualized wages with 2026 brackets, which
          approximates the IRS percentage method. There is no federal law requiring pay stubs; most
          states require employers to provide one, and what it must show varies by state. Our{' '}
          <Link to="/methodology" className="text-blue-600 hover:underline">methodology page</Link> lists every rate used.
        </p>

        <RelatedGuides items={[
          { to: '/guides/pay-stub-vs-w2', label: 'Pay Stub vs W-2: Why the Numbers Differ' },
          { to: '/guides/what-is-fica-tax', label: 'What Is FICA Tax?' },
          { to: '/guides/gross-vs-net-pay', label: 'Gross Pay vs Net Pay' },
        ]} />

        <ArticleDisclaimer />
      </div>
    </div>
  )
}
