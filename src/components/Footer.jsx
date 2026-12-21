import { Link } from 'react-router-dom'
import { ArrowUpRight, Flower2, MapPin, MessageCircle, Phone } from 'lucide-react'
import { CLINIC_INFO } from '../data/clinicInfo'
import { useLanguage } from '../context/languageStore'
import { LanguageSelector } from './LanguageSelector'

export function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  const navLinks = [
    { to: CLINIC_INFO.routes.home, label: t.nav.home },
    { to: CLINIC_INFO.routes.services, label: t.nav.services },
    { to: CLINIC_INFO.routes.appointment, label: t.nav.appointment },
    { to: CLINIC_INFO.routes.about, label: t.nav.about },
  ]

  return (
    <footer className="bg-deep-plum text-pale-blush">
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link
              to={CLINIC_INFO.routes.home}
              className="inline-flex items-center gap-3"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-soft-pink">
                <Flower2 className="h-5 w-5" strokeWidth={1.6} />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-serif text-lg font-medium text-white">
                  {CLINIC_INFO.name}
                </span>
                <span className="text-xs text-lavender-mist/70">
                  {CLINIC_INFO.doctorName} · {CLINIC_INFO.qualifications}
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-lavender-mist/78">
              {t.footer.tagline}
            </p>
          </div>

          {/* Menu */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="text-xs font-medium tracking-wider text-soft-pink uppercase">
              {t.footer.quickLinksTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-lavender-mist/82 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-medium tracking-wider text-soft-pink uppercase">
              {t.footer.contactTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-lavender-mist/82">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-light-lavender" />
                <span>{CLINIC_INFO.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-light-lavender" />
                <a href={CLINIC_INFO.phoneHref} className="transition-colors hover:text-white">
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={CLINIC_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-soft-pink transition-colors hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.footer.whatsappCta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Language */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-medium tracking-wider text-soft-pink uppercase">
              {t.footer.languageTitle}
            </h3>
            <div className="mt-4">
              <LanguageSelector variant="dark" />
            </div>
            <p className="mt-4 text-xs leading-relaxed text-lavender-mist/65">
              {t.footer.hoursSummary}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-white/12 pt-6 text-xs text-lavender-mist/65 sm:flex-row sm:items-center">
          <p>
            © {year} {CLINIC_INFO.name}. {t.footer.copyright}
          </p>
          <p>{CLINIC_INFO.locationShort}</p>
        </div>
      </div>
    </footer>
  )
}
