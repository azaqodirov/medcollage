export default function SectionTitle({ eyebrow, title, text, align = 'left', light = false }) {
  const alignClass = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'

  return (
    <div className={`flex flex-col gap-4 max-w-2xl ${alignClass}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2
        className={`text-3xl md:text-4xl font-extrabold leading-tight ${
          light ? 'text-white' : 'text-navy-950'
        }`}
        style={{ color: light ? '#fff' : 'var(--color-navy-950)' }}
      >
        {title}
      </h2>
      {text && (
        <p
          className="text-base md:text-lg leading-relaxed"
          style={{ color: light ? 'rgba(255,255,255,0.75)' : '#4b5768' }}
        >
          {text}
        </p>
      )}
    </div>
  )
}
