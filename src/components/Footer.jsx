import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react'
import {
  CLINIC_CONFIG,
  getPhoneHref,
  getWhatsAppHref,
} from '../config/clinicConfig'
import { ClinicLogo } from './ClinicLogo'

export function Footer({
  language,
  onLanguageChange,
  copy,
  onNavigateHome,
  onNavigateServices,
  onNavigateAbout,
  onNavigateAppointment,
  onNavigateContact,
}) {
  const quickLinks = [
    {
      id: 'home',
      href: '/',
      label: copy.nav.home,
      onClick: (e) => {
        e.preventDefault()
        onNavigateHome(CLINIC_CONFIG.sectionIds.home)
      },
    },
    {
      id: 'services',
      href: '/services',
      label: copy.nav.services,
      onClick: (e) => {
        e.preventDefault()
        onNavigateServices()
      },
    },
    {
      id: 'about',
      href: '/about',
      label: copy.nav.about,
      onClick: (e) => {
        e.preventDefault()
        onNavigateAbout()
      },
    },
    {
      id: 'appointment',
      href: '/appointment',
      label: copy.nav.bookAppointment,
      onClick: (e) => {
        e.preventDefault()
        onNavigateAppointment()
      },
    },
    {
      id: 'contact',
      href: '/contact',
      label: copy.nav.contact,
      onClick: (e) => {
        e.preventDefault()
        onNavigateContact()
      },
    },
  ]

  return (
    <footer
      id={CLINIC_CONFIG.sectionIds.contact}
      className="bg-deep-plum text-white"
    >
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-accent-pink via-soft-pink to-primary-purple"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-10 sm:pt-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Clinic Logo, Name, Phone, Address & Map Links */}
          <div className="lg:col-span-4 space-y-5">
            <ClinicLogo
              clinicName={copy.clinicName}
              variant="light"
              showSubtitle
              subtitle={copy.locationTag}
            />

            <div className="space-y-3 pt-1 text-sm text-soft-pink/90">
              <div className="flex items-start gap-2.5">
                <Phone
                  className="size-4 text-soft-pink mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <span className="sr-only">{copy.footer.phoneLabel}: </span>
                  <a
                    href={getPhoneHref()}
                    className="font-medium text-white hover:text-soft-pink transition-colors"
                  >
                    {CLINIC_CONFIG.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin
                  className="size-4 text-soft-pink mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div className="space-y-2.5">
                  <p className="leading-relaxed text-white/90">
                    {CLINIC_CONFIG.location.fullAddress}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={CLINIC_CONFIG.maps.googleMapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-white/20"
                    >
                      <span>{copy.footer.googleMaps}</span>
                      <ExternalLink className="size-3" aria-hidden="true" />
                    </a>
                    <a
                      href={CLINIC_CONFIG.maps.appleMapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-white/20"
                    >
                      <span>{copy.footer.appleMaps}</span>
                      <ExternalLink className="size-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock
                  className="size-4 text-soft-pink mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <p className="text-white/85 leading-relaxed">
                  {copy.appointment.timingsLine}
                </p>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-xl font-semibold text-white">
              {copy.footer.quickLinksHeading}
            </h2>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={link.onClick}
                    className="inline-flex min-h-[36px] items-center text-sm text-white/85 transition-colors hover:text-soft-pink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Language Options */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-xl font-semibold text-white">
              {copy.footer.languageHeading}
            </h2>
            <div
              role="group"
              aria-label={copy.footer.languageHeading}
              className="flex flex-col items-start gap-2"
            >
              {CLINIC_CONFIG.languages.map((lang) => {
                const active = language === lang.code
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => onLanguageChange(lang.code)}
                    aria-pressed={active}
                    className={`inline-flex min-h-[40px] items-center whitespace-nowrap rounded-xl px-3.5 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-soft-pink text-deep-plum font-semibold'
                        : 'bg-white/10 text-white/90 hover:bg-white/20'
                    }`}
                  >
                    <span>
                      {lang.englishName}
                      {lang.nativeLabel !== lang.englishName
                        ? ` (${lang.nativeLabel})`
                        : ''}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Column 4: Contact & Optional Social Links */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-xl font-semibold text-white">
              {copy.footer.contactActionsHeading}
            </h2>
            <div className="flex flex-col gap-3">
              <a
                href={getPhoneHref()}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-soft-pink px-5 py-2.5 text-sm font-semibold text-deep-plum transition-colors hover:bg-white"
              >
                <Phone className="size-4 shrink-0" aria-hidden="true" />
                <span>{copy.footer.callNow}</span>
              </a>

              <a
                href={getWhatsAppHref(copy)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
                <span>{copy.footer.whatsapp}</span>
              </a>
            </div>

            {CLINIC_CONFIG.socialLinks.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {CLINIC_CONFIG.socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-medium text-white/90 transition-colors hover:bg-white/15"
                  >
                    <span>{social.label}</span>
                    <ExternalLink className="size-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-white/75">
          <p>
            &copy; {new Date().getFullYear()} {copy.clinicName}.{' '}
            {copy.footer.copyright}
          </p>
          <p className="text-soft-pink/85">{copy.locationTag}</p>
        </div>
      </div>
    </footer>
  )
}
