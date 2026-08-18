import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function ImageCarousel({ images, alt = '' }) {
  const [index, setIndex] = useState(0)

  if (!images || images.length === 0) return null

  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length)
  const next = () => setIndex((i) => (i + 1) % images.length)

  return (
    <div className="relative rounded-3xl overflow-hidden card-shadow h-72 md:h-96 group">
      <img src={images[index]} alt={alt} className="w-full h-full object-cover" />

      {images.length > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="Предыдущее фото"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <ChevronLeft size={18} style={{ color: 'var(--color-navy-950)' }} />
          </button>
          <button
            onClick={next}
            aria-label="Следующее фото"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <ChevronRight size={18} style={{ color: 'var(--color-navy-950)' }} />
          </button>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Фото ${i + 1}`}
                className="w-2 h-2 rounded-full transition-all"
                style={{
                  backgroundColor: i === index ? 'var(--color-gold-400)' : 'rgba(255,255,255,0.6)',
                  width: i === index ? '1.25rem' : '0.5rem',
                }}
              />
            ))}
          </div>

          <span className="absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full bg-black/50 text-white">
            {index + 1} / {images.length}
          </span>
        </>
      )}
    </div>
  )
}
