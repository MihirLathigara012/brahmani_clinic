import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Award, Calendar, Clock, MapPin, MessageCircle } from 'lucide-react'
import heroClinicImg from '../../assets/clinic/hero-clinic.jpg'
import { CLINIC_INFO } from '../../data/clinicInfo'
import { useLanguage } from '../../context/LanguageContext'

export function HeroSection() {
  const { copy } = useLanguage()

  return (
    <section className="hero-atmosphere border-b border-purple-200/60">
      <div className="mx-auto max-w-6xl px-5 pt-12 pb-18 sm:px-8 sm:pt-16 sm:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 text-[14px] font-medium text-purple-accent">
              <MapPin
                className="h-4 w-4 text-pink-accent"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <span>{copy.hero.locationTag}</span>
            </div>

            <h1 className="mt-4 mb-0 text-[2.3rem] leading-[1.1] font-medium text-plum sm:text-[2.95rem] lg:text-[3.4rem]">
              {copy.hero.headline}
            </h1>

            <p className="mt-5 max-w-[50ch] text-[17.5px] leading-[1.7] text-mauve">
              {copy.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to={CLINIC_INFO.routes.appointment}
                className="inline-flex items-center gap-2 rounded-full bg-pink-accent px-6.5 py-3.5 text-[15px] font-medium text-white shadow-[0_12px_28px_-10px_rgba(156,59,104,0.52)] transition-all hover:bg-pink-accent-dark"
              >
                <Calendar className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                <span>{copy.hero.primaryCta}</span>
              </Link>

              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-purple-300/80 bg-white/80 px-6 py-3.5 text-[15px] font-medium text-plum backdrop-blur-xs transition-colors hover:border-purple-tone hover:bg-purple-100"
              >
                <MessageCircle
                  className="h-4 w-4 text-purple-accent"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <span>{copy.hero.whatsappCta}</span>
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-purple-200/70 pt-6 text-[14px] text-plum-soft">
              <span className="inline-flex items-center gap-2">
                <Award
                  className="h-4 w-4 text-pink-accent"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <span>{copy.hero.highlightExp}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock
                  className="h-4 w-4 text-purple-accent"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <span>{copy.hero.highlightHours}</span>
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-t-[170px] rounded-b-[32px] bg-linear-to-tr from-pink-200/65 via-purple-200/55 to-white/60 blur-xs"
              />
              <div className="relative overflow-hidden rounded-t-[160px] rounded-b-3xl bg-purple-100 ring-1 ring-white/80 shadow-[0_28px_64px_-24px_rgba(108,74,158,0.28)]">
                <img
                  src={heroClinicImg}
                  alt={copy.hero.imageAlt}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
