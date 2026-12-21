import { Layout } from '../components/Layout'
import { HeroSection } from '../components/home/HeroSection'
import { ClinicIntroSection } from '../components/home/ClinicIntroSection'
import { DoctorSection } from '../components/home/DoctorSection'
import { FeaturedServicesSection } from '../components/home/FeaturedServicesSection'
import { ValuesHoursSection } from '../components/home/ValuesHoursSection'
import { AppointmentCtaSection } from '../components/home/AppointmentCtaSection'

export function HomePage() {
  return (
    <Layout>
      <HeroSection />
      <ClinicIntroSection />
      <DoctorSection />
      <FeaturedServicesSection />
      <ValuesHoursSection />
      <AppointmentCtaSection />
    </Layout>
  )
}
