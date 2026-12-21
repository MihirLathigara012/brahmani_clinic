import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { CLINIC_INFO } from '../data/clinicInfo'
import { LANGUAGES } from '../data/translations'
import { useLanguage } from '../context/LanguageContext'

function ClinicMark() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="36" height="36" rx="9" fill="#6E4BA3" />
      <path
        d="M18 8C14.8 11.8 13.5 15.2 13.5 18.2C13.5 21.1 15.5 23.5 18 24.5C20.5 23.5 22.5 21.1 22.5 18.2C22.5 15.2 21.2 11.8 18 8Z"
        fill="#FDF2F7"
      />
      <path
        d="M11 14.5C9.5 17.5 10.2 21.6 14.5 23.8C13.1 21.4 12.6 18.2 11 14.5Z"
        fill="#F5D0E2"
      />
      <path
        d="M25 14.5C26.5 17.5 25.8 21.6 21.5 23.8C22.9 21.4 23.4 18.2 25 14.5Z"
        fill="#F5D0E2"
      />
      <circle cx="18" cy="27.2" r="1.4" fill="#E7A7C6" />
    </svg>
  )
}

export function Header() {
  const { lang, setLang, copy } = useLanguage()
  const [mobileOpen, setMobileOpen] = useState(false)

  const navItems = [
    { to: CLINIC_INFO.routes.home, label: copy.nav.home, end: true },
    { to: CLINIC_INFO.routes.services, label: copy.nav.services },
    { to: CLINIC_INFO.routes.appointment, label: copy.nav.appointment },
    { to: CLINIC_INFO.routes.about, label: copy.nav.about },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-purple-200/70 bg-pink-50/85 backdrop-blur-md">
      <div className="mx-auto flex min-h-[76px] max-w-6xl items-center justify-between gap-4 px-5 py-2 sm:px-8">
        <Link
          to={CLINIC_INFO.routes.home}
          onClick={() => setMobileOpen(false)}
          className="flex shrink-0 items-center gap-3 text-plum no-underline"
        >
          <ClinicMark />
          <span className="whitespace-nowrap text-[15.5px] font-semibold tracking-tight sm:text-[16.5px]">
            {copy.clinicName}
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 lg:flex xl:gap-2"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition-colors xl:px-4 xl:text-[14.5px] ${
                  isActive
                    ? 'text-pink-accent'
                    : 'text-mauve hover:bg-purple-100/60 hover:text-plum'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-purple-100"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2.5 lg:flex xl:gap-3">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-full border border-purple-200/80 bg-purple-100/90 p-0.5"
          >
            {LANGUAGES.map((item) => {
              const active = lang === item.code
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLang(item.code)}
                  aria-pressed={active}
                  className={`relative cursor-pointer whitespace-nowrap rounded-full px-2.5 py-1 text-[12.5px] font-medium transition-colors xl:px-3 xl:text-[13px] ${
                    active ? 'text-plum' : 'text-mauve hover:text-plum'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="lang-pill"
                      transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-white shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              )
            })}
          </div>

          <Link
            to={CLINIC_INFO.routes.appointment}
            className="inline-flex items-center whitespace-nowrap rounded-full bg-pink-accent px-4.5 py-2 text-[13.5px] font-medium text-white shadow-[0_8px_20px_-8px_rgba(156,59,104,0.5)] transition-colors hover:bg-pink-accent-dark xl:px-5 xl:text-[14px]"
          >
            {copy.nav.bookCta}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? copy.nav.menuClose : copy.nav.menuOpen}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-purple-200 bg-purple-100 text-plum lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden border-t border-purple-200 bg-pink-50 lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-5 sm:px-8">
              <nav aria-label="Mobile" className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `rounded-lg px-3 py-2.5 text-[15.5px] font-medium ${
                        isActive
                          ? 'bg-purple-100 text-pink-accent'
                          : 'text-mauve hover:bg-pink-100 hover:text-plum'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-purple-200 pt-4">
                <div
                  role="group"
                  aria-label="Language"
                  className="inline-flex items-center rounded-full border border-purple-200/80 bg-purple-100 p-0.5"
                >
                  {LANGUAGES.map((item) => {
                    const active = lang === item.code
                    return (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => setLang(item.code)}
                        aria-pressed={active}
                        className={`cursor-pointer rounded-full px-3 py-1.5 text-[13px] font-medium ${
                          active
                            ? 'bg-white text-plum shadow-xs'
                            : 'text-mauve hover:text-plum'
                        }`}
                      >
                        {item.label}
                      </button>
                    )
                  })}
                </div>

                <Link
                  to={CLINIC_INFO.routes.appointment}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center rounded-full bg-pink-accent px-5 py-2 text-[14px] font-medium text-white hover:bg-pink-accent-dark"
                >
                  {copy.nav.bookCta}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
