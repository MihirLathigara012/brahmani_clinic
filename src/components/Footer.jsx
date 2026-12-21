import { Link } from 'react-router-dom'
import { MapPin, MessageCircle, Phone } from 'lucide-react'
import { CLINIC_INFO } from '../data/clinicInfo'
import { useLanguage } from '../context/LanguageContext'

export function Footer() {
  const { copy } = useLanguage()

  const quickLinks = [
    { to: CLINIC_INFO.routes.home, label: copy.nav.home },
    { to: CLINIC_INFO.routes.services, label: copy.nav.services },
    { to: CLINIC_INFO.routes.appointment, label: copy.nav.appointment },
    { to: CLINIC_INFO.routes.about, label: copy.nav.about },
  ]

  return (
    <footer className="border-t border-purple-200/80 bg-linear-to-b from-purple-100/90 to-pink-100/80 text-plum">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-serif text-[19px] font-medium tracking-tight text-plum" style={{ fontFamily: 'var(--font-display)' }}>
              {copy.clinicName}
            </p>
            <p className="mt-3 text-[15.5px] font-medium text-plum">
              {copy.doctor.name}
            </p>
            <p className="text-[14.5px] text-mauve">
              {copy.doctor.qualifications}
            </p>
          </div>

          <div className="space-y-3.5 text-[15px] md:col-span-5">
            <div className="flex items-start gap-2.5 text-mauve">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-rose" strokeWidth={1.6} aria-hidden="true" />
              <p className="m-0">
                <span className="font-medium text-plum">
                  {copy.footer.addressLabel}:{' '}
                </span>
                {copy.footer.address}
              </p>
            </div>

            <div className="flex items-center gap-2.5 text-mauve">
              <Phone className="h-4 w-4 shrink-0 text-rose" strokeWidth={1.6} aria-hidden="true" />
              <p className="m-0">
                <span className="font-medium text-plum">
                  {copy.footer.phoneLabel}:{' '}
                </span>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="text-mauve underline decoration-purple-300 underline-offset-4 hover:text-plum"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </p>
            </div>

            <div className="flex items-center gap-2.5 text-mauve">
              <MessageCircle
                className="h-4 w-4 shrink-0 text-rose"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <p className="m-0">
                <span className="font-medium text-plum">
                  {copy.footer.whatsappLabel}:{' '}
                </span>
                <a
                  href={CLINIC_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-mauve underline decoration-purple-300 underline-offset-4 hover:text-plum"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </p>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-[14.5px] font-semibold text-plum">
              {copy.footer.quickLinksLabel}
            </p>
            <ul className="mt-3 flex list-none flex-col gap-2.5 p-0">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[15px] text-mauve transition-colors hover:text-pink-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-purple-200/70 pt-6 text-[13.5px] text-mauve">
          <p className="m-0">© {new Date().getFullYear()} {copy.footer.copyright}</p>
        </div>
      </div>
    </footer>
  )
}
