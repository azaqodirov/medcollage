import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useParams, Navigate } from 'react-router-dom'
import { CalendarDays, ArrowRight, ArrowLeft, Share2 } from 'lucide-react'
import PageHero from '../components/common/PageHero.jsx'
import CmsState from '../components/common/CmsState.jsx'
import { useCmsCollection } from '../hooks/useCms.js'
import { imageOrPlaceholder } from '../lib/cms.js'

export default function NewsDetail() {
  const { t, i18n } = useTranslation()
  const { slug } = useParams()
  const { data: items, loading, error } = useCmsCollection('news-articles', { sort: 'date:desc' })
  const article = items?.find((n) => n.slug === slug)

  useEffect(() => {
    if (article) document.title = `${article.title} — ${t('meta.siteNameFull')}`
  }, [article, t])

  if (!loading && !error && !article) return <Navigate to="/news" replace />

  return (
    <CmsState loading={loading} error={error} minHeight="60vh">
      {article && <NewsDetailContent article={article} items={items} t={t} i18n={i18n} />}
    </CmsState>
  )
}

function NewsDetailContent({ article, items, t, i18n }) {
  const index = items.findIndex((n) => n.slug === article.slug)
  const related = items.filter((n) => n.slug !== article.slug).slice(0, 3)

  const formatDate = (d) =>
    new Date(d).toLocaleDateString(i18n.language === 'tj' ? 'ru-RU' : i18n.language, {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    })

  return (
    <>
      <PageHero title={article.title} breadcrumb={t('news.detail.breadcrumb')} />

      <section className="section-py">
        <div className="container-app grid grid-cols-1 lg:grid-cols-3 gap-12">
          <article className="lg:col-span-2 flex flex-col gap-7">
            <div className="rounded-3xl overflow-hidden card-shadow h-72 md:h-[26rem]">
              <img
                src={imageOrPlaceholder(article.image, `newsfull${index}`, '900/600')}
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex items-center gap-4">
              <span
                className="text-xs font-bold px-3 py-1.5 rounded-full text-white"
                style={{ backgroundColor: 'var(--color-primary-700)' }}
              >
                {article.category}
              </span>
              <span className="flex items-center gap-1.5 text-sm text-slate-400 font-medium">
                <CalendarDays size={14} />
                {formatDate(article.date)}
              </span>
            </div>

            <h1 className="text-2xl md:text-3xl font-extrabold text-navy-950 leading-snug" style={{ color: 'var(--color-navy-950)' }}>
              {article.title}
            </h1>

            <p className="text-lg text-slate-500 leading-relaxed font-medium">{article.excerpt}</p>
            <p className="text-slate-500 leading-relaxed">{article.content}</p>

            <div className="flex items-center justify-between pt-6 border-t border-black/5">
              <Link
                to="/news"
                className="inline-flex items-center gap-1.5 text-sm font-semibold"
                style={{ color: 'var(--color-primary-700)' }}
              >
                <ArrowLeft size={15} />
                {t('common.backToList')}
              </Link>
              <span className="flex items-center gap-1.5 text-sm font-semibold text-slate-500">
                <Share2 size={15} />
                {t('common.share')}
              </span>
            </div>
          </article>

          <aside className="flex flex-col gap-5">
            <h3 className="font-bold text-navy-950" style={{ color: 'var(--color-navy-950)' }}>
              {t('news.detail.related')}
            </h3>
            {related.map((n) => (
              <Link
                key={n.slug}
                to={`/news/${n.slug}`}
                className="group flex gap-4 p-4 rounded-2xl border border-black/5 hover:card-shadow transition-all"
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                  <img
                    src={imageOrPlaceholder(n.image, `newsfull${items.indexOf(n)}`, '200/200')}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-xs text-slate-400 font-medium">{formatDate(n.date)}</span>
                  <h4 className="text-sm font-bold text-navy-900 leading-snug line-clamp-2">{n.title}</h4>
                  <span
                    className="inline-flex items-center gap-1 text-xs font-semibold"
                    style={{ color: 'var(--color-primary-700)' }}
                  >
                    {t('common.readMore')}
                    <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </aside>
        </div>
      </section>
    </>
  )
}
