import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import { STATE_LIST } from '../utils/states'

export default function StatesIndex() {
  usePageMeta({
    title: 'Paycheck Calculator by State (2026): All 50 States + DC | MyFreePayStub',
    description: 'Pick your state for a 2026 paycheck calculator with that state\'s income tax brackets, take-home pay at every salary, neighboring-state comparison and local payroll rules.',
    canonicalPath: '/states',
  })

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-extrabold text-gray-800 mb-2">Paycheck Calculators by State (2026)</h1>
      <p className="text-sm text-gray-400 mb-8">
        Each state page has that state's 2026 income tax brackets, take-home pay at salaries from
        $30,000 to $150,000, a comparison with neighboring states, and the payroll rules that only
        apply there. The rate shown is the state's top income tax rate.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {STATE_LIST.map((s) => (
          <Link key={s.code} to={`/paycheck-calculator/${s.slug}`}
            className="flex items-center justify-between bg-white border border-gray-200 rounded-xl px-3 py-2.5 hover:border-blue-300 hover:bg-blue-50 transition-all group">
            <span className="text-sm font-medium text-gray-700 group-hover:text-blue-600">{s.name}</span>
            <span className="text-xs text-gray-400">{s.rate > 0 ? `up to ${(s.rate * 100).toFixed(1)}%` : 'No tax'}</span>
          </Link>
        ))}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mt-8">
        <p className="font-bold text-blue-800 mb-1">Create a Pay Stub for Any State</p>
        <p className="text-blue-700 text-xs mb-3">
          Our free generator applies 2026 federal, state, and FICA taxes automatically for all 50 states.
        </p>
        <Link to="/" className="inline-block bg-blue-600 text-white text-sm font-bold px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          Create Free Pay Stub →
        </Link>
      </div>
    </div>
  )
}
