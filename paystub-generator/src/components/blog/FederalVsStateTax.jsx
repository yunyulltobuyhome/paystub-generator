import { Link } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'
import { FEDERAL_BRACKETS_SINGLE, FEDERAL_BRACKETS_MFJ, STANDARD_DEDUCTIONS, STATE_TAXES } from '../../data/stateTaxRates'
import { calcFederalTax, calcStateTax } from '../../utils/taxCalculator'
import { STATE_LIST } from '../../utils/states'
import { ArticleJsonLd, ArticleByline, ToolCTA, RelatedGuides, ArticleDisclaimer } from './blogShared'
import AdSlot from '../AdSlot'
import { AD_SLOTS } from '../../config/ads'

const usd = (n) => '$' + Math.round(Number(n)).toLocaleString('en-US')
const pc = (n, d = 1) => (n * 100).toFixed(d) + '%'

// Federal figures come straight from the bracket tables the calculators use.
const STD = STANDARD_DEDUCTIONS.single
const EXAMPLE = 75000
const exTaxable = EXAMPLE - STD
const slices = FEDERAL_BRACKETS_SINGLE
  .filter((b) => exTaxable > b.min)
  .map((b) => {
    const amount = Math.min(exTaxable, b.max) - b.min
    return { rate: b.rate, amount, tax: amount * b.rate }
  })
const exTax = calcFederalTax(EXAMPLE, 'single')
const exMarginal = slices[slices.length - 1].rate

const LADDER = [30000, 50000, 75000, 100000, 150000, 250000]
const ladder = LADDER.map((salary) => {
  const tax = calcFederalTax(salary, 'single')
  const taxable = Math.max(0, salary - STD)
  const bracket = FEDERAL_BRACKETS_SINGLE.find((b) => taxable > b.min && taxable <= b.max) || FEDERAL_BRACKETS_SINGLE[0]
  return { salary, tax, effective: tax / salary, marginal: bracket.rate }
})

const byState = STATE_LIST
  .map((st) => ({ ...st, tax: calcStateTax(EXAMPLE, st.code) }))
  .sort((a, b) => b.tax - a.tax)
const highestState = byState[0]
const medianState = byState.filter((st) => st.tax > 0)[Math.floor(byState.filter((st) => st.tax > 0).length / 2)]

const NO_TAX = Object.values(STATE_TAXES).filter((s) => s.rate === 0).map((s) => s.name)

const range = (b) => (b.max === Infinity ? `Over ${usd(b.min)}` : b.min === 0 ? `Up to ${usd(b.max)}` : `${usd(b.min)} to ${usd(b.max)}`)

