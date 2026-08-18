import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Stethoscope, HeartHandshake, TrendingUp, ShieldCheck, ArrowRight, Landmark } from 'lucide-react'
import PageHero from '../components/common/PageHero.jsx'
import SectionTitle from '../components/common/SectionTitle.jsx'
import CmsState from '../components/common/CmsState.jsx'
import { useCmsSingle } from '../hooks/useCms.js'
import { useSiteSettingsContext } from '../context/SiteSettingsContext.jsx'
import { imageOrPlaceholder } from '../lib/cms.js'

const VALUE_ICONS = [Stethoscope, HeartHandshake, TrendingUp, ShieldCheck]

export default function About() {
  const { t } = useTranslation()
  const { data: content, loading, error } = useCmsSingle('about-page-content')
  const { data: settings } = useSiteSettingsContext()

  useEffect(() => {
    document.title = `${t('about.hero.title')} — ${t('meta.siteNameFull')}`
  }, [t])

  return (
    <>
      <PageHero title={t('about.hero.title')} breadcrumb={t('about.hero.breadcrumb')} />
      <CmsState loading={loading} error={error} minHeight="60vh">
        {content && <AboutContent content={content} settings={settings} t={t} />}
      </CmsState>
    </>
  )
}

function AboutContent({ content, settings, t }) {
  const milestones = content.milestones ?? []
  const values = (content.values ?? []).map((v, i) => ({ ...v, icon: VALUE_ICONS[i] || Stethoscope }))
  const founded = settings?.founded ?? t('meta.founded')
  const director = settings?.director ?? t('meta.director')
  const directorTitle = settings?.directorTitle ?? t('meta.directorTitle')

  return (
    <>
      <section id="history" className="section-py scroll-mt-28">
        <div className="container-app grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div className="relative">
            <div className="rounded-3xl overflow-hidden card-shadow h-80 md:h-[26rem]">
              <img
                src={imageOrPlaceholder(content.historyImage, 'history', '800/900')}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:flex absolute -bottom-8 -left-6 items-center gap-3 bg-white rounded-2xl card-shadow px-6 py-5">
              <Landmark size={26} style={{ color: 'var(--color-primary-700)' }} />
              <div>
                <div className="text-2xl font-extrabold text-navy-950" style={{ color: 'var(--color-navy-950)' }}>
                  {founded}
                </div>
                <div className="text-xs text-slate-500 font-medium">{milestones[0]?.text}</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <span className="eyebrow">{content.historyEyebrow}</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy-950" style={{ color: 'var(--color-navy-950)' }}>
              {content.historyTitle}
            </h2>
            <p className="text-slate-500 leading-relaxed">{content.historyP1}</p>
            <p className="text-slate-500 leading-relaxed">{content.historyP2}</p>
            <p className="text-slate-500 leading-relaxed">{content.historyP3}</p>
          </div>
        </div>

        <div className="container-app mt-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {milestones.map((m) => (
              <div key={m.id} className="relative p-6 rounded-2xl border border-black/5 card-shadow bg-white">
                <div className="text-xl md:text-2xl font-extrabold" style={{ color: 'var(--color-primary-700)' }}>
                  {m.year}
                </div>
                <p className="text-sm text-slate-500 mt-2 leading-relaxed">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="mission" className="section-py scroll-mt-28" style={{ backgroundColor: '#f7f9fc' }}>
        <div className="container-app">
          <SectionTitle
            align="center"
            eyebrow={content.missionEyebrow}
            title={content.missionTitle}
            text={content.missionText}
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, text, id }) => (
              <div key={id} className="flex flex-col gap-4 p-7 rounded-3xl bg-white card-shadow">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{ backgroundColor: 'var(--color-primary-50)' }}
                >
                  <Icon size={24} style={{ color: 'var(--color-primary-700)' }} />
                </div>
                <h3 className="font-bold text-navy-950" style={{ color: 'var(--color-navy-950)' }}>
                  {title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="leadership" className="section-py scroll-mt-28">
        <div className="container-app">
          <SectionTitle
            align="center"
            eyebrow={content.leadershipEyebrow}
            title={content.leadershipTitle}
            text={content.leadershipText}
          />

          <div className="mt-12 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8 items-center bg-white rounded-[2rem] card-shadow p-6 md:p-10">
            <div className="md:col-span-2 rounded-3xl overflow-hidden h-72">
              <img
                src={imageOrPlaceholder(content.directorImage, 'director-portrait', '500/600')}
                alt={director}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-3 flex flex-col gap-3">
              <h3 className="text-xl md:text-2xl font-extrabold text-navy-950" style={{ color: 'var(--color-navy-950)' }}>
                {director}
              </h3>
              <span className="text-sm font-semibold" style={{ color: 'var(--color-gold-600)' }}>
                {directorTitle}
              </span>
              <p className="text-slate-500 leading-relaxed mt-2">{content.directorBio}</p>
              <Link
                to="/administration"
                className="inline-flex items-center gap-1.5 text-sm font-semibold mt-2 w-fit"
                style={{ color: 'var(--color-primary-700)' }}
              >
                {t('nav.administration')}
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-py pt-0">
        <div className="container-app">
          <div
            className="rounded-[2rem] p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 text-center md:text-left"
            style={{ background: 'linear-gradient(120deg, var(--color-navy-950), var(--color-primary-900))' }}
          >
            <ShieldCheck size={44} style={{ color: 'var(--color-gold-400)' }} className="shrink-0" />
            <div>
              <h3 className="text-xl font-extrabold text-white mb-2">{content.accreditationTitle}</h3>
              <p className="text-white/70 leading-relaxed max-w-2xl">{content.accreditationText}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
