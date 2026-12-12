// Data-driven guides. One file per article; add new ones to this list.
// Each renders through components/blog/ArticlePage.jsx at /guides/<slug>.
// Rules for new articles: docs/keyword-plan.md.
import noTaxOnOvertime from './no-tax-on-overtime.js'
import noTaxOnTips from './no-tax-on-tips.js'
import w42026 from './w4-2026.js'
import bonusTaxRate2026 from './bonus-tax-rate-2026.js'
import lowWithholding from './why-is-federal-withholding-so-low.js'

export const ARTICLES = [
  noTaxOnOvertime,
  noTaxOnTips,
  w42026,
  bonusTaxRate2026,
  lowWithholding,
].sort((a, b) => b.published.localeCompare(a.published))

export const articleBySlug = (slug) => ARTICLES.find((a) => a.slug === slug)
