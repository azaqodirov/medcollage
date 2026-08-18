import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useSiteSettingsContext } from '../../context/SiteSettingsContext.jsx'

export default function Logo({ variant = 'dark', compact = false }) {
  const { t } = useTranslation()
  const { data: settings } = useSiteSettingsContext()
  const isLight = variant === 'light'

  const siteName = settings?.siteName ?? t('meta.siteName')
  const siteNameFull = settings?.siteNameFull ?? t('meta.siteNameFull')
  const founded = settings?.founded ?? t('meta.founded')

  return (
    <Link to="/" className="flex items-center gap-2.5 shrink-0 group min-w-0">
      <span
        className="relative flex items-center justify-center w-11 h-11 rounded-2xl shrink-0 transition-transform group-hover:scale-105"
        style={{
          background: 'linear-gradient(135deg, var(--color-primary-600), var(--color-primary-900))',
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2 L12 22 M2 12 L22 12"
            stroke="var(--color-gold-400)"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className={`flex flex-col leading-tight min-w-0 ${compact ? '' : 'max-w-[15rem]'}`}>
        <span
          className={`font-extrabold tracking-tight ${
            compact ? 'text-[0.95rem] truncate max-w-[10rem] sm:max-w-[16rem]' : 'text-[1rem] leading-snug'
          }`}
          style={{ color: isLight ? '#fff' : 'var(--color-navy-950)' }}
        >
          {compact ? siteName : siteNameFull}
        </span>
        <span
          className={`text-[0.65rem] font-semibold uppercase tracking-wider ${
            compact ? 'truncate max-w-[10rem] sm:max-w-[16rem]' : 'mt-1'
          }`}
          style={{ color: 'var(--color-gold-500)' }}
        >
          {compact ? siteNameFull : founded}
        </span>
      </span>
    </Link>
  )
}
