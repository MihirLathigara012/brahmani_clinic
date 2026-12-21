import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Layout } from '../components/Layout'
import { DoctorSection } from '../components/home/DoctorSection'
import { ValuesHoursSection } from '../components/home/ValuesHoursSection'
import { CLINIC_INFO } from '../data/clinicInfo'
import { useLanguage } from '../context/LanguageContext'

export function AboutPage() {
  const { copy } = useLanguage()

  return (
    <Layout>
      <section className="hero-atmosphere border-b border-purple-200 mb-12">
        <div className="mx-auto max-w-6xl px-5 pt-12 pb-12 sm:px-8 sm:pt-16">
          <h1 className="m-0 max-w-2xl text-[2rem] leading-[1.15] font-semibold text-plum sm:text-[2.65rem]">
            {copy.aboutPage.title}
          </h1>
          <p className="mt-4 max-w-[58ch] text-[17px] leading-[1.65] text-mauve">
            {copy.aboutPage.subtitle}
          </p>
        </div>
      </section>

      <DoctorSection />

      <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <div className="rounded-3xl border border-purple-200/90 bg-white/90 p-6 shadow-[0_18px_44px_-24px_rgba(110,75,163,0.22)] sm:p-8">
          <h2 className="m-0 text-[1.5rem] font-semibold text-plum">
            {copy.aboutPage.visitHeading}
          </h2>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div className="flex items-start gap-3">
              <MapPin
                className="mt-1 h-5 w-5 shrink-0 text-rose"
                aria-hidden="true"
              />
              <div>
                <p className="m-0 text-[14px] font-medium text-mauve">
                  {copy.footer.addressLabel}
                </p>
                <p className="mt-1 mb-0 text-[15.5px] leading-[1.6] text-plum">
                  {copy.footer.address}
                </p>
                <a
                  href={CLINIC_INFO.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-[14.5px] font-medium text-rose underline underline-offset-4 hover:text-rose-hover"
                >
                  <span>{copy.aboutPage.directionsLink}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone
                className="mt-1 h-5 w-5 shrink-0 text-rose"
                aria-hidden="true"
              />
              <div>
                <p className="m-0 text-[14px] font-medium text-mauve">
                  {copy.footer.phoneLabel}
                </p>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="mt-1 inline-block text-[16px] font-semibold text-plum underline decoration-hairline underline-offset-4 hover:text-rose"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MessageCircle
                className="mt-1 h-5 w-5 shrink-0 text-rose"
                aria-hidden="true"
              />
              <div>
                <p className="m-0 text-[14px] font-medium text-mauve">
                  {copy.footer.whatsappLabel}
                </p>
                <a
                  href={CLINIC_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-[16px] font-semibold text-plum underline decoration-hairline underline-offset-4 hover:text-rose"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ValuesHoursSection />
    </Layout>
  )
}
