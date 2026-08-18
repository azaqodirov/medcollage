import { useTranslation } from 'react-i18next'
import { Globe2 } from 'lucide-react'

const COUNTRIES = {
  tj: ['Тоҷикистон', 'Қазоқистон', 'Қирғизистон', 'Украина', 'Русия'],
  ru: ['Таджикистан', 'Казахстан', 'Киргизия', 'Украина', 'Россия'],
  en: ['Tajikistan', 'Kazakhstan', 'Kyrgyzstan', 'Ukraine', 'Russia'],
}

export default function PartnersSection({ content }) {
  const { i18n } = useTranslation()
  const countries = COUNTRIES[i18n.language] || COUNTRIES.ru

  return (
    <section className="section-py !pt-0">
      <div className="container-app">
        <div className="rounded-[2rem] border border-black/5 card-shadow p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 md:gap-14">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: 'var(--color-primary-50)' }}
          >
            <Globe2 size={28} style={{ color: 'var(--color-primary-700)' }} />
          </div>
          <div className="flex-1">
            <h3 className="text-xl md:text-2xl font-extrabold text-navy-950 mb-2" style={{ color: 'var(--color-navy-950)' }}>
              {content.partnersTitle}
            </h3>
            <p className="text-slate-500 leading-relaxed max-w-2xl">{content.partnersText}</p>
          </div>
          <div className="flex flex-wrap gap-2.5 md:justify-end shrink-0">
            {countries.map((c) => (
              <span
                key={c}
                className="px-4 py-2 rounded-full text-sm font-semibold"
                style={{ backgroundColor: '#f7f9fc', color: 'var(--color-navy-800)' }}
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
