// Data-driven guides. One file per article; add new ones to this list.
// Each renders through components/blog/ArticlePage.jsx at /guides/<slug>.
// Rules for new articles: docs/keyword-plan.md.
import noTaxOnOvertime from './no-tax-on-overtime.js'

export const ARTICLES = [
  noTaxOnOvertime,
].sort((a, b) => b.published.localeCompare(a.published))

export const articleBySlug = (slug) => ARTICLES.find((a) => a.slug === slug)
