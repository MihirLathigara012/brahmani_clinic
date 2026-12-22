import {
  ArrowLeft,
  ArrowRight,
  Award,
  CalendarCheck,
  ExternalLink,
  MapPin,
  MessageCircle,
  Moon,
  Phone,
  Stethoscope,
  Sun,
  UserRound,
} from 'lucide-react'
import clinicVisual from '../assets/hero-clinic-visual.jpg'
import { CLINIC_CONFIG, getPhoneHref, getWhatsAppHref } from '../config/clinicConfig'
import { ClinicIcon } from '../components/ClinicIcon'
import { MotionReveal } from '../components/MotionSection'

export function AboutPage({ copy, onNavigateHome, onNavigateServices }) {
  return (
    <>
      {/* About Hero Banner */}
      <section className="relative overflow-hidden bg-blush-pink/80 pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-lavender-border/80">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-20 size-80 sm:size-96 rounded-full bg-light-lavender/85"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal immediate y={10}>
            <button
              type="button"
              onClick={() => onNavigateHome(CLINIC_CONFIG.sectionIds.home)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-lavender-border bg-white px-4 py-1.5 text-xs sm:text-sm font-semibold text-deep-plum shadow-2xs transition-colors hover:bg-light-lavender/65 cursor-pointer"
            >
              <ArrowLeft
                className="size-4 text-primary-purple-deep shrink-0"
                aria-hidden="true"
              />
              <span>{copy.aboutPage.backToHome}</span>
            </button>
          </MotionReveal>

          <MotionReveal immediate delay={0.05} y={12} className="mt-6 max-w-3xl">
            <p className="text-sm font-semibold text-primary-purple-deep mb-2">
              {copy.aboutPage.kicker}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-deep-plum leading-[1.1]">
              {copy.aboutPage.headline}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-plum-muted leading-relaxed">
              {copy.aboutPage.subtitle}
            </p>
          </MotionReveal>
        </div>
      </section>

      {/* Clinic Story & Atmosphere */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <MotionReveal y={14} className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 translate-x-2 translate-y-2 rounded-[2rem] bg-soft-pink/75 border border-pink-border"
                />
                <div className="relative overflow-hidden rounded-[2rem] border border-lavender-border bg-white p-2.5 shadow-clinic">
                  <img
                    src={clinicVisual}
                    alt={copy.aboutPage.imageAlt}
                    width={864}
                    height={1152}
                    className="aspect-[4/4.4] w-full rounded-[1.5rem] object-cover object-center"
                  />
                </div>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.06} y={12} className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-deep-plum leading-tight">
                {copy.aboutPage.storyHeading}
              </h2>

              <div className="space-y-4 text-base sm:text-lg text-plum-muted leading-relaxed">
                {copy.aboutPage.storyParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigateServices()}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-primary-purple-deep px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-deep-plum cursor-pointer"
                >
                  <span>{copy.aboutPage.exploreServicesCta}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Doctor Full Profile */}
      <section className="bg-soft-neutral py-16 sm:py-20 lg:py-24 border-y border-lavender-border/70">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <MotionReveal y={14}>
            <div className="rounded-[2rem] border border-pink-border bg-white p-6 sm:p-10 lg:p-12 shadow-clinic">
              <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12">
                <div className="md:col-span-5">
                  <div
                    role="img"
                    aria-label={copy.doctor.portraitAlt}
                    className="mx-auto max-w-xs md:max-w-none flex aspect-[3/4] flex-col items-center justify-center rounded-3xl border border-pink-border bg-gradient-to-b from-blush-pink via-soft-neutral to-light-lavender/75 p-6 text-center"
                  >
                    <div className="mb-4 flex size-24 items-center justify-center rounded-full border-4 border-white bg-soft-pink/80 shadow-xs">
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
                    <p className="mt-4 max-w-[14rem] rounded-full border border-lavender-border bg-white px-3.5 py-1.5 text-[11px] font-medium text-plum-muted">
                      {copy.doctor.portraitNote}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-7 space-y-5">
                  <p className="text-sm font-semibold text-primary-purple-deep">
                    {copy.doctor.kicker}
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-deep-plum leading-tight">
                    {copy.aboutPage.doctorHeading}
                  </h2>

                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-lavender-border bg-light-lavender/75 px-4 py-1.5 text-sm font-semibold text-deep-plum">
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
                    {copy.aboutPage.doctorBio}
                  </p>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* Core Values & Visit Hours */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <MotionReveal y={12} className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-deep-plum">
                {copy.aboutPage.pillarsHeading}
              </h2>
            </MotionReveal>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {copy.aboutPage.pillars.map((pillar, idx) => (
                <MotionReveal
                  key={pillar.id}
                  delay={Math.min(idx * 0.05, 0.2)}
                  y={12}
                >
                  <div className="h-full rounded-2xl border border-lavender-border bg-soft-neutral p-6">
                    <div
                      className={`inline-flex size-12 items-center justify-center rounded-full border bg-white ${
                        idx % 2 === 0
                          ? 'border-pink-border text-accent-pink-deep'
                          : 'border-lavender-border text-primary-purple-deep'
                      }`}
                    >
                      <ClinicIcon name={pillar.icon} className="size-5.5" />
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-semibold text-deep-plum">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm text-plum-muted leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </MotionReveal>
              ))}
            </div>
          </div>

          <MotionReveal y={14}>
            <div className="rounded-[2rem] border border-pink-border bg-gradient-to-br from-blush-pink via-white to-light-lavender/80 p-6 sm:p-10 shadow-clinic">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6 space-y-4">
                  <h2 className="font-display text-3xl font-semibold text-deep-plum">
                    {copy.aboutPage.visitHeading}
                  </h2>
                  <p className="inline-flex items-start gap-2 text-sm sm:text-base text-plum-muted">
                    <MapPin
                      className="size-4.5 text-accent-pink-deep mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{CLINIC_CONFIG.location.fullAddress}</span>
                  </p>
                  <p>
                    <a
                      href={getPhoneHref()}
                      className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-deep-plum hover:text-primary-purple-deep transition-colors"
                    >
                      <Phone
                        className="size-4 text-primary-purple-deep shrink-0"
                        aria-hidden="true"
                      />
                      <span>{CLINIC_CONFIG.contact.phoneDisplay}</span>
                    </a>
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={CLINIC_CONFIG.maps.googleMapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-lavender-border bg-white px-4 py-1.5 text-xs font-semibold text-deep-plum transition-colors hover:bg-light-lavender/70"
                    >
                      <span>{copy.footer.googleMaps}</span>
                      <ExternalLink className="size-3.5 text-primary-purple-deep" aria-hidden="true" />
                    </a>
                    <a
                      href={CLINIC_CONFIG.maps.appleMapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-lavender-border bg-white px-4 py-1.5 text-xs font-semibold text-deep-plum transition-colors hover:bg-light-lavender/70"
                    >
                      <span>{copy.footer.appleMaps}</span>
                      <ExternalLink className="size-3.5 text-primary-purple-deep" aria-hidden="true" />
                    </a>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigateHome(CLINIC_CONFIG.sectionIds.appointment)
                      }
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-primary-purple-deep px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-deep-plum cursor-pointer"
                    >
                      <CalendarCheck className="size-4.5" aria-hidden="true" />
                      <span>{copy.appointment.bookCta}</span>
                    </button>
                    <a
                      href={getWhatsAppHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-lavender-border bg-white px-6 py-3 text-sm font-semibold text-deep-plum transition-colors hover:bg-light-lavender/70"
                    >
                      <MessageCircle
                        className="size-4.5 text-primary-purple-deep"
                        aria-hidden="true"
                      />
                      <span>{copy.appointment.whatsappCta}</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-pink-border bg-white p-5">
                    <Sun
                      className="size-5 text-accent-pink-deep mb-2"
                      aria-hidden="true"
                    />
                    <p className="text-xs font-semibold text-plum-muted">
                      {copy.appointment.morningLabel}
                    </p>
                    <p className="mt-1 font-display text-xl font-semibold text-deep-plum whitespace-nowrap">
                      {copy.appointment.morningTime}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-lavender-border bg-white p-5">
                    <Moon
                      className="size-5 text-primary-purple-deep mb-2"
                      aria-hidden="true"
                    />
                    <p className="text-xs font-semibold text-plum-muted">
                      {copy.appointment.eveningLabel}
                    </p>
                    <p className="mt-1 font-display text-xl font-semibold text-deep-plum whitespace-nowrap">
                      {copy.appointment.eveningTime}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>
    </>
  )
}
