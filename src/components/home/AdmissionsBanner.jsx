import { Link } from 'react-router-dom'
import { ArrowRight, GraduationCap } from 'lucide-react'

export default function AdmissionsBanner({ content }) {
  return (
    <section className="container-app -mt-2">
      <div
        className="relative overflow-hidden rounded-[2rem] px-8 py-12 md:px-14 md:py-14 flex flex-col md:flex-row items-center justify-between gap-8"
        style={{ background: 'linear-gradient(120deg, var(--color-primary-800), var(--color-navy-950))' }}
      >
        <div className="absolute inset-0 bg-dots opacity-10 pointer-events-none" />
        <div
          className="absolute -left-16 -bottom-16 w-72 h-72 rounded-full opacity-20 pointer-events-none"
          style={{ background: 'var(--color-gold-400)', filter: 'blur(100px)' }}
        />

        <div className="relative flex items-center gap-5">
          <div
            className="hidden sm:flex w-16 h-16 rounded-2xl items-center justify-center shrink-0"
            style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
          >
            <GraduationCap size={30} style={{ color: 'var(--color-gold-400)' }} />
          </div>
          <div>
            <h3 className="text-xl md:text-2xl font-extrabold text-white">{content.admissionsTitle}</h3>
            <p className="text-white/70 mt-2 max-w-lg text-sm md:text-base">{content.admissionsText}</p>
          </div>
        </div>

        <div className="relative flex items-center gap-8">
          <div className="text-center hidden md:block">
            <div className="text-3xl font-extrabold text-white">{content.admissionsCount}</div>
            <div className="text-xs text-white/60 max-w-[9rem] mt-1">{content.admissionsCountLabel}</div>
          </div>
          <Link to="/contact" className="btn btn-primary shrink-0 whitespace-nowrap">
            {content.admissionsCta}
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  )
}
