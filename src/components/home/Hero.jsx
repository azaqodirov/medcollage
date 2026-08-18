import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowRight, PlayCircle, Users, GraduationCap, BookOpenCheck, Award } from 'lucide-react'
import { mediaUrl } from '../../lib/cms.js'

const FALLBACK_IMAGE = 'https://picsum.photos/seed/medcollege-hero/1920/1080'
const SLIDE_INTERVAL_MS = 6000

function HeroBackground({ images }) {
  const slides = (images || []).map(mediaUrl).filter(Boolean)
  const list = slides.length > 0 ? slides : [FALLBACK_IMAGE]
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (list.length < 2) return
    const timer = setInterval(() => setIndex((i) => (i + 1) % list.length), SLIDE_INTERVAL_MS)
    return () => clearInterval(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [list.length])

  return (
    <div className="absolute inset-0">
      {list.map((src, i) => (
        <img
          key={src + i}
          src={src}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-40 transition-opacity duration-1000"
          style={{ opacity: i === index ? 0.4 : 0 }}
        />
      ))}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(115deg, var(--color-navy-950) 20%, rgba(7,26,59,0.75) 55%, rgba(7,26,59,0.4) 100%)',
        }}
      />
      {list.length > 1 && (
        <div className="absolute bottom-6 right-6 z-10 flex items-center gap-1.5">
          {list.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Слайд ${i + 1}`}
              className="rounded-full transition-all"
              style={{
                height: '0.5rem',
                width: i === index ? '1.25rem' : '0.5rem',
                backgroundColor: i === index ? 'var(--color-gold-400)' : 'rgba(255,255,255,0.4)',
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default function Hero({ content }) {
  const { t } = useTranslation()

  const stats = [
    { icon: Users, value: '4500+', label: t('home.hero.statStudents') },
    { icon: BookOpenCheck, value: '6', label: t('home.hero.statPrograms') },
    { icon: GraduationCap, value: '120+', label: t('home.hero.statTeachers') },
    { icon: Award, value: '85+', label: t('home.hero.statYears') },
  ]

  return (
    <section className="relative overflow-hidden" style={{ backgroundColor: 'var(--color-navy-950)' }}>
      <HeroBackground images={content.heroImage} />
      <div className="absolute inset-0 bg-dots opacity-10 pointer-events-none" />
      <div
        className="absolute -right-32 top-24 w-[28rem] h-[28rem] rounded-full opacity-25 pointer-events-none"
        style={{ background: 'var(--color-gold-400)', filter: 'blur(120px)' }}
      />

      <div className="container-app relative pt-40 pb-28 md:pt-52 md:pb-36">
        <div className="max-w-2xl">
          <span className="eyebrow" style={{ color: 'var(--color-gold-400)' }}>
            {content.heroEyebrow}
          </span>
          <h1 className="mt-5 text-4xl md:text-6xl font-extrabold text-white leading-[1.1] tracking-tight">
            {content.heroTitle}
          </h1>
          <p className="mt-6 text-lg text-white/75 leading-relaxed max-w-xl">{content.heroSubtitle}</p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link to="/contact" className="btn btn-primary">
              {t('home.hero.ctaPrimary')}
              <ArrowRight size={18} />
            </Link>
            <Link to="/about" className="btn btn-outline">
              <PlayCircle size={19} />
              {t('home.hero.ctaSecondary')}
            </Link>
          </div>
        </div>
      </div>

      <div className="relative container-app -mb-16 md:-mb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 rounded-3xl overflow-hidden card-shadow">
          {stats.map(({ icon: Icon, value, label }, i) => (
            <div
              key={label}
              className="flex flex-col items-center gap-2 py-8 px-4 text-center"
              style={{
                backgroundColor: i % 2 === 0 ? 'var(--color-primary-800)' : 'var(--color-primary-700)',
              }}
            >
              <Icon size={26} style={{ color: 'var(--color-gold-400)' }} />
              <span className="text-2xl md:text-3xl font-extrabold text-white">{value}</span>
              <span className="text-xs md:text-sm font-medium text-white/70">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
