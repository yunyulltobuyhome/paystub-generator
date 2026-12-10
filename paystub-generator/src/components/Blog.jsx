import { Link } from 'react-router-dom'
import { ARTICLES } from '../content/articles/index.js'

const POSTS = [
  ...ARTICLES.map((a) => ({
    slug: a.slug,
    title: a.h1,
    desc: a.description,
    readTime: `${a.readMins} min read`,
    category: a.category,
    topic: a.topic || 'tax',
  })),
  {
    slug: 'how-to-read-your-pay-stub',
    topic: 'stub',
    title: 'How to Read Your Pay Stub, Line by Line (2026)',
    desc: 'A sample bi-weekly stub worked through line by line, with the arithmetic to check each tax and why a 401(k) and health premiums lower different taxes.',
    readTime: '6 min read',
    category: 'Guide',
  },
  {
    slug: 'what-is-ytd-on-a-paycheck',
    topic: 'stub',
    title: 'What Is YTD on a Paycheck? Year-to-Date Explained',
    desc: 'YTD means year-to-date — the running total of your gross pay, taxes, and deductions. Here\'s what each YTD figure means and why it matters.',
    readTime: '4 min read',
    category: 'Guide',
  },
  {
    slug: 'how-many-pay-stubs-for-apartment',
    topic: 'proof',
    title: 'How Many Pay Stubs Do You Need to Rent an Apartment?',
    desc: 'How many pay stubs landlords require, the 3× rent income rule, and proof-of-income alternatives for renters and the self-employed.',
    readTime: '4 min read',
    category: 'Guide',
  },
  {
    slug: '27-paycheck-years',
    topic: 'pay',
    title: 'Which Years Have 27 Paychecks? Every Year Through 2040',
    desc: 'Original analysis: we ran every payday weekday against every year to 2040. The answer differs by weekday, and four of those years affect nobody.',
    readTime: '6 min read',
    category: 'Original analysis',
  },
  {
    slug: 'gross-vs-net-pay',
    topic: 'stub',
    title: 'Gross Pay vs Net Pay: What\'s the Difference?',
    desc: 'Gross is before deductions, net is your take-home. How taxes and deductions turn one into the other, with a 2026 example.',
    readTime: '4 min read',
    category: 'Guide',
  },
  {
    slug: 'pay-stub-abbreviations',
    topic: 'stub',
    title: 'Pay Stub Abbreviations and Codes, Decoded',
    desc: 'Earnings, tax and deduction codes grouped as they appear on a stub, codes with two meanings, and where each deduction lands on your W-2.',
    readTime: '5 min read',
    category: 'Guide',
  },
  {
    slug: 'what-is-fica-tax',
    topic: 'tax',
    title: 'What is FICA Tax? Social Security & Medicare Explained (2026)',
    desc: 'FICA is 7.65% of every paycheck. Here\'s what Social Security and Medicare taxes fund, how they\'re calculated, and the 2026 wage base.',
    readTime: '4 min read',
    category: 'Guide',
  },
  {
    slug: 'federal-vs-state-income-tax',
    topic: 'tax',
    title: 'Federal vs State Income Tax on Your Paycheck (2026)',
    desc: 'How $75,000 is taxed bracket by bracket, what state tax adds in each state, and which state taxes you when you live and work in different places.',
    readTime: '6 min read',
    category: 'Guide',
  },
  {
    slug: 'pay-stub-vs-w2',
    topic: 'stub',
    title: 'Pay Stub vs W-2: What\'s the Difference?',
    desc: 'Pay stubs and W-2s both relate to your earnings — but they serve very different purposes. Here\'s when you need each one.',
    readTime: '4 min read',
    category: 'Guide',
  },
  {
    slug: 'how-to-calculate-overtime',
    topic: 'pay',
    title: 'How to Calculate Overtime Pay (2026 FLSA Rules)',
    desc: 'Federal overtime rules, how to calculate time-and-a-half, who is exempt, and state-specific overtime laws explained.',
    readTime: '4 min read',
    category: 'Guide',
  },
]

const TOPICS = [
  { id: 'tax', title: 'Taxes on your paycheck', blurb: 'Federal and state income tax, FICA, and the 2026 deductions that change what you keep.' },
  { id: 'pay', title: 'Overtime, bonuses and pay schedules', blurb: 'How overtime, bonuses and pay frequency work under federal rules.' },
  { id: 'stub', title: 'Reading your pay stub', blurb: 'Every line, code and year-to-date figure, and how a stub relates to your W-2.' },
  { id: 'proof', title: 'Proof of income', blurb: 'What landlords and lenders ask for, and what to use if you are self-employed.' },
]

export default function Blog() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-extrabold text-gray-800 mb-2">Payroll & Tax Guides</h1>
      <p className="text-sm text-gray-400 mb-6">
        Free guides on pay stubs, payroll taxes, overtime, and more, updated for 2026.
      </p>

      <Link to="/how-to-prove-income"
        className="block bg-blue-50 border border-blue-200 rounded-2xl p-5 mb-8 hover:bg-blue-100 transition-colors">
        <p className="text-sm font-bold text-blue-800">Freelancer or gig worker? →</p>
        <p className="text-xs text-blue-700 mt-0.5">
          See our guides on proving income without pay stubs, plus a free income verification packet builder.
        </p>
      </Link>

      {TOPICS.map((t) => {
        const posts = POSTS.filter((p) => p.topic === t.id)
        if (!posts.length) return null
        return (
          <section key={t.id} className="mb-8">
            <h2 className="text-lg font-bold text-gray-800 mb-1">{t.title}</h2>
            <p className="text-xs text-gray-500 mb-3">{t.blurb}</p>
            <div className="space-y-3">
              {posts.map((post) => (
                <Link key={post.slug} to={`/guides/${post.slug}`}
                  className="block bg-white border border-gray-200 rounded-2xl p-5 hover:border-blue-300 hover:bg-blue-50 transition-all group">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full font-semibold">
                      {post.category}
                    </span>
                    <span className="text-xs text-gray-400">{post.readTime}</span>
                  </div>
                  <h3 className="text-base font-bold text-gray-800 group-hover:text-blue-600 transition-colors mb-1">
                    {post.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{post.desc}</p>
                </Link>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}