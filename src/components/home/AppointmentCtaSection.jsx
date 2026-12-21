import { Link } from 'react-router-dom'
import { Calendar, MapPin, MessageCircle, Phone } from 'lucide-react'
import { CLINIC_INFO } from '../../data/clinicInfo'
import { useLanguage } from '../../context/LanguageContext'

export function AppointmentCtaSection() {
  const { copy } = useLanguage()

  return (
    <section className="mx-auto max-w-6xl px-5 pb-18 sm:px-8 sm:pb-24">
      <div className="cta-atmosphere rounded-[32px] p-7 text-plum shadow-[0_26px_64px_-28px_rgba(108,74,158,0.28)] ring-1 ring-purple-200/80 sm:p-12">
        <div className="grid items-center gap-9 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2 className="m-0 text-[2rem] leading-[1.15] font-medium text-plum sm:text-[2.5rem]">
              {copy.cta.heading}
            </h2>

            <p className="mt-4 max-w-[52ch] text-[17px] leading-[1.7] text-plum-soft">
              {copy.cta.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to={CLINIC_INFO.routes.appointment}
                className="inline-flex items-center gap-2 rounded-full bg-pink-accent px-6.5 py-3.5 text-[15px] font-medium text-white shadow-[0_12px_28px_-10px_rgba(156,59,104,0.52)] transition-colors hover:bg-pink-accent-dark"
              >
                <Calendar className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                <span>{copy.cta.primaryButton}</span>
              </Link>

              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-purple-300/80 bg-white/85 px-6 py-3.5 text-[15px] font-medium text-plum transition-colors hover:border-purple-tone hover:bg-purple-100"
              >
                <MessageCircle
                  className="h-4 w-4 text-purple-accent"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <span>{copy.cta.whatsappButton}</span>
              </a>
            </div>

            <p className="mt-4 mb-0 text-[14.5px] text-mauve">
              {copy.cta.whatsappNote}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="space-y-4 rounded-2xl bg-white/75 p-6 ring-1 ring-white/90 backdrop-blur-sm sm:p-7">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pink-100 text-pink-accent">
                  <MapPin className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <p className="m-0 text-[13.5px] font-semibold text-purple-accent">
                    {copy.cta.visitTitle}
                  </p>
                  <p className="mt-1 mb-0 text-[15px] leading-[1.6] text-plum">
                    {copy.footer.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-purple-200/70 pt-4">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-accent">
                  <Phone className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <p className="m-0 text-[13.5px] font-semibold text-purple-accent">
                    {copy.cta.contactTitle}
                  </p>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="mt-0.5 inline-block text-[16.5px] font-semibold text-pink-accent underline decoration-pink-300 underline-offset-4 hover:text-pink-accent-dark"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
