import { motion, useReducedMotion } from 'framer-motion'
import { CalendarCheck, Phone } from 'lucide-react'
import heroRoomVisual from '../assets/about-clinic-visual.jpg'
import { CLINIC_CONFIG } from '../config/clinicConfig'
import { MotionReveal } from './MotionSection'

export function HeroSection({ copy, onBookAppointment, onContactUs }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id={CLINIC_CONFIG.sectionIds.home}
      className="relative overflow-hidden bg-blush-pink/75 pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle architectural pink and lavender shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 size-[28rem] rounded-full bg-light-lavender/85"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-soft-pink/75"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Spacious Welcome Typography */}
          <div className="lg:col-span-6 space-y-7">
            <MotionReveal immediate delay={0} y={10}>
              <h1 className="font-display text-[2.45rem] sm:text-5xl lg:text-[3.7rem] xl:text-[4.15rem] font-semibold tracking-tight text-deep-plum leading-[1.06]">
                {copy.hero.headline}
              </h1>
            </MotionReveal>

            <MotionReveal immediate delay={0.07} y={10}>
              <p className="text-lg sm:text-xl text-plum-muted leading-relaxed max-w-lg">
                {copy.hero.supportingText}
              </p>
            </MotionReveal>

            <MotionReveal immediate delay={0.14} y={10}>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                <a
                  href="/appointment"
                  onClick={(e) => {
                    e.preventDefault()
                    onBookAppointment()
                  }}
                  className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-primary-purple-deep px-7 py-3 text-sm sm:text-base font-semibold text-white shadow-sm transition-colors hover:bg-deep-plum"
                >
                  <CalendarCheck className="size-4.5 shrink-0" aria-hidden="true" />
                  <span>{copy.hero.bookCta}</span>
                </a>

                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault()
                    onContactUs()
                  }}
                  className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full border border-lavender-border bg-white px-7 py-3 text-sm sm:text-base font-semibold text-deep-plum shadow-2xs transition-colors hover:bg-light-lavender/70 hover:border-primary-purple/45"
                >
                  <Phone
                    className="size-4 text-primary-purple-deep shrink-0"
                    aria-hidden="true"
                  />
                  <span>{copy.hero.contactCta}</span>
                </a>
              </div>
            </MotionReveal>
          </div>

          {/* Clean Welcoming Healthcare Visual */}
          <div className="lg:col-span-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto max-w-md sm:max-w-lg lg:max-w-none lg:pl-4"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-t-[10rem] rounded-b-[2rem] bg-soft-purple/90 border border-lavender-border"
              />

              <div className="relative overflow-hidden rounded-t-[10rem] rounded-b-[2rem] border-4 border-white bg-white shadow-clinic">
                <img
                  src={heroRoomVisual}
                  alt={copy.hero.imageAlt}
                  width={864}
                  height={1152}
                  loading="eager"
                  className="aspect-[4/4.5] sm:aspect-[4/4.3] w-full object-cover object-center"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
