import { ArrowRight, Award, Stethoscope, UserRound } from 'lucide-react'
import { CLINIC_CONFIG } from '../config/clinicConfig'
import { MotionReveal } from './MotionSection'

export function DoctorSection({ copy, onKnowMore }) {
  return (
    <section
      id={CLINIC_CONFIG.sectionIds.doctor}
      className="bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <MotionReveal y={14}>
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-14">
            {/* Portrait Frame */}
            <div className="md:col-span-5">
              {/*
                DOCTOR PHOTOGRAPH SLOT:
                Replace the tasteful placeholder below with Dr. Jayshree P. Kakadiya's
                approved photograph once provided:
                <img
                  src={doctorPortrait}
                  alt={copy.doctor.name}
                  className="aspect-[3/4] w-full rounded-3xl object-cover object-top border border-pink-border shadow-clinic"
                />
              */}
              <div
                role="img"
                aria-label={copy.doctor.portraitAlt}
                className="mx-auto max-w-xs md:max-w-none flex aspect-[3/4] flex-col items-center justify-center rounded-3xl border border-pink-border bg-gradient-to-b from-blush-pink via-soft-neutral to-light-lavender/75 p-6 text-center shadow-clinic"
              >
                <div className="mb-5 flex size-24 items-center justify-center rounded-full border-4 border-white bg-soft-pink/80 shadow-xs">
                  <UserRound
                    className="size-11 text-primary-purple-deep"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>
                <p className="font-display text-xl font-semibold text-deep-plum">
                  {copy.doctor.name}
                </p>
                <p className="mt-1 text-xs font-semibold text-primary-purple-deep">
                  {copy.doctor.qualifications}
                </p>
                <p className="mt-4 max-w-[14rem] rounded-full border border-lavender-border bg-white/90 px-3.5 py-1.5 text-[11px] font-medium text-plum-muted">
                  {copy.doctor.portraitNote}
                </p>
              </div>
            </div>

            {/* Concise Doctor Profile */}
            <div className="md:col-span-7 space-y-5">
              <p className="text-sm font-semibold text-primary-purple-deep">
                {copy.doctor.kicker}
              </p>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-deep-plum leading-tight">
                {copy.doctor.name}
              </h2>

              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-lavender-border bg-light-lavender/70 px-4 py-1.5 text-sm font-semibold text-deep-plum">
                  <Stethoscope
                    className="size-4 text-primary-purple-deep shrink-0"
                    aria-hidden="true"
                  />
                  <span>{copy.doctor.qualifications}</span>
                </span>

                <span className="inline-flex items-center gap-2 rounded-full border border-pink-border bg-blush-pink px-4 py-1.5 text-sm font-semibold text-deep-plum">
                  <Award
                    className="size-4 text-accent-pink-deep shrink-0"
                    aria-hidden="true"
                  />
                  <span>{copy.doctor.experienceHighlight}</span>
                </span>
              </div>

              <p className="text-base sm:text-lg text-plum-muted leading-relaxed">
                {copy.doctor.shortIntro}
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onKnowMore}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-lavender-border bg-soft-neutral px-5 py-2.5 text-sm font-semibold text-deep-plum transition-colors hover:bg-light-lavender/65 hover:border-primary-purple/45 cursor-pointer"
                >
                  <span>{copy.doctor.knowMoreCta}</span>
                  <ArrowRight className="size-4 text-primary-purple-deep" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  )
}
