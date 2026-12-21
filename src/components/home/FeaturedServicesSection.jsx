import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Baby,
  Feather,
  HeartPulse,
  Sparkles,
  Stethoscope,
  Zap,
} from 'lucide-react'
import { CLINIC_INFO } from '../../data/clinicInfo'
import { useLanguage } from '../../context/languageStore'
import { SectionReveal, StaggerCard, StaggerGrid } from '../MotionPrimitives'
import { CLINIC_EASE } from '../motionConfig'

const SERVICE_ICON_MAP = {
  'skin-care': Sparkles,
  'laser-hair-removal': Zap,
  'hair-care': Feather,
  'womens-healthcare': HeartPulse,
  'general-healthcare': Stethoscope,
  'child-healthcare': Baby,
}

export function FeaturedServicesSection() {
  const { t } = useLanguage()

  return (
    <section id="services" className="bg-white py-18 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.14em] text-pink-deep uppercase">
              {t.services.eyebrow}
            </p>
            <h2 className="mt-2.5 font-serif text-3xl font-medium tracking-tight text-deep-plum sm:text-4xl">
              {t.services.title}
            </h2>
            <p className="mt-3 text-base text-plum-soft">
              {t.services.description}
            </p>
          </div>

          <Link
            to={CLINIC_INFO.routes.services}
            className="group inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-border-soft bg-pale-blush/60 px-5 py-2.5 text-sm font-medium text-deep-plum transition-colors hover:border-soft-pink/60 hover:bg-pale-blush md:self-auto"
          >
            <span>{t.services.viewAllCta}</span>
            <ArrowUpRight className="h-4 w-4 text-pink-deep transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </SectionReveal>

        <StaggerGrid className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {t.services.items.map((service, idx) => {
            const Icon = SERVICE_ICON_MAP[service.id] || Sparkles
            const isPink = idx % 2 === 0

            return (
              <StaggerCard key={service.id} className="h-full">
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.22, ease: CLINIC_EASE }}
                  className="h-full"
                >
                  <Link
                    to={CLINIC_INFO.routes.services}
                    className="group flex h-full flex-col rounded-3xl border border-border-soft bg-white p-6 shadow-card transition-colors duration-200 hover:border-soft-pink/55 hover:bg-pale-blush/30 sm:p-7"
                  >
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                        isPink
                          ? 'bg-pale-blush text-pink-deep'
                          : 'bg-lavender-mist text-lavender-deep'
                      }`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.65} />
                    </span>

                    <h3 className="mt-5 font-serif text-xl font-medium text-deep-plum sm:text-[22px]">
                      {service.title}
                    </h3>

                    <p className="mt-2 flex-grow text-sm leading-relaxed text-plum-soft">
                      {service.description}
                    </p>

                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-deep-plum transition-colors group-hover:text-pink-deep">
                      <span>{t.services.exploreCta}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                </motion.div>
              </StaggerCard>
            )
          })}
        </StaggerGrid>
      </div>
    </section>
  )
}
