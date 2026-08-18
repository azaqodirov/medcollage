import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useParams, Navigate } from 'react-router-dom'
import { ArrowRight, ArrowLeft, Mail, UserRound } from 'lucide-react'
import PageHero from '../components/common/PageHero.jsx'
import CmsState from '../components/common/CmsState.jsx'
import ImageCarousel from '../components/common/ImageCarousel.jsx'
import { useCmsCollection } from '../hooks/useCms.js'
import { useSiteSettingsContext } from '../context/SiteSettingsContext.jsx'
import { imageOrPlaceholder, mediaUrl } from '../lib/cms.js'

export default function DepartmentDetail() {
  const { t } = useTranslation()
  const { slug } = useParams()
  const { data: items, loading, error } = useCmsCollection('departments', { sort: 'order:asc' })
  const { data: settings } = useSiteSettingsContext()
  const department = items?.find((d) => d.slug === slug)

  useEffect(() => {
    if (department) document.title = `${department.title} — ${t('meta.siteNameFull')}`
  }, [department, t])

  if (!loading && !error && !department) return <Navigate to="/departments" replace />

  return (
    <CmsState loading={loading} error={error} minHeight="60vh">
      {department && (
        <DepartmentDetailContent department={department} items={items} settings={settings} t={t} />
      )}
    </CmsState>
  )
}

function DepartmentDetailContent({ department, items, settings, t }) {
  const others = items.filter((d) => d.slug !== department.slug).slice(0, 3)
  const galleryUrls = (department.gallery || []).map((img) => mediaUrl(img)).filter(Boolean)
  const mainImage = mediaUrl(department.image)
  const images = mainImage ? [mainImage, ...galleryUrls] : galleryUrls.length > 0 ? galleryUrls : [imageOrPlaceholder(null, department.slug, '900/600')]
  const staff = department.staff || []
  const email = settings?.email

  return (
    <>
      <PageHero title={department.title} breadcrumb={t('departments.hero.breadcrumb')} />

      <section className="section-py">
        <div className="container-app grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 flex flex-col gap-8">
            <ImageCarousel images={images} alt={department.title} />

            <h2 className="text-2xl font-extrabold text-navy-950" style={{ color: 'var(--color-navy-950)' }}>
              {department.title}
            </h2>
            <p className="text-slate-500 leading-relaxed text-base">
              {department.description || department.text}
            </p>

            {staff.length > 0 && (
              <div className="rounded-3xl bg-white border border-black/5 card-shadow p-7">
                <h3 className="font-bold text-navy-950 mb-5" style={{ color: 'var(--color-navy-950)' }}>
                  {t('departments.staffTitle')}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {staff.map((person) => (
                    <div key={person.id} className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 card-shadow">
                        <img
                          src={imageOrPlaceholder(person.photo, `staff-${person.id}`, '120/120')}
                          alt={person.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-semibold text-navy-900 text-sm">{person.name}</div>
                        {person.role && <div className="text-xs text-slate-500 mt-0.5">{person.role}</div>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="flex flex-col gap-6">
            <div className="rounded-3xl border border-black/5 card-shadow p-7 flex flex-col gap-5 bg-white sticky top-28">
              <h3 className="font-bold text-navy-950" style={{ color: 'var(--color-navy-950)' }}>
                {department.title}
              </h3>

              {department.head && (
                <div className="flex items-center gap-3 text-sm">
                  <UserRound size={18} style={{ color: 'var(--color-primary-700)' }} className="shrink-0" />
                  <div>
                    <div className="text-slate-400 text-xs">
                      {department.headRole || t('departments.headDefaultRole')}
                    </div>
                    <div className="font-semibold text-navy-900">{department.head}</div>
                  </div>
                </div>
              )}

              {email && (
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-3 text-sm hover:opacity-80 transition-opacity"
                >
                  <Mail size={18} style={{ color: 'var(--color-primary-700)' }} className="shrink-0" />
                  <span className="font-semibold text-navy-900">{email}</span>
                </a>
              )}

              <Link to="/contact" className="btn btn-primary w-full mt-2">
                {t('common.applyNow')}
                <ArrowRight size={17} />
              </Link>
              <Link
                to="/departments"
                className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold"
                style={{ color: 'var(--color-primary-700)' }}
              >
                <ArrowLeft size={15} />
                {t('common.backToList')}
              </Link>
            </div>
          </aside>
        </div>

        {others.length > 0 && (
          <div className="container-app mt-16">
            <h3 className="text-xl font-extrabold text-navy-950 mb-6" style={{ color: 'var(--color-navy-950)' }}>
              {t('nav.departments')}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {others.map((d) => (
                <Link
                  key={d.slug}
                  to={`/departments/${d.slug}`}
                  className="group flex flex-col gap-3 p-6 rounded-2xl border border-black/5 hover:card-shadow transition-all"
                >
                  <h4 className="font-bold text-sm text-navy-900">{d.title}</h4>
                  <span
                    className="inline-flex items-center gap-1 text-xs font-semibold"
                    style={{ color: 'var(--color-primary-700)' }}
                  >
                    {t('common.readMore')}
                    <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  )
}
