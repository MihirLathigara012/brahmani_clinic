import { ChevronRight } from 'lucide-react'
import { CLINIC_CONFIG } from '../config/clinicConfig'
import { SERVICE_MEDIA } from '../data/serviceMedia'
import { MotionReveal } from './MotionSection'

export function SpecialtiesSection({ copy, onExploreService }) {
  const featuredServices = copy.specialties.featuredIds
    .map((id) => copy.services.items.find((item) => item.id === id))
    .filter(Boolean)

  return (
    <section
      id={CLINIC_CONFIG.sectionIds.specialties}
      className="bg-soft-neutral py-20 sm:py-24 lg:py-28 border-y border-lavender-border/65"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal y={12} className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-deep-plum leading-tight">
            {copy.specialties.heading}
          </h2>
        </MotionReveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredServices.map((service, index) => (
            <MotionReveal
              key={service.id}
              delay={Math.min(index * 0.05, 0.2)}
              y={14}
              className="h-full"
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-lavender-border bg-white shadow-[0_8px_24px_-14px_rgba(73,56,83,0.08)] transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-primary-purple/45 hover:shadow-clinic-hover">
                <div className="overflow-hidden bg-blush-pink/40">
                  <img
                    src={SERVICE_MEDIA[service.id]}
                    alt={service.imageAlt}
                    width={1152}
                    height={864}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <h3 className="font-display text-2xl font-semibold text-deep-plum leading-snug">
                    {service.title}
                  </h3>

                  <div className="mt-4 pt-3 border-t border-lavender-border/60">
                    <button
                      type="button"
                      onClick={() => onExploreService(service.id)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-primary-purple-deep transition-colors hover:text-deep-plum cursor-pointer"
                    >
                      <span>{copy.specialties.exploreMore}</span>
                      <ChevronRight
                        className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
