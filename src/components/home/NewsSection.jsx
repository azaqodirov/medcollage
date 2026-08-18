import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowRight, CalendarDays } from 'lucide-react'
import SectionTitle from '../common/SectionTitle.jsx'
import CmsState from '../common/CmsState.jsx'
import { useCmsCollection } from '../../hooks/useCms.js'
import { imageOrPlaceholder } from '../../lib/cms.js'

export default function NewsSection() {
  const { t, i18n } = useTranslation()
  const { data, loading, error } = useCmsCollection('news-articles', { sort: 'date:desc' })
  const items = (data ?? []).slice(0, 4)

  const formatDate = (d) =>
    new Date(d).toLocaleDateString(i18n.language === 'tj' ? 'ru-RU' : i18n.language, {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    })

  return (
    <section className="section-py">
      <div className="container-app">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <SectionTitle eyebrow={t('home.news.eyebrow')} title={t('home.news.title')} text={t('home.news.text')} />
          <Link to="/news" className="btn btn-navy w-fit shrink-0">
            {t('common.viewAll')}
            <ArrowRight size={17} />
          </Link>
        </div>

        <CmsState loading={loading} error={error}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((item, i) => (
              <Link
                key={item.slug}
                to={`/news/${item.slug}`}
                className="group flex flex-col rounded-3xl overflow-hidden border border-black/5 card-shadow hover:-translate-y-1.5 transition-all bg-white"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={imageOrPlaceholder(item.image, `news${i}`, '500/360')}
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
                <div className="p-5 flex flex-col gap-3 flex-1">
                  <span className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                    <CalendarDays size={13} />
                    {formatDate(item.date)}
                  </span>
                  <h3 className="font-bold text-navy-950 leading-snug text-[0.95rem] line-clamp-2" style={{ color: 'var(--color-navy-950)' }}>
                    {item.title}
                  </h3>
                  <span
                    className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold pt-1"
                    style={{ color: 'var(--color-primary-700)' }}
                  >
                    {t('common.readMore')}
                    <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </CmsState>
      </div>
    </section>
  )
}
