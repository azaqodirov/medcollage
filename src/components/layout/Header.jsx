import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react'
import Logo from './Logo.jsx'
import LanguageSwitcher from './LanguageSwitcher.jsx'
import TopBar from './TopBar.jsx'
import { useCmsCollection } from '../../hooks/useCms.js'

export default function Header() {
  const { t } = useTranslation()
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSub, setMobileSub] = useState(null)

  const isHome = location.pathname === '/'
  const solid = scrolled || !isHome

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40)
    }
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const { data: specialties } = useCmsCollection('specialties', { sort: 'order:asc' })

  const navItems = [
    { label: t('nav.home'), to: '/' },
    {
      label: t('nav.about'),
      to: '/about',
      children: [
        { label: t('nav.aboutHistory'), to: '/about#history' },
        { label: t('nav.aboutMission'), to: '/about#mission' },
        { label: t('nav.aboutLeadership'), to: '/about#leadership' },
        { label: t('nav.administration'), to: '/administration' },
      ],
    },
    {
      label: t('nav.specialties'),
      to: '/specialties',
      children: (specialties ?? []).map((s) => ({ label: s.title, to: `/specialties/${s.slug}` })),
    },
    { label: t('nav.departments'), to: '/departments' },
    { label: t('nav.news'), to: '/news' },
    { label: t('nav.gallery'), to: '/gallery' },
    { label: t('nav.contact'), to: '/contact' },
  ]

  const textColor = solid ? '' : 'text-white'

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {solid && <TopBar />}
      <div
        className={`transition-all duration-300 ${
          solid ? 'bg-white shadow-md' : 'bg-transparent'
        }`}
      >
        <div className="container-app flex items-center justify-between py-3">
          <Logo variant={solid ? 'dark' : 'light'} compact />

          <nav className="hidden xl:flex items-center gap-0.5">
            {navItems.map((item) => (
              <div key={item.to} className="relative group">
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-1 px-2.5 py-2 rounded-full text-[0.85rem] font-semibold transition-colors whitespace-nowrap ${textColor} ${
                      isActive
                        ? solid
                          ? ''
                          : ''
                        : ''
                    }`
                  }
                  style={({ isActive }) => ({
                    color: solid ? (isActive ? 'var(--color-primary-700)' : 'var(--color-navy-900)') : '#fff',
                    backgroundColor: isActive && solid ? 'var(--color-primary-50)' : 'transparent',
                  })}
                  end={item.to === '/'}
                >
                  {item.label}
                  {item.children && (
                    <ChevronDown size={14} className="opacity-60 group-hover:rotate-180 transition-transform" />
                  )}
                </NavLink>

                {item.children && (
                  <div className="absolute left-0 top-full pt-2 w-72 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-50">
                    <div className="bg-white rounded-2xl shadow-2xl border border-black/5 py-2 overflow-hidden">
                      {item.children.map((child) => (
                        <Link
                          key={child.to}
                          to={child.to}
                          className="flex items-center justify-between px-5 py-2.5 text-sm font-medium text-navy-800 hover:bg-primary-50 hover:pl-6 transition-all"
                          style={{ color: 'var(--color-navy-800)' }}
                        >
                          {child.label}
                          <ArrowRight size={13} className="opacity-0 group-hover:opacity-0" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="hidden xl:flex items-center gap-2.5 shrink-0">
            <LanguageSwitcher variant={solid ? 'dark' : 'light'} />
            <Link to="/contact" className="btn btn-primary text-sm whitespace-nowrap">
              {t('nav.applyNow')}
            </Link>
          </div>

          <button
            className="xl:hidden p-2 rounded-lg"
            style={{ color: solid ? 'var(--color-navy-950)' : '#fff' }}
            onClick={() => setMobileOpen(true)}
            aria-label="Menu"
          >
            <Menu size={26} />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-[60] xl:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-[85%] max-w-sm bg-white shadow-2xl flex flex-col overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-black/5">
              <Logo variant="dark" />
              <button onClick={() => setMobileOpen(false)} className="p-2" aria-label="Close">
                <X size={22} />
              </button>
            </div>
            <nav className="flex flex-col p-3">
              {navItems.map((item) => (
                <div key={item.to} className="border-b border-black/5 last:border-0">
                  <div className="flex items-center justify-between">
                    <Link
                      to={item.to}
                      className="flex-1 py-3.5 px-2 font-semibold text-navy-900"
                      style={{ color: 'var(--color-navy-900)' }}
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <button
                        className="p-3"
                        onClick={() => setMobileSub(mobileSub === item.to ? null : item.to)}
                      >
                        <ChevronDown
                          size={18}
                          className={`transition-transform ${mobileSub === item.to ? 'rotate-180' : ''}`}
                        />
                      </button>
                    )}
                  </div>
                  {item.children && mobileSub === item.to && (
                    <div className="pb-3 pl-4 flex flex-col gap-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.to}
                          to={child.to}
                          className="py-2 px-3 text-sm rounded-lg text-navy-700 hover:bg-primary-50"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
            <div className="p-4 mt-auto flex flex-col gap-3 border-t border-black/5">
              <LanguageSwitcher variant="dark" />
              <Link to="/contact" className="btn btn-primary w-full">
                {t('nav.applyNow')}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
