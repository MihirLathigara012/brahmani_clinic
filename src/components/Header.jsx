import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Flower2, Menu, X } from 'lucide-react'
import { CLINIC_INFO } from '../data/clinicInfo'
import { useLanguage } from '../context/languageStore'
import { LanguageSelector } from './LanguageSelector'
import { CLINIC_EASE } from './motionConfig'

export function Header() {
  const { t } = useLanguage()
  const location = useLocation()
  const [openMenuPath, setOpenMenuPath] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const mobileOpen = openMenuPath === location.pathname

  const navLinks = [
    { to: CLINIC_INFO.routes.home, label: t.nav.home, end: true },
    { to: CLINIC_INFO.routes.services, label: t.nav.services },
    { to: CLINIC_INFO.routes.appointment, label: t.nav.appointment },
    { to: CLINIC_INFO.routes.about, label: t.nav.about },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'border-border-soft bg-white/88 shadow-card backdrop-blur-xl'
          : 'border-transparent bg-pale-blush/70 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-19 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo Placeholder & Serif Brand Title */}
        <Link
          to={CLINIC_INFO.routes.home}
          className="group flex min-w-0 shrink-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-soft-pink"
        >
          <span
            aria-label={t.brand.logoPlaceholderAria}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-soft-pink/35 bg-gradient-to-br from-pale-blush via-white to-lavender-mist text-pink-deep shadow-2xs transition-transform duration-300 group-hover:scale-105"
          >
            <Flower2 className="h-5 w-5" strokeWidth={1.65} />
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate font-serif text-lg font-medium tracking-tight text-deep-plum sm:text-[19px]">
              {t.brand.name}
            </span>
            <span className="truncate text-[11px] text-plum-muted">
              {t.brand.subtitle}
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 xl:flex"
        >
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-deep-plum'
                    : 'text-plum-soft hover:text-deep-plum'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="sleek-nav-pill"
                      transition={{ duration: 0.3, ease: CLINIC_EASE }}
                      className="absolute inset-0 -z-10 rounded-full border border-border-soft bg-white shadow-2xs"
                    />
                  )}
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden items-center gap-3 xl:flex">
          <LanguageSelector />
          <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>
            <Link
              to={CLINIC_INFO.routes.appointment}
              className="group inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-deep-plum px-5 py-2.5 text-[13px] font-medium text-white shadow-button transition-colors duration-200 hover:bg-plum-soft"
            >
              <span>{t.nav.bookCta}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-soft-pink transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        </div>

        {/* Tablet & Mobile Actions */}
        <div className="flex items-center gap-2 xl:hidden">
          <Link
            to={CLINIC_INFO.routes.appointment}
            className="hidden items-center gap-1.5 rounded-full bg-deep-plum px-4 py-2 text-xs font-medium text-white shadow-2xs sm:inline-flex"
          >
            <span>{t.nav.bookCta}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-soft-pink" />
          </Link>
          <button
            type="button"
            onClick={() =>
              setOpenMenuPath((prev) =>
                prev === location.pathname ? null : location.pathname,
              )
            }
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border-soft bg-white/90 text-deep-plum transition-colors hover:bg-pale-blush"
          >
            {mobileOpen ? (
              <X className="h-4.5 w-4.5" strokeWidth={1.7} />
            ) : (
              <Menu className="h-4.5 w-4.5" strokeWidth={1.7} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: CLINIC_EASE }}
            className="overflow-hidden border-t border-border-soft bg-white/98 backdrop-blur-xl xl:hidden"
          >
            <div className="mx-auto max-w-6xl space-y-4 px-4 py-5 sm:px-6">
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {navLinks.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-pale-blush text-deep-plum'
                          : 'text-plum-soft hover:bg-lavender-mist/60 hover:text-deep-plum'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-soft-pink" />
                        )}
                      </>
                    )}
                  </NavLink>
                ))}
              </nav>

              <div className="flex flex-col gap-3 border-t border-border-soft pt-4 sm:flex-row sm:items-center sm:justify-between">
                <LanguageSelector />
                <Link
                  to={CLINIC_INFO.routes.appointment}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-deep-plum px-5 py-3 text-sm font-medium text-white shadow-button sm:w-auto"
                >
                  <span>{t.nav.bookCta}</span>
                  <ArrowUpRight className="h-4 w-4 text-soft-pink" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
