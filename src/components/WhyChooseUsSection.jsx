import { CLINIC_CONFIG } from '../config/clinicConfig'
import { ClinicIcon } from './ClinicIcon'
import { MotionReveal } from './MotionSection'

export function WhyChooseUsSection({ copy }) {
  return (
    <section
      id={CLINIC_CONFIG.sectionIds.values}
      className="bg-light-lavender/50 py-20 sm:py-24 border-y border-lavender-border/70"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <MotionReveal y={12} className="text-center mb-12 sm:mb-14">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-deep-plum leading-tight">
            {copy.values.heading}
          </h2>
        </MotionReveal>

        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-10 text-center">
          {copy.values.items.map((item, index) => (
            <MotionReveal
              key={item.id}
              delay={Math.min(index * 0.05, 0.18)}
              y={12}
              className="space-y-3"
            >
              <div
                className={`mx-auto inline-flex size-16 items-center justify-center rounded-full border bg-white shadow-2xs ${
                  index % 2 === 0
                    ? 'border-pink-border text-accent-pink-deep'
                    : 'border-lavender-border text-primary-purple-deep'
                }`}
              >
                <ClinicIcon name={item.icon} className="size-6.5" />
              </div>

              <h3 className="font-display text-2xl font-semibold text-deep-plum">
                {item.title}
              </h3>

              <p className="text-xs sm:text-sm text-plum-muted leading-relaxed">
                {item.shortLine}
              </p>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
