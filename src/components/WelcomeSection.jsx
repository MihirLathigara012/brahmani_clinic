import { CLINIC_CONFIG } from '../config/clinicConfig'
import { MotionReveal } from './MotionSection'

export function WelcomeSection({ copy }) {
  return (
    <section
      id={CLINIC_CONFIG.sectionIds.welcome}
      className="bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <MotionReveal y={12}>
          <div
            aria-hidden="true"
            className="mx-auto mb-6 h-0.5 w-12 rounded-full bg-accent-pink/80"
          />
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-deep-plum leading-tight">
            {copy.welcome.heading}
          </h2>
          <p className="mt-6 text-base sm:text-lg text-plum-muted leading-[1.85]">
            {copy.welcome.body}
          </p>
        </MotionReveal>
      </div>
    </section>
  )
}
