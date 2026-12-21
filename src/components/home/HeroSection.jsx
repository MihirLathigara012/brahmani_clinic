import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Award,
  Clock,
  Flower2,
  MessageCircle,
} from 'lucide-react'
import { CLINIC_INFO } from '../../data/clinicInfo'
import { useLanguage } from '../../context/languageStore'
import { CLINIC_EASE } from '../motionConfig'

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section className="sleek-hero-bg relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: CLINIC_EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-soft-pink/30 bg-white/80 px-3.5 py-1 text-xs font-medium text-deep-plum shadow-2xs backdrop-blur-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-soft-pink" />
              <span>{t.hero.eyebrow}</span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06, ease: CLINIC_EASE }}
              className="mt-6 font-serif text-[clamp(2.35rem,4.9vw,3.85rem)] leading-[1.09] font-medium tracking-[-0.02em] text-deep-plum"
            >
              {t.hero.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: CLINIC_EASE }}
              className="mt-5 max-w-lg text-base leading-relaxed text-plum-soft sm:text-[17px]"
            >
              {t.hero.description}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: CLINIC_EASE }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <motion.div whileHover={{ y: -1.5 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to={CLINIC_INFO.routes.appointment}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-deep-plum px-7 py-3.5 text-sm font-medium text-white shadow-button transition-colors duration-200 hover:bg-plum-soft sm:w-auto"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowUpRight className="h-4 w-4 text-soft-pink transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </motion.div>

              <motion.div whileHover={{ y: -1.5 }} whileTap={{ scale: 0.98 }}>
                <a
                  href={CLINIC_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border-soft bg-white px-7 py-3.5 text-sm font-medium text-deep-plum shadow-2xs transition-colors duration-200 hover:border-soft-pink/60 hover:bg-pale-blush sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 text-pink-deep" strokeWidth={1.8} />
                  <span>{t.hero.secondaryCta}</span>
                </a>
              </motion.div>
            </motion.div>

            {/* Quiet Trust Line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-plum-soft"
            >
              <span className="inline-flex items-center gap-2">
                <Award className="h-4 w-4 text-pink-deep" strokeWidth={1.8} />
                <span>
                  <strong className="font-semibold text-deep-plum">
                    {t.hero.trustValue}
                  </strong>{' '}
                  {t.hero.trustLabel}
                </span>
              </span>
              <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-light-lavender sm:block" />
              <span className="text-plum-muted">{CLINIC_INFO.qualifications}</span>
            </motion.div>
          </div>

          {/* Right Sleek Minimal Visual Frame */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12, ease: CLINIC_EASE }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-gradient-to-br from-pale-blush via-lavender-mist to-soft-pink/25 p-8 shadow-sleek sm:p-10">
              {/* Soft ambient spheres */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-48 w-48 rounded-full bg-light-lavender/45 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-soft-pink/35 blur-3xl"
              />

              {/* Centered Minimal Emblem */}
              <div className="relative flex min-h-[15rem] flex-col items-center justify-center text-center sm:min-h-[17rem]">
                <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-white/90 bg-white/65 shadow-card backdrop-blur-md">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-3.5 rounded-full border border-deep-plum/10"
                  />
                  <Flower2 className="h-11 w-11 text-pink-deep" strokeWidth={1.3} />
                </div>

                <p className="mt-7 font-serif text-xl font-medium text-deep-plum">
                  {CLINIC_INFO.name}
                </p>
                <p className="mt-1.5 text-xs text-plum-soft">
                  {t.hero.cardTitle}
                </p>
              </div>

              {/* Integrated Frosted Hours Bar */}
              <div className="relative mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-white/80 bg-white/75 p-4 backdrop-blur-md">
                <div>
                  <p className="flex items-center gap-1.5 text-[11px] font-medium text-plum-muted">
                    <Clock className="h-3 w-3 text-pink-deep" />
                    <span>{t.hero.morningBadge}</span>
                  </p>
                  <p className="mt-1 text-xs font-semibold text-deep-plum sm:text-[13px]">
                    {CLINIC_INFO.hours.morning}
                  </p>
                </div>
                <div className="border-l border-border-soft pl-3">
                  <p className="flex items-center gap-1.5 text-[11px] font-medium text-plum-muted">
                    <Clock className="h-3 w-3 text-lavender-deep" />
                    <span>{t.hero.eveningBadge}</span>
                  </p>
                  <p className="mt-1 text-xs font-semibold text-deep-plum sm:text-[13px]">
                    {CLINIC_INFO.hours.evening}
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-3 text-center text-[11px] text-plum-muted">
              {t.hero.illustrationNote}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
