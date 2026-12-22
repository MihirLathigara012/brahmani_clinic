import { useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { AppointmentBannerSection } from './components/AppointmentBannerSection'
import { DoctorSection } from './components/DoctorSection'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { SpecialtiesSection } from './components/SpecialtiesSection'
import { WelcomeSection } from './components/WelcomeSection'
import { WhyChooseUsSection } from './components/WhyChooseUsSection'
import { CLINIC_CONFIG } from './config/clinicConfig'
import { TRANSLATIONS } from './data/translations'
import { AboutPage } from './pages/AboutPage'
import { ServicesPage } from './pages/ServicesPage'

const VALID_LANGUAGES = ['en', 'gu', 'hi']

function getInitialLanguage() {
  try {
    const saved = window.localStorage.getItem('brahmani_clinic_lang')
    if (saved && VALID_LANGUAGES.includes(saved)) {
      return saved
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return 'en'
}

function parseRouteFromHash(hash) {
  if (hash.startsWith('#/services')) {
    const serviceId = hash.replace(/^#\/services\/?/, '').trim()
    return {
      page: 'services',
      targetId: serviceId ? `service-${serviceId}` : null,
    }
  }
  if (hash.startsWith('#/about')) {
    return {
      page: 'about',
      targetId: null,
    }
  }
  const cleanHash = hash.replace(/^#/, '')
  return {
    page: 'home',
    targetId: cleanHash || null,
  }
}

export function App() {
  const initialRoute = parseRouteFromHash(window.location.hash)
  const [language, setLanguage] = useState(getInitialLanguage)
  const [currentPage, setCurrentPage] = useState(initialRoute.page)
  const [pendingScrollTarget, setPendingScrollTarget] = useState(
    initialRoute.targetId
  )
  const [selectedServiceId, setSelectedServiceId] = useState(null)

  const copy = TRANSLATIONS[language] || TRANSLATIONS.en

  useEffect(() => {
    document.documentElement.lang = language
    try {
      window.localStorage.setItem('brahmani_clinic_lang', language)
    } catch {
      // Ignore storage access errors
    }
  }, [language])

  useEffect(() => {
    if (currentPage === 'services') {
      document.title = `${copy.servicesPage.headline} | ${copy.clinicName}`
    } else if (currentPage === 'about') {
      document.title = `${copy.nav.about} | ${copy.clinicName}`
    } else {
      document.title = `${copy.clinicName} | ${copy.locationTag}`
    }
  }, [
    currentPage,
    copy.clinicName,
    copy.locationTag,
    copy.nav.about,
    copy.servicesPage.headline,
  ])

  useEffect(() => {
    const handleRouteChange = () => {
      const next = parseRouteFromHash(window.location.hash)
      setCurrentPage(next.page)
      setPendingScrollTarget(next.targetId || 'top')
    }
    window.addEventListener('hashchange', handleRouteChange)
    window.addEventListener('popstate', handleRouteChange)
    return () => {
      window.removeEventListener('hashchange', handleRouteChange)
      window.removeEventListener('popstate', handleRouteChange)
    }
  }, [])

  useEffect(() => {
    if (!pendingScrollTarget) return
    const timer = window.setTimeout(() => {
      if (pendingScrollTarget === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        const el = document.getElementById(pendingScrollTarget)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }
      setPendingScrollTarget(null)
    }, 60)
    return () => window.clearTimeout(timer)
  }, [currentPage, pendingScrollTarget])

  const navigateHome = useCallback(
    (sectionId = CLINIC_CONFIG.sectionIds.home) => {
      const nextHash = `#${sectionId}`
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash)
      }
      if (currentPage !== 'home') {
        setCurrentPage('home')
        setPendingScrollTarget(sectionId)
      } else if (sectionId === CLINIC_CONFIG.sectionIds.home) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        const el = document.getElementById(sectionId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }
    },
    [currentPage]
  )

  const navigateServices = useCallback(
    (serviceId = null) => {
      const nextHash = serviceId ? `#/services/${serviceId}` : '#/services'
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash)
      }
      const targetId = serviceId ? `service-${serviceId}` : 'top'
      if (currentPage !== 'services') {
        window.scrollTo({ top: 0, behavior: 'instant' })
        setCurrentPage('services')
        setPendingScrollTarget(targetId)
      } else if (serviceId) {
        const el = document.getElementById(targetId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    },
    [currentPage]
  )

  const navigateAbout = useCallback(() => {
    const nextHash = '#/about'
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash)
    }
    if (currentPage !== 'about') {
      window.scrollTo({ top: 0, behavior: 'instant' })
      setCurrentPage('about')
      setPendingScrollTarget('top')
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [currentPage])

  const handleBookFromServicesPage = useCallback(
    (serviceId) => {
      setSelectedServiceId(serviceId)
      navigateHome(CLINIC_CONFIG.sectionIds.appointment)
    },
    [navigateHome]
  )

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-deep-plum">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-deep-plum focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          {copy.skipToContent}
        </a>

        <Header
          language={language}
          onLanguageChange={setLanguage}
          copy={copy}
          currentPage={currentPage}
          onNavigateHome={navigateHome}
          onNavigateServices={navigateServices}
          onNavigateAbout={navigateAbout}
        />

        <main id="main-content" className="flex-1">
          {currentPage === 'services' ? (
            <ServicesPage
              copy={copy}
              onNavigateHome={navigateHome}
              onBookService={handleBookFromServicesPage}
            />
          ) : currentPage === 'about' ? (
            <AboutPage
              copy={copy}
              onNavigateHome={navigateHome}
              onNavigateServices={navigateServices}
            />
          ) : (
            <>
              <HeroSection copy={copy} />
              <WelcomeSection copy={copy} />
              <SpecialtiesSection
                copy={copy}
                onExploreService={(serviceId) => navigateServices(serviceId)}
              />
              <DoctorSection
                copy={copy}
                onKnowMore={() => navigateAbout()}
              />
              <WhyChooseUsSection copy={copy} />
              <AppointmentBannerSection
                copy={copy}
                selectedServiceId={selectedServiceId}
                onClearService={() => setSelectedServiceId(null)}
              />
            </>
          )}
        </main>

        <Footer
          language={language}
          onLanguageChange={setLanguage}
          copy={copy}
          onNavigateHome={navigateHome}
          onNavigateServices={navigateServices}
          onNavigateAbout={navigateAbout}
        />
      </div>
    </MotionConfig>
  )
}

export default App
