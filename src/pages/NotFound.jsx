import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { ArrowRight, Compass } from 'lucide-react'

export default function NotFound() {
  const { t } = useTranslation()

  useEffect(() => {
    document.title = `${t('notFound.title')} — ${t('meta.siteNameFull')}`
  }, [t])

  return (
    <section
      className="min-h-[80vh] flex items-center justify-center relative overflow-hidden"
      style={{ backgroundColor: 'var(--color-navy-950)' }}
    >
      <div className="absolute inset-0 bg-dots opacity-10 pointer-events-none" />
      <div
        className="absolute -right-24 top-1/3 w-96 h-96 rounded-full opacity-20 pointer-events-none"
        style={{ background: 'var(--color-gold-400)', filter: 'blur(120px)' }}
      />
      <div className="container-app relative flex flex-col items-center text-center gap-6 py-32">
        <Compass size={56} style={{ color: 'var(--color-gold-400)' }} />
        <h1 className="text-7xl md:text-8xl font-extrabold text-white">404</h1>
        <h2 className="text-2xl font-bold text-white">{t('notFound.title')}</h2>
        <p className="text-white/60 max-w-md">{t('notFound.text')}</p>
        <Link to="/" className="btn btn-primary mt-2">
          {t('notFound.button')}
          <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  )
}
