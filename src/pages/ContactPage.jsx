import { useState } from 'react'
import {
  ArrowLeft,
  CalendarCheck,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Moon,
  Phone,
  Send,
  Sun,
} from 'lucide-react'
import {
  buildWhatsAppUrl,
  CLINIC_CONFIG,
  getPhoneHref,
  getWhatsAppHref,
} from '../config/clinicConfig'
import { MotionReveal } from '../components/MotionSection'
import { normalizeMobileDigits } from '../utils/phoneUtils'

export function ContactPage({ copy, onNavigateHome, onNavigateAppointment }) {
  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState({})
  const [submittedData, setSubmittedData] = useState(null)

  const clearFieldError = (field) => {
    setErrors((prev) => {
      if (!prev[field]) return prev
      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  const buildContactMessage = (data) => {
    const tpl = copy.contactPage.whatsappTemplate
    return [
      tpl.greeting,
      tpl.intro,
      '',
      `• ${tpl.name}: ${data.trimmedName}`,
      `• ${tpl.mobile}: +91 ${data.cleanDigits}`,
      `• ${tpl.message}: ${data.trimmedMessage}`,
    ].join('\n')
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {}
    const trimmedName = name.trim()
    const cleanDigits = normalizeMobileDigits(mobile)
    const trimmedMessage = message.trim()

    if (trimmedName.length < 2) {
      nextErrors.name = 'nameRequired'
    }

    if (cleanDigits.length !== 10) {
      nextErrors.mobile = 'mobileRequired'
    }

    if (trimmedMessage.length < 3) {
      nextErrors.message = 'messageRequired'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setSubmittedData(null)
      return
    }

    const payload = {
      trimmedName,
      cleanDigits,
      trimmedMessage,
    }

    setSubmittedData(payload)
    window.open(
      buildWhatsAppUrl(buildContactMessage(payload)),
      '_blank',
      'noopener,noreferrer'
    )
  }

  const preparedEnquiry = submittedData
    ? (() => {
        const formattedMessage = buildContactMessage(submittedData)
        return {
          formattedMessage,
          whatsappUrl: buildWhatsAppUrl(formattedMessage),
        }
      })()
    : null

  return (
    <>
      {/* Top Banner */}
      <section className="relative overflow-hidden bg-blush-pink/80 pt-10 pb-12 sm:pt-14 sm:pb-16 border-b border-lavender-border/80">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-20 size-80 rounded-full bg-light-lavender/85"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-20 size-64 rounded-full bg-soft-pink/75"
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
              <span>{copy.contactPage.backToHome}</span>
            </button>
          </MotionReveal>

          <MotionReveal immediate delay={0.05} y={12} className="mt-6 max-w-2xl">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-primary-purple-deep mb-2">
              <span className="h-px w-6 bg-accent-pink" aria-hidden="true" />
              <span>{copy.contactPage.kicker}</span>
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-deep-plum leading-[1.1]">
              {copy.contactPage.headline}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-plum-muted leading-relaxed">
              {copy.contactPage.subtitle}
            </p>
          </MotionReveal>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
            {/* Left Info Cards */}
            <MotionReveal y={14} className="lg:col-span-5 space-y-6">
              {/* Direct Phone & WhatsApp */}
              <div className="rounded-3xl border border-pink-border bg-blush-pink/65 p-6 sm:p-7 space-y-4">
                <h2 className="font-display text-2xl font-semibold text-deep-plum">
                  {copy.contactPage.directHeading}
                </h2>

                <div className="flex flex-col gap-3">
                  <a
                    href={getPhoneHref()}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-primary-purple-deep px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-deep-plum"
                  >
                    <Phone className="size-4 shrink-0" aria-hidden="true" />
                    <span>{copy.contactPage.callAction}</span>
                  </a>

                  <a
                    href={getWhatsAppHref(copy)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-lavender-border bg-white px-6 py-3 text-sm font-semibold text-deep-plum transition-colors hover:bg-light-lavender/70"
                  >
                    <MessageCircle
                      className="size-4 text-primary-purple-deep shrink-0"
                      aria-hidden="true"
                    />
                    <span>{copy.contactPage.whatsappAction}</span>
                  </a>
                </div>
              </div>

              {/* Address & Maps */}
              <div className="rounded-3xl border border-lavender-border bg-soft-neutral p-6 sm:p-7 space-y-4">
                <h2 className="font-display text-2xl font-semibold text-deep-plum">
                  {copy.contactPage.addressHeading}
                </h2>

                <div className="flex items-start gap-2.5 text-sm sm:text-base text-deep-plum leading-relaxed">
                  <MapPin
                    className="size-4.5 text-accent-pink-deep mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium">{CLINIC_CONFIG.location.fullAddress}</p>
                    <p className="mt-1 text-xs text-plum-muted">
                      {copy.contactPage.coordinatesLabel}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <a
                    href={CLINIC_CONFIG.maps.googleMapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-lavender-border bg-white px-4 py-1.5 text-xs sm:text-sm font-semibold text-deep-plum transition-colors hover:bg-light-lavender/70"
                  >
                    <span>{copy.footer.googleMaps}</span>
                    <ExternalLink
                      className="size-3.5 text-primary-purple-deep"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={CLINIC_CONFIG.maps.appleMapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-lavender-border bg-white px-4 py-1.5 text-xs sm:text-sm font-semibold text-deep-plum transition-colors hover:bg-light-lavender/70"
                  >
                    <span>{copy.footer.appleMaps}</span>
                    <ExternalLink
                      className="size-3.5 text-primary-purple-deep"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>

              {/* Clinic Hours */}
              <div className="rounded-3xl border border-lavender-border bg-light-lavender/45 p-6 sm:p-7 space-y-4">
                <div className="flex items-center gap-2.5">
                  <Clock
                    className="size-5 text-primary-purple-deep shrink-0"
                    aria-hidden="true"
                  />
                  <h2 className="font-display text-2xl font-semibold text-deep-plum">
                    {copy.contactPage.hoursHeading}
                  </h2>
                </div>

                <div className="space-y-3">
                  <div className="rounded-2xl border border-pink-border bg-white p-4 flex items-center gap-3.5">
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

                  <div className="rounded-2xl border border-lavender-border bg-white p-4 flex items-center gap-3.5">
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
                </div>
              </div>
            </MotionReveal>

            {/* Right General Enquiry Form + Appointment Shortcut */}
            <MotionReveal delay={0.08} y={14} className="lg:col-span-7 space-y-6">
              <div className="rounded-[2rem] border border-pink-border bg-gradient-to-br from-blush-pink/75 via-white to-light-lavender/65 p-6 sm:p-8 lg:p-10 shadow-clinic">
                <div className="mb-6 border-b border-lavender-border/80 pb-4">
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-deep-plum">
                    {copy.contactPage.formHeading}
                  </h2>
                  <p className="mt-1.5 text-sm text-plum-muted leading-relaxed">
                    {copy.contactPage.formSubtext}
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-deep-plum mb-1.5"
                      >
                        {copy.contactPage.fields.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value)
                          clearFieldError('name')
                        }}
                        placeholder={copy.contactPage.fields.namePlaceholder}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={`w-full min-h-[46px] rounded-xl border bg-white px-4 py-2.5 text-sm sm:text-base text-deep-plum placeholder:text-plum-muted/60 transition-colors ${
                          errors.name
                            ? 'border-accent-pink-deep ring-1 ring-accent-pink-deep'
                            : 'border-lavender-border focus:border-primary-purple'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 text-xs sm:text-sm font-medium text-accent-pink-deep"
                        >
                          {copy.contactPage.errors[errors.name]}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-mobile"
                        className="block text-sm font-semibold text-deep-plum mb-1.5"
                      >
                        {copy.contactPage.fields.mobileLabel}
                      </label>
                      <input
                        id="contact-mobile"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel"
                        value={mobile}
                        onChange={(e) => {
                          setMobile(e.target.value)
                          clearFieldError('mobile')
                        }}
                        placeholder={copy.contactPage.fields.mobilePlaceholder}
                        aria-invalid={!!errors.mobile}
                        aria-describedby={
                          errors.mobile ? 'contact-mobile-error' : undefined
                        }
                        className={`w-full min-h-[46px] rounded-xl border bg-white px-4 py-2.5 text-sm sm:text-base text-deep-plum placeholder:text-plum-muted/60 transition-colors ${
                          errors.mobile
                            ? 'border-accent-pink-deep ring-1 ring-accent-pink-deep'
                            : 'border-lavender-border focus:border-primary-purple'
                        }`}
                      />
                      {errors.mobile && (
                        <p
                          id="contact-mobile-error"
                          role="alert"
                          className="mt-1.5 text-xs sm:text-sm font-medium text-accent-pink-deep"
                        >
                          {copy.contactPage.errors[errors.mobile]}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-deep-plum mb-1.5"
                    >
                      {copy.contactPage.fields.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value)
                        clearFieldError('message')
                      }}
                      placeholder={copy.contactPage.fields.messagePlaceholder}
                      aria-invalid={!!errors.message}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                      className={`w-full rounded-xl border bg-white px-4 py-3 text-sm sm:text-base text-deep-plum placeholder:text-plum-muted/60 transition-colors ${
                        errors.message
                          ? 'border-accent-pink-deep ring-1 ring-accent-pink-deep'
                          : 'border-lavender-border focus:border-primary-purple'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 text-xs sm:text-sm font-medium text-accent-pink-deep"
                      >
                        {copy.contactPage.errors[errors.message]}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-primary-purple-deep px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm transition-colors hover:bg-deep-plum cursor-pointer"
                  >
                    <Send className="size-4.5 shrink-0" aria-hidden="true" />
                    <span>{copy.contactPage.submitCta}</span>
                  </button>
                </form>

                {preparedEnquiry && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-6 rounded-2xl border border-primary-purple/35 bg-white p-5 sm:p-6 space-y-4 shadow-2xs"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="size-5 text-primary-purple-deep mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <h3 className="font-display text-xl font-semibold text-deep-plum">
                          {copy.contactPage.reviewBox.title}
                        </h3>
                        <p className="text-sm text-plum-muted leading-relaxed">
                          {copy.contactPage.reviewBox.description}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl border border-lavender-border bg-soft-neutral p-4">
                      <p className="text-xs font-semibold text-plum-muted mb-2">
                        {copy.contactPage.reviewBox.messagePreviewLabel}
                      </p>
                      <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-deep-plum leading-relaxed">
                        {preparedEnquiry.formattedMessage}
                      </pre>
                    </div>

                    <a
                      href={preparedEnquiry.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-primary-purple-deep px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-deep-plum"
                    >
                      <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
                      <span>{copy.contactPage.reviewBox.openWhatsappCta}</span>
                      <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>

              {/* Dedicated Appointment Page Callout */}
              <div className="rounded-3xl border border-lavender-border bg-soft-neutral p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="font-display text-xl sm:text-2xl font-semibold text-deep-plum">
                  {copy.contactPage.readyToBookHeading}
                </p>
                <button
                  type="button"
                  onClick={onNavigateAppointment}
                  className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full border border-lavender-border bg-white px-6 py-2.5 text-sm font-semibold text-deep-plum transition-colors hover:bg-light-lavender/70 cursor-pointer"
                >
                  <CalendarCheck
                    className="size-4 text-primary-purple-deep shrink-0"
                    aria-hidden="true"
                  />
                  <span>{copy.contactPage.readyToBookCta}</span>
                </button>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>
    </>
  )
}
