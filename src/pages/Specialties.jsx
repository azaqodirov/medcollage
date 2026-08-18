import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { HeartHandshake, Smile, Sparkles, Radiation, Stethoscope, Wrench, ArrowRight, Clock3 } from 'lucide-react'
import PageHero from '../components/common/PageHero.jsx'
import SectionTitle from '../components/common/SectionTitle.jsx'
import CmsState from '../components/common/CmsState.jsx'
import { useCmsCollection } from '../hooks/useCms.js'

const ICONS = {
  'social-welfare': HeartHandshake,
  dentistry: Smile,
  'nursing-cosmetology': Sparkles,
  radiology: Radiation,
  'medical-sanitary': Stethoscope,
  'medical-equipment': Wrench,
}

export default function Specialties() {
  const { t } = useTranslation()
  const { data: items, loading, error } = useCmsCollection('specialties', { sort: 'order:asc' })

  useEffect(() => {
    document.title = `${t('specialties.hero.title')} — ${t('meta.siteNameFull')}`
  }, [t])

  return (
    <>
      <PageHero title={t('specialties.hero.title')} breadcrumb={t('specialties.hero.breadcrumb')} />

      <section className="section-py">
        <div className="container-app">
          <SectionTitle
            align="center"
            eyebrow={t('specialties.intro.eyebrow')}
            title={t('specialties.intro.title')}
            text={t('specialties.intro.text')}
          />

          <CmsState loading={loading} error={error}>
            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
              {items?.map((s) => {
                const Icon = ICONS[s.slug] || Stethoscope
                return (
                  <Link
                    key={s.slug}
                    to={`/specialties/${s.slug}`}
                    className="group flex flex-col sm:flex-row gap-5 p-7 rounded-3xl border border-black/5 card-shadow hover:-translate-y-1.5 transition-all bg-white"
                  >
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: 'var(--color-primary-50)' }}
                    >
                      <Icon size={28} style={{ color: 'var(--color-primary-700)' }} />
                    </div>
                    <div className="flex-1 flex flex-col gap-2.5">
                      <h3 className="text-lg font-bold text-navy-950 leading-snug" style={{ color: 'var(--color-navy-950)' }}>
                        {s.title}
                      </h3>
                      <p className="text-sm italic text-slate-400">{s.titleTj}</p>
                      <p className="text-sm text-slate-500 leading-relaxed">{s.short}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                          <Clock3 size={13} />
                          {s.duration} {t('common.years')}
                        </span>
                        <span
                          className="inline-flex items-center gap-1.5 text-sm font-semibold"
                          style={{ color: 'var(--color-primary-700)' }}
                        >
                          {t('common.learnMore')}
                          <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          </CmsState>
        </div>
      </section>

      <section className="section-py pt-0">
        <div className="container-app">
          <div
            className="rounded-[2rem] p-10 md:p-14 text-center flex flex-col items-center"
            style={{ background: 'linear-gradient(120deg, var(--color-primary-800), var(--color-navy-950))' }}
          >
            <h3 className="text-2xl md:text-3xl font-extrabold text-white max-w-xl">{t('specialties.cta.title')}</h3>
            <p className="text-white/70 mt-4 max-w-lg">{t('specialties.cta.text')}</p>
            <Link to="/contact" className="btn btn-primary mt-8">
              {t('specialties.cta.button')}
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
