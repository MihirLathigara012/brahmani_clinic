import {
  ArrowLeft,
  CalendarCheck,
  CheckCircle2,
  Clock,
  MessageCircle,
  Moon,
  Sun,
} from 'lucide-react'
import { getWhatsAppHref } from '../config/clinicConfig'
import { SERVICE_MEDIA } from '../data/serviceMedia'
import { ClinicIcon } from '../components/ClinicIcon'
import { MotionReveal } from '../components/MotionSection'

export function ServicesPage({
  copy,
  language,
  englishClinicName,
  onNavigateHome,
  onBookService,
}) {
  const scrollToServiceBlock = (serviceId) => {
    const el = document.getElementById(`service-${serviceId}`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      {/* Services Hero / Overview Banner */}
      <section className="relative overflow-hidden bg-blush-pink pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20 border-b border-lavender-border/80">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-20 size-80 sm:size-96 rounded-full bg-light-lavender/85"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-20 size-72 rounded-full bg-soft-pink/75"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal immediate y={10}>
            <button
              type="button"
              onClick={() => onNavigateHome('home')}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-lavender-border bg-white/95 px-4 py-1.5 text-xs sm:text-sm font-semibold text-deep-plum shadow-2xs transition-colors hover:bg-light-lavender/65 cursor-pointer"
            >
              <ArrowLeft
                className="size-4 text-primary-purple-deep shrink-0"
                aria-hidden="true"
              />
              <span>{copy.servicesPage.backToHome}</span>
            </button>
          </MotionReveal>

          <MotionReveal immediate delay={0.05} y={12} className="mt-6 max-w-3xl">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-primary-purple-deep mb-2">
              <span className="h-px w-6 bg-accent-pink" aria-hidden="true" />
              <span>{copy.servicesPage.kicker}</span>
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-deep-plum leading-[1.12]">
              {copy.servicesPage.headline}
            </h1>
            {language !== 'en' && (
              <p className="mt-2 text-sm sm:text-base font-semibold text-primary-purple-deep">
                {englishClinicName}
              </p>
            )}
            <p className="mt-4 text-base sm:text-lg text-plum-muted leading-relaxed max-w-2xl">
              {copy.servicesPage.subtitle}
            </p>
          </MotionReveal>

          {/* Service Anchor Jump Navigation */}
          <MotionReveal immediate delay={0.1} y={10} className="mt-8">
            <p className="text-xs font-semibold text-plum-muted mb-3">
              {copy.servicesPage.jumpLabel}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {copy.services.items.map((service, idx) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => scrollToServiceBlock(service.id)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-lavender-border bg-white px-4 py-2 text-xs sm:text-sm font-medium text-deep-plum shadow-2xs transition-colors hover:border-primary-purple/50 hover:bg-light-lavender/60 cursor-pointer"
                >
                  <ClinicIcon
                    name={service.icon}
                    className={`size-4 shrink-0 ${
                      idx % 2 === 0
                        ? 'text-accent-pink-deep'
                        : 'text-primary-purple-deep'
                    }`}
                  />
                  <span>{service.title}</span>
                </button>
              ))}
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* Detailed 5-Service Alternating Showcase */}
      <div>
        {copy.services.items.map((service, index) => {
          const isEven = index % 2 === 0
          const isImageRight = index % 2 === 1
          const imageSrc = SERVICE_MEDIA[service.id]

          return (
            <section
              key={service.id}
              id={`service-${service.id}`}
              className={`scroll-mt-24 py-14 sm:py-18 lg:py-20 border-b border-lavender-border/70 ${
                isEven ? 'bg-white' : 'bg-soft-neutral'
              }`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
                  {/* Bespoke Generated Visual Frame */}
                  <MotionReveal
                    y={14}
                    className={`lg:col-span-5 ${
                      isImageRight ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="relative mx-auto max-w-lg lg:max-w-none">
                      <div
                        aria-hidden="true"
                        className={`absolute -inset-2 translate-y-2 rounded-[1.75rem] border ${
                          isEven
                            ? 'translate-x-2 bg-soft-pink/75 border-pink-border'
                            : '-translate-x-2 bg-light-lavender/85 border-lavender-border'
                        }`}
                      />
                      <div className="relative overflow-hidden rounded-[1.75rem] border border-white bg-white p-2.5 shadow-clinic">
                        <div className="overflow-hidden rounded-[1.25rem] bg-blush-pink/40">
                          <img
                            src={imageSrc}
                            alt={service.imageAlt}
                            width={1152}
                            height={864}
                            loading={index < 2 ? 'eager' : 'lazy'}
                            className="aspect-[4/3] w-full object-cover object-center"
                          />
                        </div>
                      </div>
                    </div>
                  </MotionReveal>

                  {/* Detailed Clinical Overview */}
                  <MotionReveal
                    delay={0.05}
                    y={12}
                    className={`lg:col-span-7 space-y-5 ${
                      isImageRight ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <div
                        className={`inline-flex size-11 items-center justify-center rounded-2xl border ${
                          isEven
                            ? 'bg-blush-pink border-pink-border text-accent-pink-deep'
                            : 'bg-light-lavender border-lavender-border text-primary-purple-deep'
                        }`}
                      >
                        <ClinicIcon name={service.icon} className="size-5" />
                      </div>
                      <span className="inline-flex items-center rounded-full border border-lavender-border bg-white px-3.5 py-1 text-xs font-semibold text-primary-purple-deep">
                        {service.categoryTag}
                      </span>
                    </div>

                    <div>
                      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-deep-plum leading-tight">
                        {service.title}
                      </h2>
                      <p className="mt-2.5 text-base sm:text-[1.0625rem] font-medium text-deep-plum/90 leading-relaxed">
                        {service.description}
                      </p>
                      <p className="mt-3 text-sm sm:text-base text-plum-muted leading-relaxed">
                        {service.overview}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-lavender-border/80 bg-white/90 p-5 space-y-3">
                      <p className="text-xs sm:text-sm font-semibold text-deep-plum">
                        {copy.servicesPage.consultationHeading}
                      </p>
                      <ul className="space-y-2.5">
                        {service.highlights.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm text-plum-muted leading-relaxed"
                          >
                            <CheckCircle2
                              className={`size-4 mt-0.5 shrink-0 ${
                                isEven
                                  ? 'text-accent-pink-deep'
                                  : 'text-primary-purple-deep'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => onBookService(service.id)}
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-primary-purple-deep px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-deep-plum cursor-pointer"
                      >
                        <CalendarCheck className="size-4 shrink-0" aria-hidden="true" />
                        <span>{copy.servicesPage.bookServiceCta}</span>
                      </button>

                      <a
                        href={getWhatsAppHref(copy, service.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-lavender-border bg-white px-6 py-2.5 text-sm font-semibold text-deep-plum transition-colors hover:bg-light-lavender/65 hover:border-primary-purple/45"
                      >
                        <MessageCircle
                          className="size-4 text-primary-purple-deep shrink-0"
                          aria-hidden="true"
                        />
                        <span>{copy.servicesPage.enquireWhatsappCta}</span>
                      </a>
                    </div>
                  </MotionReveal>
                </div>
              </div>
            </section>
          )
        })}
      </div>

      {/* Bottom Guidance & Consultation Hours CTA */}
      <section className="bg-light-lavender/60 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal y={14}>
            <div className="rounded-[2rem] border border-pink-border bg-gradient-to-br from-blush-pink via-white to-light-lavender/80 p-6 sm:p-10 lg:p-12 shadow-clinic">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7 space-y-4">
                  <p className="inline-flex items-center gap-2 text-sm font-semibold text-primary-purple-deep">
                    <span className="h-px w-6 bg-accent-pink" aria-hidden="true" />
                    <span>{copy.servicesPage.guidanceBanner.kicker}</span>
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-deep-plum leading-tight">
                    {copy.servicesPage.guidanceBanner.heading}
                  </h2>
                  <p className="text-base text-plum-muted leading-relaxed max-w-2xl">
                    {copy.servicesPage.guidanceBanner.body}
                  </p>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => onBookService()}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-primary-purple-deep px-7 py-3 text-sm sm:text-base font-semibold text-white shadow-sm transition-colors hover:bg-deep-plum cursor-pointer"
                    >
                      <CalendarCheck className="size-4.5 shrink-0" aria-hidden="true" />
                      <span>{copy.servicesPage.guidanceBanner.cta}</span>
                    </button>

                    <a
                      href={getWhatsAppHref(copy)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-lavender-border bg-white px-7 py-3 text-sm sm:text-base font-semibold text-deep-plum transition-colors hover:bg-light-lavender/70"
                    >
                      <MessageCircle
                        className="size-4.5 text-primary-purple-deep shrink-0"
                        aria-hidden="true"
                      />
                      <span>{copy.appointment.whatsappCta}</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
                  <div className="rounded-2xl border border-pink-border bg-white p-4.5 flex items-center gap-3.5">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-soft-pink/80 border border-pink-border text-accent-pink-deep">
                      <Sun className="size-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-plum-muted">
                        {copy.appointment.morningLabel}
                      </p>
                      <p className="font-display text-lg font-semibold text-deep-plum whitespace-nowrap">
                        {copy.appointment.morningTime}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-lavender-border bg-white p-4.5 flex items-center gap-3.5">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-light-lavender border border-lavender-border text-primary-purple-deep">
                      <Moon className="size-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-plum-muted">
                        {copy.appointment.eveningLabel}
                      </p>
                      <p className="font-display text-lg font-semibold text-deep-plum whitespace-nowrap">
                        {copy.appointment.eveningTime}
                      </p>
                    </div>
                  </div>

                  <div className="sm:col-span-2 lg:col-span-1 flex items-center gap-2 px-1 text-xs text-plum-muted">
                    <Clock className="size-4 text-primary-purple shrink-0" aria-hidden="true" />
                    <span>
                      {copy.clinicName} · {copy.locationTag}
                    </span>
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
