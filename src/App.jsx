import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { LanguageProvider } from './context/LanguageContext'
import { HomePage } from './pages/HomePage'
import { ServicesPage } from './pages/ServicesPage'
import { AppointmentPage } from './pages/AppointmentPage'
import { AboutPage } from './pages/AboutPage'
import { CLINIC_INFO } from './data/clinicInfo'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <BrowserRouter>
          <Routes>
            <Route path={CLINIC_INFO.routes.home} element={<HomePage />} />
            <Route
              path={CLINIC_INFO.routes.services}
              element={<ServicesPage />}
            />
            <Route
              path={CLINIC_INFO.routes.appointment}
              element={<AppointmentPage />}
            />
            <Route path={CLINIC_INFO.routes.about} element={<AboutPage />} />
            <Route
              path="*"
              element={<Navigate to={CLINIC_INFO.routes.home} replace />}
            />
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </MotionConfig>
  )
}
