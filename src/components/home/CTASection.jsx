import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function CTASection({ content }) {
  return (
    <section className="section-py pt-0">
      <div className="container-app">
        <div
          className="relative overflow-hidden rounded-[2rem] px-8 py-16 md:px-16 md:py-20 text-center flex flex-col items-center"
          style={{ background: 'linear-gradient(120deg, var(--color-primary-800), var(--color-navy-950))' }}
        >
          <div className="absolute inset-0 bg-dots opacity-10 pointer-events-none" />
          <div
            className="absolute left-1/2 -translate-x-1/2 -top-20 w-96 h-96 rounded-full opacity-20 pointer-events-none"
            style={{ background: 'var(--color-gold-400)', filter: 'blur(120px)' }}
          />
          <h2 className="relative text-3xl md:text-4xl font-extrabold text-white max-w-2xl leading-tight">
            {content.ctaTitle}
          </h2>
          <p className="relative text-white/70 mt-5 max-w-xl">{content.ctaText}</p>
          <div className="relative flex flex-wrap items-center justify-center gap-4 mt-9">
            <Link to="/contact" className="btn btn-primary">
              {content.ctaPrimary}
              <ArrowRight size={18} />
            </Link>
            <Link to="/specialties" className="btn btn-outline">
              {content.ctaSecondary}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
