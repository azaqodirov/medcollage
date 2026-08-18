import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useParams, Navigate } from 'react-router-dom'
import {
  HeartHandshake,
  Smile,
  Sparkles,
  Radiation,
  Stethoscope,
  Wrench,
  ArrowRight,
  Clock3,
  GraduationCap,
  Languages,
  CheckCircle2,
} from 'lucide-react'
import PageHero from '../components/common/PageHero.jsx'
import CmsState from '../components/common/CmsState.jsx'
import { useCmsCollection } from '../hooks/useCms.js'
import { imageOrPlaceholder } from '../lib/cms.js'

const ICONS = {
  'social-welfare': HeartHandshake,
  dentistry: Smile,
  'nursing-cosmetology': Sparkles,
  radiology: Radiation,
  'medical-sanitary': Stethoscope,
  'medical-equipment': Wrench,
}

export default function SpecialtyDetail() {
  const { t } = useTranslation()
  const { slug } = useParams()
  const { data: items, loading, error } = useCmsCollection('specialties', { sort: 'order:asc' })
  const specialty = items?.find((s) => s.slug === slug)

  useEffect(() => {
    if (specialty) document.title = `${specialty.title} — ${t('meta.siteNameFull')}`
  }, [specialty, t])

  if (!loading && !error && !specialty) return <Navigate to="/specialties" replace />

  return (
    <CmsState loading={loading} error={error} minHeight="60vh">
      {specialty && <SpecialtyDetailContent specialty={specialty} items={items} t={t} />}
    </CmsState>
  )
}

function SpecialtyDetailContent({ specialty, items, t }) {
  const Icon = ICONS[specialty.slug] || Stethoscope
  const others = items.filter((s) => s.slug !== specialty.slug).slice(0, 3)

  return (
    <>
      <PageHero title={specialty.title} breadcrumb={t('specialties.hero.breadcrumb')} />

      <section className="section-py">
        <div className="container-app grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 flex flex-col gap-8">
            <div className="flex items-center gap-5">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: 'var(--color-primary-50)' }}
              >
                <Icon size={30} style={{ color: 'var(--color-primary-700)' }} />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-navy-950" style={{ color: 'var(--color-navy-950)' }}>
                  {specialty.title}
                </h2>
                <p className="text-sm italic text-slate-400 mt-1">{specialty.titleTj}</p>
              </div>
            </div>

            <p className="text-slate-500 leading-relaxed text-base">{specialty.description}</p>

            <div className="rounded-3xl bg-white border border-black/5 card-shadow p-7">
              <h3 className="font-bold text-navy-950 mb-4" style={{ color: 'var(--color-navy-950)' }}>
                {t('common.learnMore')}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {specialty.skills.map((skill) => (
                  <li key={skill} className="flex items-start gap-2.5 text-sm text-navy-800">
                    <CheckCircle2 size={17} className="shrink-0 mt-0.5" style={{ color: 'var(--color-primary-600)' }} />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl overflow-hidden card-shadow h-72 md:h-96">
              <img
                src={imageOrPlaceholder(specialty.image, specialty.slug, '900/600')}
                alt={specialty.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <aside className="flex flex-col gap-6">
            <div className="rounded-3xl border border-black/5 card-shadow p-7 flex flex-col gap-5 bg-white sticky top-28">
              <h3 className="font-bold text-navy-950" style={{ color: 'var(--color-navy-950)' }}>
                {specialty.title}
              </h3>
              <div className="flex items-center gap-3 text-sm">
                <Clock3 size={18} style={{ color: 'var(--color-primary-700)' }} />
                <div>
                  <div className="text-slate-400 text-xs">{t('common.duration')}</div>
                  <div className="font-semibold text-navy-900">
                    {specialty.duration} {t('common.years')}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <GraduationCap size={18} style={{ color: 'var(--color-primary-700)' }} />
                <div>
                  <div className="text-slate-400 text-xs">{t('common.qualification')}</div>
                  <div className="font-semibold text-navy-900">{specialty.qualification}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Languages size={18} style={{ color: 'var(--color-primary-700)' }} />
                <div>
                  <div className="text-slate-400 text-xs">{t('common.language')}</div>
                  <div className="font-semibold text-navy-900">Тоҷикӣ / Русский</div>
                </div>
              </div>
              <Link to="/contact" className="btn btn-primary w-full mt-2">
                {t('common.applyNow')}
                <ArrowRight size={17} />
              </Link>
              <Link
                to="/specialties"
                className="text-sm font-semibold text-center"
                style={{ color: 'var(--color-primary-700)' }}
              >
                {t('common.backToList')}
              </Link>
            </div>
          </aside>
        </div>

        <div className="container-app mt-16">
          <h3 className="text-xl font-extrabold text-navy-950 mb-6" style={{ color: 'var(--color-navy-950)' }}>
            {t('nav.specialties')}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {others.map((s) => {
              const OIcon = ICONS[s.slug] || Stethoscope
              return (
                <Link
                  key={s.slug}
                  to={`/specialties/${s.slug}`}
                  className="group flex flex-col gap-3 p-6 rounded-2xl border border-black/5 hover:card-shadow transition-all"
                >
                  <OIcon size={22} style={{ color: 'var(--color-primary-700)' }} />
                  <h4 className="font-bold text-sm text-navy-900">{s.title}</h4>
                  <span
                    className="inline-flex items-center gap-1 text-xs font-semibold"
                    style={{ color: 'var(--color-primary-700)' }}
                  >
                    {t('common.readMore')}
                    <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
