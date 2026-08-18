import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, AlertTriangle } from 'lucide-react'
import PageHero from '../components/common/PageHero.jsx'
import SectionTitle from '../components/common/SectionTitle.jsx'
import { useSiteSettingsContext } from '../context/SiteSettingsContext.jsx'
import { submitContactMessage } from '../lib/cms.js'

export default function Contact() {
  const { t } = useTranslation()
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const { data: settings } = useSiteSettingsContext()

  useEffect(() => {
    document.title = `${t('contact.hero.title')} — ${t('meta.siteNameFull')}`
  }, [t])

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.target
    const data = new FormData(form)

    setStatus('sending')
    try {
      await submitContactMessage({
        name: data.get('name'),
        email: data.get('email'),
        phone: data.get('phone') || undefined,
        subject: data.get('subject') || undefined,
        message: data.get('message'),
      })
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  const info = [
    { icon: MapPin, title: t('contact.info.addressTitle'), value: settings?.address ?? t('meta.address') },
    { icon: Phone, title: t('contact.info.phoneTitle'), value: settings?.phone ?? t('meta.phone') },
    { icon: Mail, title: t('contact.info.emailTitle'), value: settings?.email ?? t('meta.email') },
    { icon: Clock, title: t('contact.info.hoursTitle'), value: settings?.workingHours ?? t('topbar.workingHours') },
  ]

  return (
    <>
      <PageHero title={t('contact.hero.title')} breadcrumb={t('contact.hero.breadcrumb')} />

      <section className="section-py">
        <div className="container-app">
          <SectionTitle
            align="center"
            eyebrow={t('contact.intro.eyebrow')}
            title={t('contact.intro.title')}
            text={t('contact.intro.text')}
          />

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {info.map(({ icon: Icon, title, value }) => (
              <div key={title} className="flex flex-col gap-3 p-6 rounded-3xl border border-black/5 card-shadow bg-white">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: 'var(--color-primary-50)' }}
                >
                  <Icon size={20} style={{ color: 'var(--color-primary-700)' }} />
                </div>
                <span className="text-xs font-bold uppercase tracking-wide text-slate-400">{title}</span>
                <span className="font-semibold text-navy-900 text-sm leading-relaxed">{value}</span>
              </div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-2 rounded-3xl overflow-hidden card-shadow h-80 lg:h-auto">
              <iframe
                title="map"
                className="w-full h-full min-h-80 border-0"
                src="https://www.openstreetmap.org/export/embed.html?bbox=68.7570%2C38.5398%2C68.8170%2C38.5798&layer=mapnik&marker=38.5598%2C68.7870"
              />
            </div>

            <div className="lg:col-span-3 rounded-3xl border border-black/5 card-shadow p-7 md:p-10 bg-white">
              {status === 'sent' ? (
                <div className="flex flex-col items-center justify-center text-center h-full py-10 gap-4">
                  <CheckCircle2 size={48} style={{ color: 'var(--color-primary-600)' }} />
                  <h3 className="text-xl font-bold text-navy-950" style={{ color: 'var(--color-navy-950)' }}>
                    {t('contact.form.sentTitle')}
                  </h3>
                  <p className="text-sm text-slate-500 max-w-sm">{t('contact.form.sentText')}</p>
                  <button onClick={() => setStatus('idle')} className="text-sm font-semibold" style={{ color: 'var(--color-primary-700)' }}>
                    {t('contact.form.sendAnother')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-navy-800">{t('contact.form.name')}</label>
                    <input
                      required
                      name="name"
                      type="text"
                      className="px-4 py-3 rounded-xl border border-black/10 outline-none focus:border-primary-400 text-sm"
                      style={{ backgroundColor: '#f7f9fc' }}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-navy-800">{t('contact.form.phone')}</label>
                    <input
                      name="phone"
                      type="tel"
                      className="px-4 py-3 rounded-xl border border-black/10 outline-none focus:border-primary-400 text-sm"
                      style={{ backgroundColor: '#f7f9fc' }}
                    />
                  </div>
                  <div className="flex flex-col gap-2 sm:col-span-2">
                    <label className="text-sm font-semibold text-navy-800">{t('contact.form.email')}</label>
                    <input
                      required
                      name="email"
                      type="email"
                      className="px-4 py-3 rounded-xl border border-black/10 outline-none focus:border-primary-400 text-sm"
                      style={{ backgroundColor: '#f7f9fc' }}
                    />
                  </div>
                  <div className="flex flex-col gap-2 sm:col-span-2">
                    <label className="text-sm font-semibold text-navy-800">{t('contact.form.subject')}</label>
                    <input
                      name="subject"
                      type="text"
                      className="px-4 py-3 rounded-xl border border-black/10 outline-none focus:border-primary-400 text-sm"
                      style={{ backgroundColor: '#f7f9fc' }}
                    />
                  </div>
                  <div className="flex flex-col gap-2 sm:col-span-2">
                    <label className="text-sm font-semibold text-navy-800">{t('contact.form.message')}</label>
                    <textarea
                      required
                      name="message"
                      rows={5}
                      className="px-4 py-3 rounded-xl border border-black/10 outline-none focus:border-primary-400 text-sm resize-none"
                      style={{ backgroundColor: '#f7f9fc' }}
                    />
                  </div>

                  {status === 'error' && (
                    <div className="sm:col-span-2 flex items-center gap-2 text-sm" style={{ color: 'var(--color-gold-600)' }}>
                      <AlertTriangle size={16} className="shrink-0" />
                      {t('contact.form.errorText')}
                    </div>
                  )}

                  <button type="submit" disabled={status === 'sending'} className="btn btn-primary sm:col-span-2 w-fit disabled:opacity-60">
                    {status === 'sending' ? t('contact.form.sending') : t('contact.form.submit')}
                    <Send size={16} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
