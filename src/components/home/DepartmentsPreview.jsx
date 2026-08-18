import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Building2, ArrowRight } from 'lucide-react'
import SectionTitle from '../common/SectionTitle.jsx'
import CmsState from '../common/CmsState.jsx'
import { useCmsCollection } from '../../hooks/useCms.js'
import { mediaUrl } from '../../lib/cms.js'

export default function DepartmentsPreview() {
  const { t } = useTranslation()
  const { data: items, loading, error } = useCmsCollection('departments', { sort: 'order:asc' })

  return (
    <section className="section-py">
      <div className="container-app">
        <SectionTitle
          align="center"
          eyebrow={t('home.departments.eyebrow')}
          title={t('home.departments.title')}
          text={t('home.departments.text')}
        />

        <CmsState loading={loading} error={error}>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {items?.slice(0, 6).map((d) => {
              const photo = mediaUrl(d.image)
              return (
                <Link
                  key={d.id}
                  to={`/departments/${d.slug}`}
                  className="flex items-start gap-4 p-6 rounded-2xl border border-black/5 hover:border-transparent hover:card-shadow transition-all"
                >
                  {photo ? (
                    <div className="w-11 h-11 rounded-xl overflow-hidden shrink-0">
                      <img src={photo} alt={d.title} className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: 'var(--color-primary-50)' }}
                    >
                      <Building2 size={20} style={{ color: 'var(--color-primary-700)' }} />
                    </div>
                  )}
                  <div>
                    <h3 className="font-bold text-navy-950 text-[0.95rem] leading-snug" style={{ color: 'var(--color-navy-950)' }}>
                      {d.title}
                    </h3>
                    <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">{d.text}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </CmsState>

        <div className="flex justify-center mt-10">
          <Link to="/departments" className="btn btn-navy">
            {t('common.viewAll')}
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  )
}
