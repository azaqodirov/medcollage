import { Link } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function PageHero({ title, breadcrumb }) {
  const { t } = useTranslation()

  return (
    <section
      className="relative overflow-hidden pt-40 pb-20 md:pt-48 md:pb-24"
      style={{
        background: 'linear-gradient(120deg, var(--color-navy-950) 0%, var(--color-primary-800) 100%)',
      }}
    >
      <div className="absolute inset-0 bg-dots opacity-20 pointer-events-none" />
      <div
        className="absolute -right-24 -top-24 w-96 h-96 rounded-full opacity-20 pointer-events-none"
        style={{ background: 'var(--color-gold-400)', filter: 'blur(90px)' }}
      />
      <div className="container-app relative">
        <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4">{title}</h1>
        <div className="flex items-center gap-2 text-sm font-medium text-white/70">
          <Link to="/" className="flex items-center gap-1.5 hover:text-white transition-colors">
            <Home size={15} />
            {t('nav.home')}
          </Link>
          <ChevronRight size={14} />
          <span className="text-white">{breadcrumb}</span>
        </div>
      </div>
    </section>
  )
}
