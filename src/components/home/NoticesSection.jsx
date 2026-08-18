import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Pin, ArrowRight } from 'lucide-react'
import SectionTitle from '../common/SectionTitle.jsx'
import CmsState from '../common/CmsState.jsx'
import { useCmsCollection } from '../../hooks/useCms.js'

export default function NoticesSection() {
  const { t, i18n } = useTranslation()
  const { data, loading, error } = useCmsCollection('news-articles', { sort: 'date:desc' })
  const items = (data ?? []).slice(0, 3)

  const formatDate = (d) =>
    new Date(d).toLocaleDateString(i18n.language === 'tj' ? 'ru-RU' : i18n.language, {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })

  return (
    <section className="section-py" style={{ backgroundColor: '#f7f9fc' }}>
      <div className="container-app">
        <SectionTitle eyebrow={t('home.notices.eyebrow')} title={t('home.notices.title')} text={t('home.notices.text')} />

        <CmsState loading={loading} error={error}>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {items.map((item) => (
              <Link
                key={item.slug}
                to={`/news/${item.slug}`}
                className="group flex flex-col gap-4 p-6 rounded-3xl bg-white border border-black/5 card-shadow hover:-translate-y-1.5 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide px-3 py-1.5 rounded-full"
                    style={{ backgroundColor: 'var(--color-primary-50)', color: 'var(--color-primary-700)' }}
                  >
                    <Pin size={12} />
                    {item.category}
                  </span>
                  <span className="text-xs font-medium text-slate-400">{formatDate(item.date)}</span>
                </div>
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
              </Link>
            ))}
          </div>
        </CmsState>
      </div>
    </section>
  )
}
