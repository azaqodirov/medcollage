import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowRight, CheckCircle2, Award } from 'lucide-react'
import { imageOrPlaceholder } from '../../lib/cms.js'

export default function AboutSection({ content }) {
  const { t } = useTranslation()
  const points = content.aboutPoints ?? []

  return (
    <section className="section-py" style={{ backgroundColor: '#f7f9fc' }}>
      <div className="container-app grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        <div className="relative order-2 lg:order-1">
          <div className="grid grid-cols-5 gap-4">
            <div className="col-span-3 rounded-3xl overflow-hidden card-shadow h-72 md:h-96">
              <img
                src={imageOrPlaceholder(content.aboutImageLarge, 'about1', '700/900')}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-2 flex flex-col gap-4">
              <div className="rounded-3xl overflow-hidden card-shadow h-32 md:h-44">
                <img
                  src={imageOrPlaceholder(content.aboutImageSmall1, 'about2', '400/300')}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-3xl overflow-hidden card-shadow h-32 md:h-44">
                <img
                  src={imageOrPlaceholder(content.aboutImageSmall2, 'about3', '400/300')}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div
            className="hidden sm:flex absolute -bottom-8 -right-4 md:right-4 items-center gap-4 bg-white rounded-2xl card-shadow p-5 max-w-[15rem]"
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: 'var(--color-gold-100)' }}
            >
              <Award size={22} style={{ color: 'var(--color-gold-600)' }} />
            </div>
            <p className="text-sm font-semibold leading-snug text-navy-900">{content.aboutBadge}</p>
          </div>
        </div>

        <div className="order-1 lg:order-2 flex flex-col gap-6">
          <span className="eyebrow">{content.aboutEyebrow}</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-navy-950 leading-tight" style={{ color: 'var(--color-navy-950)' }}>
            {content.aboutTitle}
          </h2>
          <p className="text-slate-500 leading-relaxed">{content.aboutText1}</p>
          <p className="text-slate-500 leading-relaxed">{content.aboutText2}</p>

          <ul className="flex flex-col gap-3 mt-1">
            {points.map((p) => (
              <li key={p.id} className="flex items-start gap-3 text-sm font-medium text-navy-800">
                <CheckCircle2 size={19} className="shrink-0 mt-0.5" style={{ color: 'var(--color-primary-600)' }} />
                {p.text}
              </li>
            ))}
          </ul>

          <Link to="/about" className="btn btn-navy w-fit mt-2">
            {t('common.learnMore')}
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  )
}
