import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { HeartHandshake, Smile, Sparkles, Radiation, Stethoscope, Wrench, ArrowRight } from 'lucide-react'
import SectionTitle from '../common/SectionTitle.jsx'
import CmsState from '../common/CmsState.jsx'
import { useCmsCollection } from '../../hooks/useCms.js'

const ICONS = {
  'social-welfare': HeartHandshake,
  dentistry: Smile,
  'nursing-cosmetology': Sparkles,
  radiology: Radiation,
  'medical-sanitary': Stethoscope,
  'medical-equipment': Wrench,
}

export default function ProgramsSection() {
  const { t } = useTranslation()
  const { data: specialties, loading, error } = useCmsCollection('specialties', { sort: 'order:asc' })

  return (
    <section className="section-py pt-32 md:pt-40">
      <div className="container-app">
        <SectionTitle
          align="center"
          eyebrow={t('home.intro.eyebrow')}
          title={t('home.intro.title')}
          text={t('home.intro.text')}
        />

        <CmsState loading={loading} error={error}>
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {specialties?.map((s, idx) => {
            const Icon = ICONS[s.slug] || Stethoscope
            return (
              <Link
                key={s.slug}
                to={`/specialties/${s.slug}`}
                className="group relative flex flex-col gap-4 p-7 rounded-3xl border border-black/5 card-shadow hover:-translate-y-1.5 transition-all duration-300 bg-white"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center transition-colors"
                  style={{ backgroundColor: 'var(--color-primary-50)' }}
                >
                  <Icon size={26} style={{ color: 'var(--color-primary-700)' }} className="group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="text-lg font-bold text-navy-950" style={{ color: 'var(--color-navy-950)' }}>
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-500">{s.short}</p>
                <span
                  className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold"
                  style={{ color: 'var(--color-primary-700)' }}
                >
                  {t('common.learnMore')}
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <span
                  className="absolute top-7 right-7 text-5xl font-extrabold opacity-[0.06] select-none"
                  style={{ color: 'var(--color-navy-950)' }}
                >
                  0{idx + 1}
                </span>
              </Link>
            )
          })}
        </div>
        </CmsState>
      </div>
    </section>
  )
}
