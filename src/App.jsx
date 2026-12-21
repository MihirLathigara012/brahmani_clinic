import { useEffect } from 'react'
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { LanguageProvider } from './context/LanguageContext'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { HomePage } from './pages/HomePage'
import { PlaceholderPage } from './pages/PlaceholderPage'
import { CLINIC_INFO } from './data/clinicInfo'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

function AppShell() {
  return (
    <div className="flex min-h-svh flex-col bg-pale-blush text-deep-plum">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path={CLINIC_INFO.routes.home} element={<HomePage />} />
          <Route
            path={CLINIC_INFO.routes.services}
            element={<PlaceholderPage titleKey="servicesTitle" />}
          />
          <Route
            path={CLINIC_INFO.routes.appointment}
            element={<PlaceholderPage titleKey="appointmentTitle" />}
          />
          <Route
            path={CLINIC_INFO.routes.about}
            element={<PlaceholderPage titleKey="aboutTitle" />}
          />
          <Route
            path="*"
            element={<Navigate to={CLINIC_INFO.routes.home} replace />}
          />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </LanguageProvider>
    </MotionConfig>
  )
}
