import {
  CalendarCheck,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react'
import {
  CLINIC_CONFIG,
  getPhoneHref,
  getWhatsAppHref,
} from '../config/clinicConfig'
import { MotionReveal } from './MotionSection'

export function AppointmentBannerSection({
  copy,
  selectedServiceId,
  onClearService,
}) {
  const selectedService = copy.services.items.find(
    (item) => item.id === selectedServiceId
  )

  return (
    <section
      id={CLINIC_CONFIG.sectionIds.appointment}
      className="bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <MotionReveal y={14}>
          <div className="rounded-[2rem] border border-pink-border bg-gradient-to-br from-blush-pink via-soft-pink/55 to-light-lavender/85 px-6 py-12 sm:px-12 sm:py-16 text-center shadow-clinic">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-deep-plum leading-tight max-w-2xl mx-auto">
              {copy.appointment.bannerHeading}
            </h2>

            <p className="mt-4 inline-flex items-center justify-center gap-2 text-sm text-plum-muted">
              <Clock className="size-4 text-primary-purple shrink-0" aria-hidden="true" />
              <span>{copy.appointment.timingsLine}</span>
            </p>

            {selectedService && (
              <div className="mt-5 flex justify-center">
                <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-primary-purple/30 bg-white px-4 py-1.5 text-sm text-deep-plum shadow-2xs">
                  <span className="text-plum-muted">
                    {copy.appointment.selectedServicePrefix}
                  </span>
                  <span className="font-semibold text-primary-purple-deep">
                    {selectedService.title}
                  </span>
                  <button
                    type="button"
                    onClick={onClearService}
                    aria-label={copy.appointment.clearService}
                    className="inline-flex items-center gap-1 rounded-full bg-blush-pink px-2.5 py-0.5 text-xs font-medium text-deep-plum transition-colors hover:bg-soft-pink cursor-pointer"
                  >
                    <span>{copy.appointment.clearService}</span>
                    <X className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
              <a
                href={getPhoneHref()}
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-primary-purple-deep px-8 py-3 text-sm sm:text-base font-semibold text-white shadow-sm transition-colors hover:bg-deep-plum"
              >
                <CalendarCheck className="size-4.5 shrink-0" aria-hidden="true" />
                <span>{copy.appointment.bookCta}</span>
              </a>

              <a
                href={getWhatsAppHref(selectedService?.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full border border-lavender-border bg-white px-8 py-3 text-sm sm:text-base font-semibold text-deep-plum shadow-2xs transition-colors hover:bg-light-lavender/70 hover:border-primary-purple/45"
              >
                <MessageCircle
                  className="size-4.5 text-primary-purple-deep shrink-0"
                  aria-hidden="true"
                />
                <span>{copy.appointment.whatsappCta}</span>
              </a>
            </div>

            {/* Verified Contact & Map Directions */}
            <div className="mt-8 pt-6 border-t border-pink-border/75 flex flex-col items-center gap-3 text-xs sm:text-sm text-plum-muted">
              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
                <a
                  href={getPhoneHref()}
                  className="inline-flex items-center gap-1.5 font-medium text-deep-plum hover:text-primary-purple-deep transition-colors"
                >
                  <Phone className="size-3.5 text-primary-purple-deep" aria-hidden="true" />
                  <span>{CLINIC_CONFIG.contact.phoneDisplay}</span>
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-accent-pink-deep shrink-0" aria-hidden="true" />
                  <span>{CLINIC_CONFIG.location.fullAddress}</span>
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <a
                  href={CLINIC_CONFIG.maps.googleMapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-lavender-border bg-white px-3.5 py-1 text-xs font-semibold text-deep-plum transition-colors hover:bg-light-lavender/65"
                >
                  <span>{copy.appointment.googleMaps}</span>
                  <ExternalLink className="size-3 text-primary-purple-deep" aria-hidden="true" />
                </a>
                <a
                  href={CLINIC_CONFIG.maps.appleMapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-lavender-border bg-white px-3.5 py-1 text-xs font-semibold text-deep-plum transition-colors hover:bg-light-lavender/65"
                >
                  <span>{copy.appointment.appleMaps}</span>
                  <ExternalLink className="size-3 text-primary-purple-deep" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  )
}
