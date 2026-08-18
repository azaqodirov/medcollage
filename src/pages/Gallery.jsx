import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Expand, X } from 'lucide-react'
import PageHero from '../components/common/PageHero.jsx'
import SectionTitle from '../components/common/SectionTitle.jsx'
import CmsState from '../components/common/CmsState.jsx'
import { useCmsCollection } from '../hooks/useCms.js'
import { mediaUrl } from '../lib/cms.js'

// Порядок соответствует gallery.categories[1..4] в переводах и enum в CMS.
const CATEGORY_VALUES = ['academics', 'practice', 'events', 'campus']

export default function Gallery() {
  const { t } = useTranslation()
  const categories = t('gallery.categories', { returnObjects: true })
  const [active, setActive] = useState(0)
  const [lightbox, setLightbox] = useState(null)
  const { data: images, loading, error } = useCmsCollection('gallery-images', { sort: 'order:asc' })

  useEffect(() => {
    document.title = `${t('gallery.hero.title')} — ${t('meta.siteNameFull')}`
  }, [t])

  const filtered =
    active === 0 ? images ?? [] : (images ?? []).filter((img) => img.category === CATEGORY_VALUES[active - 1])

  return (
    <>
      <PageHero title={t('gallery.hero.title')} breadcrumb={t('gallery.hero.breadcrumb')} />

      <section className="section-py">
        <div className="container-app">
          <SectionTitle
            align="center"
            eyebrow={t('gallery.intro.eyebrow')}
            title={t('gallery.intro.title')}
            text={t('gallery.intro.text')}
          />

          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {categories.map((c, i) => (
              <button
                key={c}
                onClick={() => setActive(i)}
                className="px-5 py-2.5 rounded-full text-sm font-semibold transition-colors"
                style={{
                  backgroundColor: active === i ? 'var(--color-primary-800)' : '#f7f9fc',
                  color: active === i ? '#fff' : 'var(--color-navy-800)',
                }}
              >
                {c}
              </button>
            ))}
          </div>

          <CmsState loading={loading} error={error}>
            {filtered.length === 0 ? (
              <p className="text-center text-slate-400 py-16 mt-6">{t('gallery.empty')}</p>
            ) : (
              <div className="mt-12 columns-2 md:columns-3 gap-4 md:gap-5 [column-fill:_balance]">
                {filtered.map((img) => (
                  <button
                    key={img.id}
                    onClick={() => setLightbox(img)}
                    className="group relative w-full mb-4 md:mb-5 overflow-hidden rounded-2xl card-shadow block break-inside-avoid"
                  >
                    <img
                      src={mediaUrl(img.image)}
                      alt={img.caption || ''}
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                      <Expand size={22} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </CmsState>
        </div>
      </section>

      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-black/85 flex items-center justify-center p-6"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20"
            onClick={() => setLightbox(null)}
          >
            <X size={22} />
          </button>
          <img
            src={mediaUrl(lightbox.image)}
            alt={lightbox.caption || ''}
            className="max-h-[85vh] max-w-full rounded-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  )
}
