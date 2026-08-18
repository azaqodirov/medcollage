import { useState, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { ChevronDown, Globe } from 'lucide-react'

const LANGS = [
  { code: 'tj', label: 'ТҶ', name: 'Тоҷикӣ' },
  { code: 'ru', label: 'РУ', name: 'Русский' },
  { code: 'en', label: 'EN', name: 'English' },
]

export default function LanguageSwitcher({ variant = 'dark' }) {
  const { i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const isLight = variant === 'light'
  const current = LANGS.find((l) => l.code === i18n.language) || LANGS[1]

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center gap-1.5 text-sm font-semibold px-3 py-2 rounded-full border transition-colors ${
          isLight
            ? 'border-white/25 text-white hover:bg-white/10'
            : 'border-black/10 text-navy-900 hover:bg-black/5'
        }`}
      >
        <Globe size={15} />
        {current.label}
        <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-36 bg-white rounded-xl shadow-xl border border-black/5 py-1.5 z-50 overflow-hidden">
          {LANGS.map((l) => (
            <button
              key={l.code}
              onClick={() => {
                i18n.changeLanguage(l.code)
                setOpen(false)
              }}
              className={`w-full text-left px-4 py-2 text-sm font-medium flex items-center justify-between hover:bg-primary-50 transition-colors ${
                l.code === i18n.language ? 'text-primary-700 bg-primary-50/60' : 'text-navy-800'
              }`}
              style={l.code === i18n.language ? { color: 'var(--color-primary-700)' } : undefined}
            >
              {l.name}
              <span className="text-xs opacity-60">{l.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
