import { Quote } from 'lucide-react'
import { imageOrPlaceholder } from '../../lib/cms.js'

export default function DirectorQuote({ content }) {
  return (
    <section className="section-py" style={{ backgroundColor: '#f7f9fc' }}>
      <div className="container-app">
        <div
          className="relative overflow-hidden rounded-[2rem] grid grid-cols-1 md:grid-cols-5"
          style={{ background: 'linear-gradient(120deg, var(--color-navy-950), var(--color-primary-900))' }}
        >
          <div className="md:col-span-2 h-64 md:h-auto">
            <img
              src={imageOrPlaceholder(content.quoteImage, 'director', '600/700')}
              alt={content.quoteName}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:col-span-3 relative p-8 md:p-14 flex flex-col justify-center">
            <Quote size={64} className="opacity-10 absolute top-6 right-8" style={{ color: '#fff' }} />
            <span className="eyebrow" style={{ color: 'var(--color-gold-400)' }}>
              {content.quoteEyebrow}
            </span>
            <p className="mt-5 text-lg md:text-2xl font-medium text-white leading-relaxed max-w-2xl">
              &laquo;{content.quoteText}&raquo;
            </p>
            <div className="mt-8 flex items-center gap-4">
              <div className="w-12 h-0.5" style={{ backgroundColor: 'var(--color-gold-400)' }} />
              <div>
                <div className="font-bold text-white">{content.quoteName}</div>
                <div className="text-sm text-white/60">{content.quoteRole}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
