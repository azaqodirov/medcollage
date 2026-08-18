import { useTranslation } from 'react-i18next'
import { Phone, Mail, Clock } from 'lucide-react'
import { FacebookIcon, InstagramIcon, TelegramIcon, YoutubeIcon } from '../common/SocialIcons.jsx'
import { useSiteSettingsContext } from '../../context/SiteSettingsContext.jsx'

export default function TopBar() {
  const { t } = useTranslation()
  const { data: settings } = useSiteSettingsContext()

  // Пока настройки грузятся (или CMS недоступна) — показываем значения
  // по умолчанию из переводов, чтобы шапка не мигала пустотой.
  const phone = settings?.phone ?? t('meta.phone')
  const email = settings?.email ?? t('meta.email')
  const workingHours = settings?.workingHours ?? t('topbar.workingHours')
  const social = settings?.social ?? {}

  return (
    <div
      className="hidden lg:block text-white text-sm"
      style={{ backgroundColor: 'var(--color-navy-950)' }}
    >
      <div className="container-app flex items-center justify-between py-2.5">
        <div className="flex items-center gap-6 opacity-90">
          <a href={`tel:${phone.replace(/[^+\d]/g, '')}`} className="flex items-center gap-2 hover:text-gold-400 transition-colors">
            <Phone size={14} style={{ color: 'var(--color-gold-400)' }} />
            {phone}
          </a>
          <a href={`mailto:${email}`} className="flex items-center gap-2 hover:opacity-100 transition-colors">
            <Mail size={14} style={{ color: 'var(--color-gold-400)' }} />
            {email}
          </a>
          <span className="flex items-center gap-2">
            <Clock size={14} style={{ color: 'var(--color-gold-400)' }} />
            {workingHours}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="opacity-70 text-xs uppercase tracking-wider">{t('topbar.follow')}</span>
          <div className="flex items-center gap-3 opacity-90">
            {social.facebook && (
              <a href={social.facebook} target="_blank" rel="noreferrer">
                <FacebookIcon size={15} className="hover:opacity-70 cursor-pointer transition-opacity" />
              </a>
            )}
            {social.instagram && (
              <a href={social.instagram} target="_blank" rel="noreferrer">
                <InstagramIcon size={15} className="hover:opacity-70 cursor-pointer transition-opacity" />
              </a>
            )}
            {social.telegram && (
              <a href={social.telegram} target="_blank" rel="noreferrer">
                <TelegramIcon size={15} className="hover:opacity-70 cursor-pointer transition-opacity" />
              </a>
            )}
            {social.youtube && (
              <a href={social.youtube} target="_blank" rel="noreferrer">
                <YoutubeIcon size={15} className="hover:opacity-70 cursor-pointer transition-opacity" />
              </a>
            )}
            {!social.facebook && !social.instagram && !social.telegram && !social.youtube && (
              <>
                <FacebookIcon size={15} className="opacity-50" />
                <InstagramIcon size={15} className="opacity-50" />
                <TelegramIcon size={15} className="opacity-50" />
                <YoutubeIcon size={15} className="opacity-50" />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
