import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight } from 'lucide-react'
import SectionTitle from '../common/SectionTitle.jsx'
import { useCmsCollection } from '../../hooks/useCms.js'
import { imageOrPlaceholder } from '../../lib/cms.js'

const SEEDS = ['life1', 'life2', 'life3', 'life4', 'life5', 'life6']

export default function LifeGallerySection() {
  const { t } = useTranslation()
  const { data: images } = useCmsCollection('gallery-images', { sort: 'order:asc' })

  const tiles = SEEDS.map((seed, i) => imageOrPlaceholder(images?.[i]?.image, seed, '600/600'))

  return (
    <section className="section-py">
      <div className="container-app">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <SectionTitle eyebrow={t('home.life.eyebrow')} title={t('home.life.title')} text={t('home.life.text')} />
          <Link to="/gallery" className="btn btn-navy w-fit shrink-0">
            {t('common.viewAll')}
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
          {tiles.map((src, i) => (
            <Link
              key={SEEDS[i]}
              to="/gallery"
              className={`relative group overflow-hidden rounded-2xl card-shadow ${
                i === 0 ? 'col-span-2 row-span-2 aspect-square md:aspect-auto' : 'aspect-square'
              }`}
            >
              <img
                src={src}
                alt=""
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowUpRight size={16} style={{ color: 'var(--color-navy-950)' }} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
