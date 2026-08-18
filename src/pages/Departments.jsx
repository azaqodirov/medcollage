import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Building2, Microscope, HeartPulse, Smile, ShieldPlus, Languages, ArrowUpRight } from 'lucide-react'
import PageHero from '../components/common/PageHero.jsx'
import SectionTitle from '../components/common/SectionTitle.jsx'
import CmsState from '../components/common/CmsState.jsx'
import { useCmsCollection } from '../hooks/useCms.js'
import { mediaUrl } from '../lib/cms.js'

const ICONS = [Microscope, HeartPulse, Building2, Smile, ShieldPlus, Languages]

export default function Departments() {
  const { t } = useTranslation()
  const { data: items, loading, error } = useCmsCollection('departments', { sort: 'order:asc' })

  useEffect(() => {
    document.title = `${t('departments.hero.title')} — ${t('meta.siteNameFull')}`
  }, [t])

  return (
    <>
      <PageHero title={t('departments.hero.title')} breadcrumb={t('departments.hero.breadcrumb')} />

      <section className="section-py">
        <div className="container-app">
          <SectionTitle
            align="center"
            eyebrow={t('departments.intro.eyebrow')}
            title={t('departments.intro.title')}
            text={t('departments.intro.text')}
          />

          <CmsState loading={loading} error={error}>
            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {items?.map((d, i) => {
                const Icon = ICONS[i % ICONS.length]
                const photo = mediaUrl(d.image)
                return (
                  <Link
                    key={d.id}
                    to={`/departments/${d.slug}`}
                    className="group relative flex flex-col gap-4 rounded-3xl border border-black/5 card-shadow bg-white hover:-translate-y-1.5 transition-all overflow-hidden"
                  >
                    {photo && (
                      <div className="h-40 overflow-hidden">
                        <img
                          src={photo}
                          alt={d.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                    )}
                    <div className="flex flex-col gap-4 p-7">
                      {!photo && (
                        <div
                          className="w-14 h-14 rounded-2xl flex items-center justify-center"
                          style={{ backgroundColor: 'var(--color-primary-50)' }}
                        >
                          <Icon size={24} style={{ color: 'var(--color-primary-700)' }} />
                        </div>
                      )}
                      <h3 className="font-bold text-navy-950 leading-snug" style={{ color: 'var(--color-navy-950)' }}>
                        {d.title}
                      </h3>
                      <p className="text-sm text-slate-500 leading-relaxed">{d.text}</p>
                    </div>
                    <span
                      className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity card-shadow"
                      style={{ display: photo ? 'flex' : 'none' }}
                    >
                      <ArrowUpRight size={16} style={{ color: 'var(--color-navy-950)' }} />
                    </span>
                  </Link>
                )
              })}
            </div>
          </CmsState>
        </div>
      </section>
    </>
  )
}
