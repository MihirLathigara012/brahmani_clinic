import { HeroSection } from '../components/home/HeroSection'
import { ClinicIntroSection } from '../components/home/ClinicIntroSection'
import { DoctorSection } from '../components/home/DoctorSection'
import { FeaturedServicesSection } from '../components/home/FeaturedServicesSection'
import { ValuesSection } from '../components/home/ValuesSection'
import { HoursCtaSection } from '../components/home/HoursCtaSection'

export function HomePage() {
  return (
    <>
      <HeroSection />
      <ClinicIntroSection />
      <DoctorSection />
      <FeaturedServicesSection />
      <ValuesSection />
      <HoursCtaSection />
    </>
  )
}
