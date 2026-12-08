import { Fragment } from 'react'
import { Link, useParams } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'
import { articleBySlug } from '../../content/articles/index.js'
import { ArticleJsonLd, ArticleByline, ToolCTA, RelatedGuides, ArticleDisclaimer } from './blogShared'
import AdSlot from '../AdSlot'
import { AD_SLOTS } from '../../config/ads'
import NotFound from '../NotFound'

// Minimal inline markup for article data: **bold** and [text](/internal-path).
function Rich({ text }) {
  const parts = []
  const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)/g
  let last = 0
  let m
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    if (m[1]) parts.push(<strong key={m.index} className="text-gray-800">{m[1]}</strong>)
    else parts.push(<Link key={m.index} to={m[3]} className="text-blue-600 hover:underline">{m[2]}</Link>)
    last = re.lastIndex
  }
  if (last < text.length) parts.push(text.slice(last))
  return <>{parts}</>
}

const Paras = ({ items = [], className = 'leading-relaxed' }) =>
  items.map((t, i) => <p key={i} className={className}><Rich text={t} /></p>)

function Table({ table }) {
  return (
    <div className="my-3">
      <div className="overflow-x-auto">
        <table className="w-full text-xs border-collapse">
          <thead>
            <tr className="bg-gray-50">
              {table.headers.map((h) => (
                <th key={h} className="text-left font-semibold text-gray-700 border border-gray-200 px-3 py-2">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, i) => (
              <tr key={i}>
                {row.map((c, j) => (
                  <td key={j} className="border border-gray-200 px-3 py-2 text-gray-700">{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note && <p className="text-xs text-gray-400 mt-2">{table.note}</p>}
    </div>
  )
}

export default function ArticlePage() {
  const { slug } = useParams()
  const a = articleBySlug(slug)
  const path = `/guides/${slug}`
  usePageMeta(a ? { title: a.title, description: a.description, canonicalPath: path } : {})
  if (!a) return <NotFound />

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <ArticleJsonLd headline={a.h1} description={a.description} slug={path} />
      <ArticleByline slug={path} />

      <div className="mb-6">
        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full font-semibold">{a.category}</span>
        <h1 className="text-2xl font-extrabold text-gray-800 mt-3 mb-2">{a.h1}</h1>
      </div>

      <div className="space-y-6 text-sm text-gray-600">
        <div className="space-y-3">
          <Paras items={a.intro} className="leading-relaxed text-base" />
        </div>

        {a.sections.map((s, i) => (
          <Fragment key={s.h2}>
            <section className="space-y-3">
              <h2 className="text-base font-bold text-gray-800">{s.h2}</h2>
              <Paras items={s.body} />
              {s.list && (
                <ul className="list-disc pl-5 space-y-2">
                  {s.list.map((t, j) => <li key={j} className="leading-relaxed"><Rich text={t} /></li>)}
                </ul>
              )}
              {s.table && <Table table={s.table} />}
              <Paras items={s.after} />
            </section>
            {i === 1 && <AdSlot slot={AD_SLOTS.article} />}
            {i === 1 && a.tool && (
              <ToolCTA to={a.tool.path} title={a.tool.title} desc={a.tool.desc} label={a.tool.cta} />
            )}
          </Fragment>
        ))}

        {a.sources?.length > 0 && (
          <section>
            <h2 className="text-base font-bold text-gray-800 mb-2">Sources</h2>
            <ul className="list-disc pl-5 space-y-1 text-xs">
              {a.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{s.label}</a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <RelatedGuides items={a.related} />
      <ArticleDisclaimer />
    </div>
  )
}
