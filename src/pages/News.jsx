import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, Search } from 'lucide-react'
import PageHero from '../components/common/PageHero.jsx'
import SectionTitle from '../components/common/SectionTitle.jsx'
import CmsState from '../components/common/CmsState.jsx'
import { useCmsCollection } from '../hooks/useCms.js'
import { imageOrPlaceholder } from '../lib/cms.js'

export default function News() {
  const { t, i18n } = useTranslation()
  const { data: items, loading, error } = useCmsCollection('news-articles', { sort: 'date:desc' })
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')

  useEffect(() => {
    document.title = `${t('news.hero.title')} — ${t('meta.siteNameFull')}`
  }, [t])

  const categories = useMemo(() => ['all', ...new Set((items ?? []).map((i) => i.category))], [items])
  const allLabel = t('gallery.categories', { returnObjects: true })[0]

  const filtered = (items ?? []).filter((item) => {
    const matchesCategory = category === 'all' || item.category === category
    const matchesQuery = item.title.toLowerCase().includes(query.toLowerCase())
    return matchesCategory && matchesQuery
  })

  const formatDate = (d) =>
    new Date(d).toLocaleDateString(i18n.language === 'tj' ? 'ru-RU' : i18n.language, {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    })

  return (
    <>
      <PageHero title={t('news.hero.title')} breadcrumb={t('news.hero.breadcrumb')} />

      <section className="section-py">
        <div className="container-app">
          <SectionTitle
            align="center"
            eyebrow={t('news.intro.eyebrow')}
            title={t('news.intro.title')}
            text={t('news.intro.text')}
          />

          <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className="px-4 py-2 rounded-full text-sm font-semibold transition-colors"
                  style={{
                    backgroundColor: category === c ? 'var(--color-primary-800)' : '#f7f9fc',
                    color: category === c ? '#fff' : 'var(--color-navy-800)',
                  }}
                >
                  {c === 'all' ? allLabel : c}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-64">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('common.search')}
                className="w-full pl-10 pr-4 py-2.5 rounded-full text-sm border border-black/10 outline-none focus:border-primary-400"
                style={{ backgroundColor: '#f7f9fc' }}
              />
            </div>
          </div>

          <CmsState loading={loading} error={error}>
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((item, i) => (
                <Link
                  key={item.slug}
                  to={`/news/${item.slug}`}
                  className="group flex flex-col rounded-3xl overflow-hidden border border-black/5 card-shadow hover:-translate-y-1.5 transition-all bg-white"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={imageOrPlaceholder(item.image, `newsfull${i}`, '500/360')}
                      alt=""
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <span
                      className="absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full text-white"
                      style={{ backgroundColor: 'var(--color-primary-700)' }}
                    >
                      {item.category}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col gap-3 flex-1">
                    <span className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                      <CalendarDays size={13} />
                      {formatDate(item.date)}
                    </span>
                    <h3 className="font-bold text-navy-950 leading-snug" style={{ color: 'var(--color-navy-950)' }}>
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed line-clamp-2">{item.excerpt}</p>
                    <span
                      className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold pt-2"
                      style={{ color: 'var(--color-primary-700)' }}
                    >
                      {t('common.readMore')}
                      <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              ))}
              {filtered.length === 0 && (
                <p className="col-span-full text-center text-slate-400 py-16">{t('news.noResults')}</p>
              )}
            </div>
          </CmsState>
        </div>
      </section>
    </>
  )
}
