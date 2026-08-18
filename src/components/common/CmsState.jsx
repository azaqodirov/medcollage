import { Loader2, AlertTriangle } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function CmsState({ loading, error, children, minHeight = '16rem' }) {
  const { t } = useTranslation()

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16" style={{ minHeight }}>
        <Loader2 size={28} className="animate-spin" style={{ color: 'var(--color-primary-600)' }} />
      </div>
    )
  }

  if (error) {
    return (
      <div
        className="flex flex-col items-center justify-center gap-3 py-16 text-center"
        style={{ minHeight }}
      >
        <AlertTriangle size={28} style={{ color: 'var(--color-gold-600)' }} />
        <p className="text-sm text-slate-500 max-w-sm">{t('common.cmsError')}</p>
      </div>
    )
  }

  return children
}
