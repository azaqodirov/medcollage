import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import Hero from '../components/home/Hero.jsx'
import ProgramsSection from '../components/home/ProgramsSection.jsx'
import AboutSection from '../components/home/AboutSection.jsx'
import AdmissionsBanner from '../components/home/AdmissionsBanner.jsx'
import LifeGallerySection from '../components/home/LifeGallerySection.jsx'
import NoticesSection from '../components/home/NoticesSection.jsx'
import DepartmentsPreview from '../components/home/DepartmentsPreview.jsx'
import DirectorQuote from '../components/home/DirectorQuote.jsx'
import NewsSection from '../components/home/NewsSection.jsx'
import PartnersSection from '../components/home/PartnersSection.jsx'
import CTASection from '../components/home/CTASection.jsx'
import CmsState from '../components/common/CmsState.jsx'
import { useCmsSingle } from '../hooks/useCms.js'

export default function Home() {
  const { t } = useTranslation()
  const { data: content, loading, error } = useCmsSingle('home-page-content')

  useEffect(() => {
    document.title = `${t('meta.siteNameFull')} — ${t('home.hero.eyebrow')}`
  }, [t])

  return (
    <CmsState loading={loading} error={error} minHeight="100vh">
      {content && (
        <>
          <Hero content={content} />
          <ProgramsSection />
          <AboutSection content={content} />
          <AdmissionsBanner content={content} />
          <LifeGallerySection />
          <NoticesSection />
          <DepartmentsPreview />
          <DirectorQuote content={content} />
          <NewsSection />
          <PartnersSection content={content} />
          <CTASection content={content} />
        </>
      )}
    </CmsState>
  )
}
