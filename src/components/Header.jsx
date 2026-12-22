import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { CalendarCheck, Globe, Menu, X } from 'lucide-react'
import { CLINIC_CONFIG } from '../config/clinicConfig'
import { ClinicLogo } from './ClinicLogo'

export function Header({
  language,
  onLanguageChange,
  copy,
  currentPage,
  onNavigateHome,
  onNavigateServices,
  onNavigateAbout,
  onNavigateAppointment,
  onNavigateContact,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!mobileMenuOpen) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  const navItems = [
    {
      id: 'home',
      href: '/',
      label: copy.nav.home,
      isActive: currentPage === 'home',
      onClick: (e) => {
        e.preventDefault()
        setMobileMenuOpen(false)
        onNavigateHome(CLINIC_CONFIG.sectionIds.home)
      },
    },
    {
      id: 'services',
      href: '/services',
      label: copy.nav.services,
      isActive: currentPage === 'services',
      onClick: (e) => {
        e.preventDefault()
        setMobileMenuOpen(false)
        onNavigateServices()
      },
    },
    {
      id: 'about',
      href: '/about',
      label: copy.nav.about,
      isActive: currentPage === 'about',
      onClick: (e) => {
        e.preventDefault()
        setMobileMenuOpen(false)
        onNavigateAbout()
      },
    },
    {
      id: 'contact',
      href: '/contact',
      label: copy.nav.contact,
      isActive: currentPage === 'contact',
      onClick: (e) => {
        e.preventDefault()
        setMobileMenuOpen(false)
        onNavigateContact()
      },
    },
  ]

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-[background-color,box-shadow,border-color] duration-200 border-b ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-lavender-border shadow-[0_8px_28px_-12px_rgba(73,56,83,0.12)]'
          : 'bg-white/90 backdrop-blur-sm border-lavender-border/75'
      }`}
    >
      <div
        aria-hidden="true"
        className="h-0.5 w-full bg-gradient-to-r from-soft-pink via-accent-pink to-primary-purple"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-18 items-center justify-between gap-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault()
              setMobileMenuOpen(false)
              onNavigateHome(CLINIC_CONFIG.sectionIds.home)
            }}
            className="min-w-0 rounded-xl py-1 pr-2 transition-opacity hover:opacity-90"
          >
            <ClinicLogo clinicName={copy.clinicName} />
          </a>

          {/* Desktop Navigation: Home, Services, About Us, Contact */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-8"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={item.onClick}
                aria-current={item.isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium whitespace-nowrap transition-colors hover:text-primary-purple-deep after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:rounded-full after:bg-accent-pink after:transition-transform after:duration-200 ${
                  item.isActive
                    ? 'text-primary-purple-deep font-semibold after:scale-x-100'
                    : 'text-deep-plum/90 after:scale-x-0 hover:after:scale-x-100'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Language Selector & Book Appointment CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <div
              role="group"
              aria-label={copy.nav.languageLabel}
              className="inline-flex items-center rounded-full border border-lavender-border bg-soft-neutral p-1"
            >
              <Globe
                className="size-3.5 text-primary-purple ml-2 mr-1 shrink-0"
                aria-hidden="true"
              />
              {CLINIC_CONFIG.languages.map((lang) => {
                const active = language === lang.code
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => onLanguageChange(lang.code)}
                    aria-pressed={active}
                    className={`rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-white text-deep-plum font-semibold shadow-2xs'
                        : 'text-plum-muted hover:text-deep-plum'
                    }`}
                  >
                    {lang.nativeLabel}
                  </button>
                )
              })}
            </div>

            <a
              href="/appointment"
              aria-current={currentPage === 'appointment' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault()
                onNavigateAppointment()
              }}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap shadow-sm transition-colors ${
                currentPage === 'appointment'
                  ? 'bg-deep-plum ring-2 ring-accent-pink/50'
                  : 'bg-primary-purple-deep hover:bg-deep-plum'
              }`}
            >
              <CalendarCheck className="size-4 shrink-0" aria-hidden="true" />
              <span>{copy.nav.bookAppointment}</span>
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
            className="lg:hidden inline-flex items-center justify-center size-11 rounded-xl border border-lavender-border bg-soft-neutral text-deep-plum transition-colors hover:bg-blush-pink cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-lavender-border bg-white"
          >
            <div className="mx-auto max-w-7xl px-4 py-4 space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-medium text-plum-muted flex items-center gap-1.5">
                  <Globe className="size-3.5 text-primary-purple" aria-hidden="true" />
                  <span>{copy.nav.languageLabel}</span>
                </p>
                <div
                  role="group"
                  aria-label={copy.nav.languageLabel}
                  className="grid grid-cols-3 gap-2"
                >
                  {CLINIC_CONFIG.languages.map((lang) => {
                    const active = language === lang.code
                    return (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => onLanguageChange(lang.code)}
                        aria-pressed={active}
                        className={`min-h-[44px] rounded-xl border px-2 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                          active
                            ? 'border-primary-purple bg-light-lavender text-deep-plum font-semibold'
                            : 'border-lavender-border bg-soft-neutral text-plum-muted hover:bg-blush-pink'
                        }`}
                      >
                        {lang.nativeLabel}
                      </button>
                    )
                  })}
                </div>
              </div>

              <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={item.onClick}
                    aria-current={item.isActive ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center rounded-xl px-3 py-2.5 text-base font-medium transition-colors ${
                      item.isActive
                        ? 'bg-blush-pink text-primary-purple-deep font-semibold'
                        : 'text-deep-plum hover:bg-blush-pink hover:text-primary-purple-deep'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <a
                href="/appointment"
                aria-current={currentPage === 'appointment' ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault()
                  setMobileMenuOpen(false)
                  onNavigateAppointment()
                }}
                className={`flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-base font-semibold text-white shadow-sm transition-colors ${
                  currentPage === 'appointment'
                    ? 'bg-deep-plum'
                    : 'bg-primary-purple-deep hover:bg-deep-plum'
                }`}
              >
                <CalendarCheck className="size-5" aria-hidden="true" />
                <span>{copy.nav.bookAppointment}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
