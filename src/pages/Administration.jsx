import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Mail } from 'lucide-react'
import PageHero from '../components/common/PageHero.jsx'
import SectionTitle from '../components/common/SectionTitle.jsx'
import CmsState from '../components/common/CmsState.jsx'
import { useCmsCollection } from '../hooks/useCms.js'
import { useSiteSettingsContext } from '../context/SiteSettingsContext.jsx'
import { imageOrPlaceholder } from '../lib/cms.js'

export default function Administration() {
  const { t } = useTranslation()
  const { data: members, loading, error } = useCmsCollection('team-members', { sort: 'order:asc' })
  const { data: settings } = useSiteSettingsContext()

  useEffect(() => {
    document.title = `${t('administration.hero.title')} — ${t('meta.siteNameFull')}`
  }, [t])

  return (
    <>
      <PageHero title={t('administration.hero.title')} breadcrumb={t('administration.hero.breadcrumb')} />

      <section className="section-py">
        <div className="container-app">
          <SectionTitle
            align="center"
            eyebrow={t('administration.intro.eyebrow')}
            title={t('administration.intro.title')}
            text={t('administration.intro.text')}
          />

          <CmsState loading={loading} error={error}>
            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {members?.map((m, i) => (
                <div
                  key={m.id}
                  className="flex flex-col items-center text-center gap-4 p-7 rounded-3xl border border-black/5 card-shadow bg-white"
                >
                  <div className="w-24 h-24 rounded-full overflow-hidden card-shadow">
                    <img
                      src={imageOrPlaceholder(m.photo, `team${i}`, '240/240')}
                      alt={m.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-navy-950" style={{ color: 'var(--color-navy-950)' }}>
                      {m.name}
                    </h3>
                    <p className="text-sm mt-1 font-medium" style={{ color: 'var(--color-gold-600)' }}>
                      {m.role}
                    </p>
                  </div>
                  <a
                    href={`mailto:${settings?.email ?? ''}`}
                    className="w-9 h-9 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: 'var(--color-primary-50)' }}
                  >
                    <Mail size={15} style={{ color: 'var(--color-primary-700)' }} />
                  </a>
                </div>
              ))}
            </div>
          </CmsState>
        </div>
      </section>
    </>
  )
}
