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
import { AppointmentPage } from './pages/AppointmentPage'
import { ContactPage } from './pages/ContactPage'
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

function parseRouteFromLocation(loc = window.location) {
  const pathname = (loc.pathname || '/').replace(/\/+$/, '') || '/'
  const hash = loc.hash || ''
  const searchParams = new URLSearchParams(loc.search || '')

  if (pathname === '/services' || pathname.startsWith('/services/')) {
    const serviceId = pathname.replace(/^\/services\/?/, '').trim()
    return {
      page: 'services',
      targetId: serviceId ? `service-${serviceId}` : null,
      serviceId: null,
    }
  }

  if (pathname === '/about') {
    return {
      page: 'about',
      targetId: null,
      serviceId: null,
    }
  }

  if (pathname === '/contact') {
    return {
      page: 'contact',
      targetId: null,
      serviceId: null,
    }
  }

  if (pathname === '/appointment' || pathname.startsWith('/appointment/')) {
    const pathService = pathname.replace(/^\/appointment\/?/, '').trim()
    const queryService = searchParams.get('service')?.trim() || ''
    return {
      page: 'appointment',
      targetId: null,
      serviceId: queryService || pathService || null,
    }
  }

  // Fallback compatibility for hash-based URLs
  if (hash.startsWith('#/services')) {
    const serviceId = hash.replace(/^#\/services\/?/, '').trim()
    return {
      page: 'services',
      targetId: serviceId ? `service-${serviceId}` : null,
      serviceId: null,
    }
  }
  if (hash.startsWith('#/about')) {
    return {
      page: 'about',
      targetId: null,
      serviceId: null,
    }
  }
  if (hash.startsWith('#/contact')) {
    return {
      page: 'contact',
      targetId: null,
      serviceId: null,
    }
  }
  if (hash.startsWith('#/appointment')) {
    const serviceId = hash.replace(/^#\/appointment\/?/, '').trim()
    return {
      page: 'appointment',
      targetId: null,
      serviceId: serviceId || null,
    }
  }

  const cleanHash = hash.replace(/^#/, '')
  return {
    page: 'home',
    targetId: cleanHash || null,
    serviceId: null,
  }
}

export function App() {
  const initialRoute = parseRouteFromLocation()
  const [language, setLanguage] = useState(getInitialLanguage)
  const [currentPage, setCurrentPage] = useState(initialRoute.page)
  const [pendingScrollTarget, setPendingScrollTarget] = useState(
    initialRoute.targetId
  )
  const [selectedServiceId, setSelectedServiceId] = useState(
    initialRoute.serviceId
  )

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
    } else if (currentPage === 'appointment') {
      document.title = `${copy.appointmentPage.headline} | ${copy.clinicName}`
    } else if (currentPage === 'contact') {
      document.title = `${copy.contactPage.headline} | ${copy.clinicName}`
    } else {
      document.title = `${copy.clinicName} | ${copy.locationTag}`
    }
  }, [
    currentPage,
    copy.appointmentPage.headline,
    copy.clinicName,
    copy.contactPage.headline,
    copy.locationTag,
    copy.nav.about,
    copy.servicesPage.headline,
  ])

  useEffect(() => {
    const handleRouteChange = () => {
      const next = parseRouteFromLocation()
      setCurrentPage(next.page)
      setPendingScrollTarget(next.targetId || 'top')
      if (next.page === 'appointment') {
        setSelectedServiceId(next.serviceId)
      }
    }
    window.addEventListener('popstate', handleRouteChange)
    window.addEventListener('hashchange', handleRouteChange)
    return () => {
      window.removeEventListener('popstate', handleRouteChange)
      window.removeEventListener('hashchange', handleRouteChange)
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
      const isTopHome = sectionId === CLINIC_CONFIG.sectionIds.home
      const nextUrl = isTopHome ? '/' : `/#${sectionId}`
      if (`${window.location.pathname}${window.location.hash}` !== nextUrl) {
        window.history.pushState(null, '', nextUrl)
      }
      if (currentPage !== 'home') {
        setCurrentPage('home')
        setPendingScrollTarget(isTopHome ? 'top' : sectionId)
      } else if (isTopHome) {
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
      const nextUrl = serviceId ? `/services/${serviceId}` : '/services'
      if (window.location.pathname !== nextUrl) {
        window.history.pushState(null, '', nextUrl)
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
    const nextUrl = '/about'
    if (window.location.pathname !== nextUrl) {
      window.history.pushState(null, '', nextUrl)
    }
    if (currentPage !== 'about') {
      window.scrollTo({ top: 0, behavior: 'instant' })
      setCurrentPage('about')
      setPendingScrollTarget('top')
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [currentPage])

  const navigateAppointment = useCallback(
    (serviceId = null) => {
      const nextUrl = serviceId
        ? `/appointment?service=${encodeURIComponent(serviceId)}`
        : '/appointment'
      if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
        window.history.pushState(null, '', nextUrl)
      }
      setSelectedServiceId(serviceId)
      if (currentPage !== 'appointment') {
        window.scrollTo({ top: 0, behavior: 'instant' })
        setCurrentPage('appointment')
        setPendingScrollTarget('top')
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    },
    [currentPage]
  )

  const navigateContact = useCallback(() => {
    const nextUrl = '/contact'
    if (window.location.pathname !== nextUrl) {
      window.history.pushState(null, '', nextUrl)
    }
    if (currentPage !== 'contact') {
      window.scrollTo({ top: 0, behavior: 'instant' })
      setCurrentPage('contact')
      setPendingScrollTarget('top')
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [currentPage])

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
          onNavigateAppointment={() => navigateAppointment()}
          onNavigateContact={navigateContact}
        />

        <main id="main-content" className="flex-1">
          {currentPage === 'services' ? (
            <ServicesPage
              copy={copy}
              language={language}
              englishClinicName={TRANSLATIONS.en.clinicName}
              onNavigateHome={navigateHome}
              onBookService={(serviceId) => navigateAppointment(serviceId || null)}
            />
          ) : currentPage === 'about' ? (
            <AboutPage
              copy={copy}
              onNavigateHome={navigateHome}
              onNavigateServices={navigateServices}
              onNavigateAppointment={() => navigateAppointment()}
            />
          ) : currentPage === 'appointment' ? (
            <AppointmentPage
              key={selectedServiceId || 'default'}
              copy={copy}
              language={language}
              initialServiceId={selectedServiceId}
              onNavigateHome={navigateHome}
            />
          ) : currentPage === 'contact' ? (
            <ContactPage
              copy={copy}
              onNavigateHome={navigateHome}
              onNavigateAppointment={() => navigateAppointment()}
            />
          ) : (
            <>
              <HeroSection
                copy={copy}
                onBookAppointment={() => navigateAppointment()}
                onContactUs={() => navigateContact()}
              />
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
                onBookAppointment={() => navigateAppointment()}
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
          onNavigateAppointment={() => navigateAppointment()}
          onNavigateContact={navigateContact}
        />
      </div>
    </MotionConfig>
  )
}

export default App