export default function FederalVsStateTax() {
  usePageMeta({
    title: 'Federal vs State Income Tax on Your Paycheck (2026)',
    description: `A single filer earning ${usd(EXAMPLE)} owes about ${usd(exTax)} in 2026 federal income tax, an effective ${pc(exTax / EXAMPLE)} despite sitting in the ${pc(exMarginal, 0)} bracket. How the two taxes are calculated, which state taxes you when you live and work in different places, and the 2026 brackets.`,
    canonicalPath: '/guides/federal-vs-state-income-tax',
  })

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <ArticleJsonLd
        headline="Federal vs State Income Tax on Your Paycheck (2026)"
        description="How federal and state income tax withholding differ, the 2026 federal brackets with worked effective rates, and which state taxes you when you live and work in different states."
        slug="/guides/federal-vs-state-income-tax"
      />

      <ArticleByline slug="/guides/federal-vs-state-income-tax" />

      <div className="mb-6">
        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full font-semibold">Guide</span>
        <h1 className="text-2xl font-extrabold text-gray-800 mt-3 mb-2">
          Federal vs State Income Tax on Your Paycheck
        </h1>
        <p className="text-sm text-gray-400">2026 brackets · Figures computed from our tax engine</p>
      </div>

      <div className="space-y-6 text-sm text-gray-600">
        <p className="leading-relaxed text-base">
          A single filer earning {usd(EXAMPLE)} in 2026 owes about <strong>{usd(exTax)}</strong> in
          federal income tax. That is {pc(exTax / EXAMPLE)} of salary, even though the top slice of
          that income is taxed at {pc(exMarginal, 0)}. State income tax is a second, separate
          calculation with its own rules. On the same salary it runs from nothing in {NO_TAX.length} states
          to about <strong>{usd(highestState.tax)}</strong> in {highestState.name}, with a typical taxing
          state ({medianState.name}) taking around {usd(medianState.tax)}. Your stub shows the two as
          different lines because two different governments compute them.
        </p>

        <section>
          <h2 className="text-base font-bold text-gray-800 mb-3">Two calculations on the same paycheck</h2>
          <p className="leading-relaxed mb-3">
            Payroll runs your wages through the federal calculation and the state calculation
            independently. They start from similar numbers but differ at almost every step after that:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left p-2 border border-gray-200 font-semibold"></th>
                  <th className="text-left p-2 border border-gray-200 font-semibold">Federal</th>
                  <th className="text-left p-2 border border-gray-200 font-semibold">State</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Form that sets withholding', 'Form W-4', 'Federal W-4 in some states; many have their own (California DE 4, Illinois IL-W-4, and others)'],
                  ['Rate structure', `Seven brackets, 10% to 37%`, 'None, one flat rate, or a set of brackets, depending on the state'],
                  ['Deduction before tax', `${usd(STD)} standard deduction (single)`, 'Each state sets its own, and some have none'],
                  ['Pre-tax deductions', '401(k), health premiums and HSA all reduce it', 'Usually the same, with exceptions (Pennsylvania taxes 401(k) contributions; California and New Jersey tax HSA contributions)'],
                  ['Bonus withholding', '22% flat on supplemental pay up to $1 million', 'Varies; some states use a flat supplemental rate, others treat bonuses like regular pay'],
                  ['Annual return', 'Form 1040', 'A state return, plus one for each other state you earned money in'],
                ].map(([label, fed, state], i) => (
                  <tr key={label} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="p-2 border border-gray-200 font-medium text-gray-700">{label}</td>
                    <td className="p-2 border border-gray-200">{fed}</td>
                    <td className="p-2 border border-gray-200">{state}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="leading-relaxed mt-3">
            Because the inputs differ, a change that moves one line can leave the other untouched.
            Updating your W-4 changes federal withholding only; if your state uses its own certificate,
            you need to file that separately.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-gray-800 mb-3">How {usd(EXAMPLE)} is taxed, bracket by bracket</h2>
          <p className="leading-relaxed mb-3">
            Federal tax starts from taxable income: {usd(EXAMPLE)} minus the {usd(STD)} standard
            deduction leaves {usd(exTaxable)}. Each slice of that is taxed at its own rate:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left p-2 border border-gray-200 font-semibold">Rate</th>
                  <th className="text-right p-2 border border-gray-200 font-semibold">Income in this slice</th>
                  <th className="text-right p-2 border border-gray-200 font-semibold">Tax on it</th>
                </tr>
              </thead>
              <tbody>
                {slices.map((s, i) => (
                  <tr key={s.rate} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="p-2 border border-gray-200 font-semibold text-blue-600">{pc(s.rate, 0)}</td>
                    <td className="p-2 border border-gray-200 text-right">{usd(s.amount)}</td>
                    <td className="p-2 border border-gray-200 text-right">{usd(s.tax)}</td>
                  </tr>
                ))}
                <tr className="bg-blue-50 font-bold">
                  <td className="p-2 border border-gray-200">Total</td>
                  <td className="p-2 border border-gray-200 text-right">{usd(exTaxable)}</td>
                  <td className="p-2 border border-gray-200 text-right">{usd(exTax)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="leading-relaxed mt-3">
            A raise that pushes you into a higher bracket only taxes the new dollars at the higher rate.
            Nothing already earned gets re-taxed. The gap between the bracket you are in and the share of
            salary you actually pay widens as income rises:
          </p>
          <div className="overflow-x-auto mt-3">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left p-2 border border-gray-200 font-semibold">Salary (single)</th>
                  <th className="text-right p-2 border border-gray-200 font-semibold">Federal income tax</th>
                  <th className="text-right p-2 border border-gray-200 font-semibold">Effective rate</th>
                  <th className="text-right p-2 border border-gray-200 font-semibold">Top bracket</th>
                </tr>
              </thead>
              <tbody>
                {ladder.map((r, i) => (
                  <tr key={r.salary} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="p-2 border border-gray-200 font-medium">{usd(r.salary)}</td>
                    <td className="p-2 border border-gray-200 text-right">{usd(r.tax)}</td>
                    <td className="p-2 border border-gray-200 text-right font-semibold">{pc(r.effective)}</td>
                    <td className="p-2 border border-gray-200 text-right">{pc(r.marginal, 0)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <AdSlot slot={AD_SLOTS.article} />

        <section>
          <h2 className="text-base font-bold text-gray-800 mb-3">Which state taxes you when you live and work in different places</h2>
          <p className="leading-relaxed mb-3">
            Federal tax does not care where you are. State tax does, and the rules for people who
            commute across a state line or work remotely are where most withholding mistakes happen.
          </p>
          <ul className="space-y-2 list-disc pl-5">
            <li>
              <strong>The work state usually withholds first.</strong> Wages are generally taxable where
              the work is physically done. Your home state also taxes your whole income, then gives a
              credit for tax paid to the work state, so you are not taxed twice on the same dollars,
              but you may file two returns.
            </li>
            <li>
              <strong>Reciprocity agreements skip that step.</strong> Some neighbouring states agree that
              only the home state taxes wages. Pennsylvania and New Jersey have one, as do Illinois and
              several of its neighbours. You normally have to give your employer a nonresidency form
              for it to apply.
            </li>
            <li>
              <strong>Remote work can be taxed where the office is.</strong> A few states, New York being
              the best known, can tax a remote employee as if they worked at the office unless the
              employer required the remote arrangement.
            </li>
            <li>
              <strong>Moving mid-year splits the year.</strong> You file part-year returns in both states,
              and your stubs should show the state line changing on the pay date after your move. If
              it does not, tell payroll; the old state will keep withholding.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-bold text-gray-800 mb-3">The {NO_TAX.length} states with no tax on wages</h2>
          <p className="leading-relaxed mb-3">
            {NO_TAX.join(', ')}. Washington taxes some capital gains and New Hampshire used to tax interest
            and dividends, but neither touches a paycheck. In these states the state income tax line is
            absent or reads zero.
          </p>
          <p className="leading-relaxed">
            Zero state income tax does not mean nothing else comes out. Some states and cities charge
            payroll items that are not income tax: state disability or paid family leave contributions
            (California, New Jersey, New York, Washington and others), and local income taxes in places
            like New York City, Philadelphia, many Ohio cities and Maryland counties. They appear on
            their own lines and are easy to mistake for a second state tax.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-gray-800 mb-3">2026 federal brackets</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left p-2 border border-gray-200 font-semibold">Rate</th>
                  <th className="text-left p-2 border border-gray-200 font-semibold">Single (taxable income)</th>
                  <th className="text-left p-2 border border-gray-200 font-semibold">Married filing jointly</th>
                </tr>
              </thead>
              <tbody>
                {FEDERAL_BRACKETS_SINGLE.map((b, i) => (
                  <tr key={b.rate} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="p-2 border border-gray-200 font-bold text-blue-600">{pc(b.rate, 0)}</td>
                    <td className="p-2 border border-gray-200">{range(b)}</td>
                    <td className="p-2 border border-gray-200">{range(FEDERAL_BRACKETS_MFJ[i])}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-2">
            Source: IRS Revenue Procedure 2025-32. Standard deduction {usd(STD)} single,{' '}
            {usd(STANDARD_DEDUCTIONS.married)} married filing jointly, {usd(STANDARD_DEDUCTIONS.head)} head of household.
          </p>
        </section>

        <ToolCTA
          to="/paycheck-calculator"
          title="See Both Lines for Your Salary"
          desc="Enter your pay and state to see federal and state withholding per paycheck."
          label="Open Paycheck Calculator →"
        />

        <p className="text-xs text-gray-400 leading-relaxed border-t border-gray-200/80 pt-4">
          Federal and state figures assume a single filer taking the standard deduction with wages as
          the only income and no credits; state amounts use each state's 2026 brackets and exclude
          local income taxes. State rules above are general patterns; each state publishes its own
          withholding tables, and reciprocity and remote-work rules have conditions this page does not
          cover. Our <Link to="/methodology" className="text-blue-600 hover:underline">methodology page</Link>{' '}
          lists the rates we use and what we simplify.
        </p>

        <RelatedGuides items={[
          { to: '/guides/what-is-fica-tax', label: 'What Is FICA Tax? Social Security & Medicare' },
          { to: '/guides/how-to-read-your-pay-stub', label: 'How to Read Your Pay Stub' },
          { to: '/w4-withholding-calculator', label: 'W-4 Withholding Calculator' },
        ]} />

        <ArticleDisclaimer />
      </div>
    </div>
  )
}
