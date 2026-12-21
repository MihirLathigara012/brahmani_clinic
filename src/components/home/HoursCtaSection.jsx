import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Clock, MessageCircle, Phone } from 'lucide-react'
import { CLINIC_INFO } from '../../data/clinicInfo'
import { useLanguage } from '../../context/languageStore'
import { SectionReveal } from '../MotionPrimitives'

export function HoursCtaSection() {
  const { t } = useLanguage()

  return (
    <section id="hours" className="bg-white py-18 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal className="relative overflow-hidden rounded-[2rem] border border-border-soft bg-gradient-to-br from-lavender-mist/80 via-pale-blush/85 to-white p-7 shadow-sleek sm:p-11 lg:p-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Hours Side */}
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] text-pink-deep uppercase">
                <Clock className="h-3.5 w-3.5" />
                <span>{t.hours.eyebrow}</span>
              </p>

              <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-deep-plum sm:text-4xl">
                {t.hours.title}
              </h2>

              <p className="mt-3 max-w-lg text-base leading-relaxed text-plum-soft">
                {t.hours.description}
              </p>

              <div className="mt-7 grid gap-3.5 sm:grid-cols-2">
                <div className="rounded-2xl border border-white bg-white/90 p-5 shadow-2xs">
                  <p className="text-xs font-medium text-plum-muted">
                    {t.hours.morningLabel}
                  </p>
                  <p className="mt-1.5 text-lg font-semibold text-deep-plum">
                    {CLINIC_INFO.hours.morning}
                  </p>
                </div>

                <div className="rounded-2xl border border-white bg-white/90 p-5 shadow-2xs">
                  <p className="text-xs font-medium text-plum-muted">
                    {t.hours.eveningLabel}
                  </p>
                  <p className="mt-1.5 text-lg font-semibold text-deep-plum">
                    {CLINIC_INFO.hours.evening}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-xs text-plum-muted">
                {t.hours.daysNote}
              </p>
            </div>

            {/* Action Side */}
            <div className="flex flex-col gap-3.5 lg:col-span-5 lg:border-l lg:border-border-soft lg:pl-10">
              <div className="mb-1">
                <p className="text-xs font-medium text-plum-muted">
                  {t.hours.phoneLabel}
                </p>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="mt-1 inline-flex items-center gap-2 font-serif text-2xl font-medium text-deep-plum transition-colors hover:text-pink-deep sm:text-3xl"
                >
                  <Phone className="h-5 w-5 text-pink-deep" strokeWidth={1.7} />
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </a>
              </div>

              <motion.div whileHover={{ y: -1.5 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to={CLINIC_INFO.routes.appointment}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-deep-plum px-6 py-3.5 text-sm font-medium text-white shadow-button transition-colors hover:bg-plum-soft"
                >
                  <span>{t.hours.bookCta}</span>
                  <ArrowUpRight className="h-4 w-4 text-soft-pink transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </motion.div>

              <motion.div whileHover={{ y: -1.5 }} whileTap={{ scale: 0.98 }}>
                <a
                  href={CLINIC_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border-soft bg-white px-6 py-3.5 text-sm font-medium text-deep-plum shadow-2xs transition-colors hover:border-soft-pink/60 hover:bg-pale-blush"
                >
                  <MessageCircle className="h-4 w-4 text-pink-deep" strokeWidth={1.8} />
                  <span>{t.hours.whatsappCta}</span>
                </a>
              </motion.div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}
