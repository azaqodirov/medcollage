import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react'
import { FacebookIcon, InstagramIcon, TelegramIcon, YoutubeIcon } from '../common/SocialIcons.jsx'
import Logo from './Logo.jsx'
import { useCmsCollection } from '../../hooks/useCms.js'
import { useSiteSettingsContext } from '../../context/SiteSettingsContext.jsx'

export default function Footer() {
  const { t } = useTranslation()
  const { data: specialties } = useCmsCollection('specialties', { sort: 'order:asc' })
  const { data: settings } = useSiteSettingsContext()
  const year = new Date().getFullYear()

  const address = settings?.address ?? t('meta.address')
  const phone = settings?.phone ?? t('meta.phone')
  const email = settings?.email ?? t('meta.email')
  const siteNameFull = settings?.siteNameFull ?? t('meta.siteNameFull')
  const social = settings?.social ?? {}
  const socialLinks = [
    { Icon: FacebookIcon, href: social.facebook },
    { Icon: InstagramIcon, href: social.instagram },
    { Icon: TelegramIcon, href: social.telegram },
    { Icon: YoutubeIcon, href: social.youtube },
  ]

  const quickLinks = [
    { label: t('nav.about'), to: '/about' },
    { label: t('nav.specialties'), to: '/specialties' },
    { label: t('nav.departments'), to: '/departments' },
    { label: t('nav.administration'), to: '/administration' },
    { label: t('nav.news'), to: '/news' },
    { label: t('nav.gallery'), to: '/gallery' },
  ]

  return (
    <footer style={{ backgroundColor: 'var(--color-navy-950)' }} className="text-white pt-16">
      <div className="container-app grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">
        <div className="lg:col-span-1 flex flex-col gap-4">
          <div className="[&_span]:!text-white">
            <Logo variant="light" />
          </div>
          <p className="text-sm leading-relaxed text-white/60">{t('footer.about')}</p>
          <div className="flex items-center gap-3 mt-2">
            {socialLinks.map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href || '#'}
                target={href ? '_blank' : undefined}
                rel={href ? 'noreferrer' : undefined}
                className={`w-9 h-9 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 transition-colors ${
                  href ? '' : 'opacity-50 pointer-events-none'
                }`}
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-bold text-base mb-5" style={{ color: 'var(--color-gold-400)' }}>
            {t('footer.quickLinks')}
          </h4>
          <ul className="flex flex-col gap-3">
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-sm text-white/65 hover:text-white transition-colors flex items-center gap-1.5 group"
                >
                  <ArrowUpRight size={13} className="opacity-50 group-hover:opacity-100 transition-opacity" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-base mb-5" style={{ color: 'var(--color-gold-400)' }}>
            {t('footer.programs')}
          </h4>
          <ul className="flex flex-col gap-3">
            {(specialties ?? []).slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link
                  to={`/specialties/${s.slug}`}
                  className="text-sm text-white/65 hover:text-white transition-colors flex items-start gap-1.5 group"
                >
                  <ArrowUpRight size={13} className="opacity-50 group-hover:opacity-100 transition-opacity mt-0.5 shrink-0" />
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-base mb-5" style={{ color: 'var(--color-gold-400)' }}>
            {t('footer.contactUs')}
          </h4>
          <ul className="flex flex-col gap-4 text-sm text-white/70 mb-6">
            <li className="flex items-start gap-3">
              <MapPin size={17} className="mt-0.5 shrink-0" style={{ color: 'var(--color-gold-400)' }} />
              {address}
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="shrink-0" style={{ color: 'var(--color-gold-400)' }} />
              <a href={`tel:${phone.replace(/[^+\d]/g, '')}`} className="hover:text-white">
                {phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="shrink-0" style={{ color: 'var(--color-gold-400)' }} />
              <a href={`mailto:${email}`} className="hover:text-white">
                {email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-app flex flex-col md:flex-row items-center justify-between gap-3 py-6 text-xs text-white/50">
          <p>
            &copy; {year} {siteNameFull}. {t('footer.rights')}
          </p>
          <p>{t('footer.madeFor')}</p>
        </div>
      </div>
    </footer>
  )
}
