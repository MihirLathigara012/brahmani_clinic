import { useState } from 'react'
import {
  ArrowLeft,
  Calendar,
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
} from '../config/clinicConfig'
import { MotionReveal } from '../components/MotionSection'
import { normalizeMobileDigits } from '../utils/phoneUtils'

function getLocalTodayIso() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function formatReadableDate(isoDate, language) {
  if (!isoDate) return ''
  const [y, m, d] = isoDate.split('-').map(Number)
  if (!y || !m || !d) return isoDate
  const dateObj = new Date(y, m - 1, d)
  const locale = language === 'gu' ? 'gu-IN' : language === 'hi' ? 'hi-IN' : 'en-IN'
  try {
    return new Intl.DateTimeFormat(locale, {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(dateObj)
  } catch {
    return isoDate
  }
}

export function AppointmentPage({
  copy,
  language,
  initialServiceId = null,
  onNavigateHome,
}) {
  const todayIso = getLocalTodayIso()

  const [patientName, setPatientName] = useState('')
  const [mobileNumber, setMobileNumber] = useState('')
  const [selectedService, setSelectedService] = useState(initialServiceId || '')
  const [preferredDate, setPreferredDate] = useState('')
  const [preferredTime, setPreferredTime] = useState('')
  const [additionalMessage, setAdditionalMessage] = useState('')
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

  const getServiceDisplayTitle = (serviceValue) => {
    if (serviceValue === 'general-enquiry') {
      return copy.appointmentPage.fields.generalEnquiryOption
    }
    const found = copy.services.items.find((item) => item.id === serviceValue)
    return found ? found.title : serviceValue
  }

  const getTimeDisplayLabel = (timeValue) => {
    const found = copy.appointmentPage.timeOptions.find(
      (opt) => opt.value === timeValue
    )
    return found ? found.label : timeValue
  }

  const buildAppointmentMessage = (data) => {
    const tpl = copy.appointmentPage.whatsappTemplate
    const lines = [
      tpl.greeting,
      tpl.intro,
      '',
      `• ${tpl.name}: ${data.trimmedName}`,
      `• ${tpl.mobile}: +91 ${data.cleanDigits}`,
      `• ${tpl.service}: ${getServiceDisplayTitle(data.selectedService)}`,
      `• ${tpl.date}: ${formatReadableDate(data.preferredDate, language)}`,
      `• ${tpl.time}: ${getTimeDisplayLabel(data.preferredTime)}`,
    ]
    if (data.trimmedNotes) {
      lines.push(`• ${tpl.message}: ${data.trimmedNotes}`)
    }
    lines.push('', tpl.closing)
    return lines.join('\n')
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {}
    const trimmedName = patientName.trim()
    const cleanDigits = normalizeMobileDigits(mobileNumber)

    if (trimmedName.length < 2) {
      nextErrors.patientName = 'nameRequired'
    }

    if (cleanDigits.length !== 10) {
      nextErrors.mobileNumber = 'mobileRequired'
    }

    if (!selectedService) {
      nextErrors.selectedService = 'serviceRequired'
    }

    if (!preferredDate) {
      nextErrors.preferredDate = 'dateRequired'
    } else if (preferredDate < todayIso) {
      nextErrors.preferredDate = 'datePast'
    }

    if (!preferredTime) {
      nextErrors.preferredTime = 'timeRequired'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setSubmittedData(null)
      return
    }

    const payload = {
      trimmedName,
      cleanDigits,
      selectedService,
      preferredDate,
      preferredTime,
      trimmedNotes: additionalMessage.trim(),
    }

    setSubmittedData(payload)
    window.open(
      buildWhatsAppUrl(buildAppointmentMessage(payload)),
      '_blank',
      'noopener,noreferrer'
    )
  }

  const preparedEnquiry = submittedData
    ? (() => {
        const formattedMessage = buildAppointmentMessage(submittedData)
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
              <span>{copy.appointmentPage.backToHome}</span>
            </button>
          </MotionReveal>

          <MotionReveal immediate delay={0.05} y={12} className="mt-6 max-w-2xl">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-primary-purple-deep mb-2">
              <span className="h-px w-6 bg-accent-pink" aria-hidden="true" />
              <span>{copy.appointmentPage.kicker}</span>
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-deep-plum leading-[1.1]">
              {copy.appointmentPage.headline}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-plum-muted leading-relaxed">
              {copy.appointmentPage.subtitle}
            </p>
          </MotionReveal>
        </div>
      </section>

      {/* Main Enquiry Form & Clinic Sidebar */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
            {/* Form Card */}
            <MotionReveal y={14} className="lg:col-span-7">
              <div className="rounded-[2rem] border border-pink-border bg-gradient-to-br from-blush-pink/75 via-white to-light-lavender/65 p-6 sm:p-8 lg:p-10 shadow-clinic">
                <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between border-b border-lavender-border/80 pb-4">
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-deep-plum">
                    {copy.appointmentPage.formHeading}
                  </h2>
                  <p className="text-xs text-plum-muted">
                    {copy.appointmentPage.requiredNote}
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Patient Name */}
                    <div>
                      <label
                        htmlFor="patient-name"
                        className="block text-sm font-semibold text-deep-plum mb-1.5"
                      >
                        {copy.appointmentPage.fields.nameLabel}
                      </label>
                      <input
                        id="patient-name"
                        name="patientName"
                        type="text"
                        autoComplete="name"
                        value={patientName}
                        onChange={(e) => {
                          setPatientName(e.target.value)
                          clearFieldError('patientName')
                        }}
                        placeholder={copy.appointmentPage.fields.namePlaceholder}
                        aria-invalid={!!errors.patientName}
                        aria-describedby={
                          errors.patientName ? 'patient-name-error' : undefined
                        }
                        className={`w-full min-h-[46px] rounded-xl border bg-white px-4 py-2.5 text-sm sm:text-base text-deep-plum placeholder:text-plum-muted/60 transition-colors ${
                          errors.patientName
                            ? 'border-accent-pink-deep ring-1 ring-accent-pink-deep'
                            : 'border-lavender-border focus:border-primary-purple'
                        }`}
                      />
                      {errors.patientName && (
                        <p
                          id="patient-name-error"
                          role="alert"
                          className="mt-1.5 text-xs sm:text-sm font-medium text-accent-pink-deep"
                        >
                          {copy.appointmentPage.errors[errors.patientName]}
                        </p>
                      )}
                    </div>

                    {/* Mobile Number */}
                    <div>
                      <label
                        htmlFor="mobile-number"
                        className="block text-sm font-semibold text-deep-plum mb-1.5"
                      >
                        {copy.appointmentPage.fields.mobileLabel}
                      </label>
                      <input
                        id="mobile-number"
                        name="mobileNumber"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel"
                        value={mobileNumber}
                        onChange={(e) => {
                          setMobileNumber(e.target.value)
                          clearFieldError('mobileNumber')
                        }}
                        placeholder={copy.appointmentPage.fields.mobilePlaceholder}
                        aria-invalid={!!errors.mobileNumber}
                        aria-describedby={
                          errors.mobileNumber ? 'mobile-number-error' : undefined
                        }
                        className={`w-full min-h-[46px] rounded-xl border bg-white px-4 py-2.5 text-sm sm:text-base text-deep-plum placeholder:text-plum-muted/60 transition-colors ${
                          errors.mobileNumber
                            ? 'border-accent-pink-deep ring-1 ring-accent-pink-deep'
                            : 'border-lavender-border focus:border-primary-purple'
                        }`}
                      />
                      {errors.mobileNumber && (
                        <p
                          id="mobile-number-error"
                          role="alert"
                          className="mt-1.5 text-xs sm:text-sm font-medium text-accent-pink-deep"
                        >
                          {copy.appointmentPage.errors[errors.mobileNumber]}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Preferred Service */}
                  <div>
                    <label
                      htmlFor="preferred-service"
                      className="block text-sm font-semibold text-deep-plum mb-1.5"
                    >
                      {copy.appointmentPage.fields.serviceLabel}
                    </label>
                    <select
                      id="preferred-service"
                      name="preferredService"
                      value={selectedService}
                      onChange={(e) => {
                        setSelectedService(e.target.value)
                        clearFieldError('selectedService')
                      }}
                      aria-invalid={!!errors.selectedService}
                      aria-describedby={
                        errors.selectedService ? 'preferred-service-error' : undefined
                      }
                      className={`w-full min-h-[46px] rounded-xl border bg-white px-4 py-2.5 text-sm sm:text-base text-deep-plum transition-colors ${
                        errors.selectedService
                          ? 'border-accent-pink-deep ring-1 ring-accent-pink-deep'
                          : 'border-lavender-border focus:border-primary-purple'
                      }`}
                    >
                      <option value="">
                        {copy.appointmentPage.fields.servicePlaceholder}
                      </option>
                      {copy.services.items.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.title}
                        </option>
                      ))}
                      <option value="general-enquiry">
                        {copy.appointmentPage.fields.generalEnquiryOption}
                      </option>
                    </select>
                    {errors.selectedService && (
                      <p
                        id="preferred-service-error"
                        role="alert"
                        className="mt-1.5 text-xs sm:text-sm font-medium text-accent-pink-deep"
                      >
                        {copy.appointmentPage.errors[errors.selectedService]}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-12">
                    {/* Preferred Date */}
                    <div className="sm:col-span-5">
                      <label
                        htmlFor="preferred-date"
                        className="block text-sm font-semibold text-deep-plum mb-1.5"
                      >
                        {copy.appointmentPage.fields.dateLabel}
                      </label>
                      <div className="relative">
                        <input
                          id="preferred-date"
                          name="preferredDate"
                          type="date"
                          min={todayIso}
                          value={preferredDate}
                          onChange={(e) => {
                            setPreferredDate(e.target.value)
                            clearFieldError('preferredDate')
                          }}
                          aria-invalid={!!errors.preferredDate}
                          aria-describedby={
                            errors.preferredDate ? 'preferred-date-error' : undefined
                          }
                          className={`w-full min-h-[46px] rounded-xl border bg-white px-4 py-2.5 text-sm sm:text-base text-deep-plum transition-colors ${
                            errors.preferredDate
                              ? 'border-accent-pink-deep ring-1 ring-accent-pink-deep'
                              : 'border-lavender-border focus:border-primary-purple'
                          }`}
                        />
                      </div>
                      {errors.preferredDate && (
                        <p
                          id="preferred-date-error"
                          role="alert"
                          className="mt-1.5 text-xs sm:text-sm font-medium text-accent-pink-deep"
                        >
                          {copy.appointmentPage.errors[errors.preferredDate]}
                        </p>
                      )}
                    </div>

                    {/* Preferred Time */}
                    <div className="sm:col-span-7">
                      <label
                        htmlFor="preferred-time"
                        className="block text-sm font-semibold text-deep-plum mb-1.5"
                      >
                        {copy.appointmentPage.fields.timeLabel}
                      </label>
                      <select
                        id="preferred-time"
                        name="preferredTime"
                        value={preferredTime}
                        onChange={(e) => {
                          setPreferredTime(e.target.value)
                          clearFieldError('preferredTime')
                        }}
                        aria-invalid={!!errors.preferredTime}
                        aria-describedby={
                          errors.preferredTime ? 'preferred-time-error' : undefined
                        }
                        className={`w-full min-h-[46px] rounded-xl border bg-white px-4 py-2.5 text-sm sm:text-base text-deep-plum transition-colors ${
                          errors.preferredTime
                            ? 'border-accent-pink-deep ring-1 ring-accent-pink-deep'
                            : 'border-lavender-border focus:border-primary-purple'
                        }`}
                      >
                        <option value="">
                          {copy.appointmentPage.fields.timePlaceholder}
                        </option>
                        {copy.appointmentPage.timeOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                      {errors.preferredTime && (
                        <p
                          id="preferred-time-error"
                          role="alert"
                          className="mt-1.5 text-xs sm:text-sm font-medium text-accent-pink-deep"
                        >
                          {copy.appointmentPage.errors[errors.preferredTime]}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Additional Message (Optional) */}
                  <div>
                    <label
                      htmlFor="additional-message"
                      className="block text-sm font-semibold text-deep-plum mb-1.5"
                    >
                      {copy.appointmentPage.fields.messageLabel}
                    </label>
                    <textarea
                      id="additional-message"
                      name="additionalMessage"
                      rows={3}
                      value={additionalMessage}
                      onChange={(e) => setAdditionalMessage(e.target.value)}
                      placeholder={copy.appointmentPage.fields.messagePlaceholder}
                      className="w-full rounded-xl border border-lavender-border bg-white px-4 py-3 text-sm sm:text-base text-deep-plum placeholder:text-plum-muted/60 transition-colors focus:border-primary-purple"
                    />
                  </div>

                  <div className="pt-2 space-y-3">
                    <button
                      type="submit"
                      className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-primary-purple-deep px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm transition-colors hover:bg-deep-plum cursor-pointer"
                    >
                      <Send className="size-4.5 shrink-0" aria-hidden="true" />
                      <span>{copy.appointmentPage.submitCta}</span>
                    </button>

                    <p className="text-center text-xs text-plum-muted flex items-center justify-center gap-1.5">
                      <MessageCircle
                        className="size-3.5 text-primary-purple-deep shrink-0"
                        aria-hidden="true"
                      />
                      <span>{copy.appointmentPage.whatsappHelper}</span>
                    </p>
                  </div>
                </form>

                {/* Honest WhatsApp Review & Direct Fallback Card */}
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
                          {copy.appointmentPage.reviewBox.title}
                        </h3>
                        <p className="text-sm text-plum-muted leading-relaxed">
                          {copy.appointmentPage.reviewBox.description}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl border border-lavender-border bg-soft-neutral p-4">
                      <p className="text-xs font-semibold text-plum-muted mb-2">
                        {copy.appointmentPage.reviewBox.messagePreviewLabel}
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
                      <span>{copy.appointmentPage.reviewBox.openWhatsappCta}</span>
                      <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </MotionReveal>

            {/* Helpful Clinic Timings, Location & Steps Sidebar */}
            <MotionReveal delay={0.08} y={14} className="lg:col-span-5 space-y-6">
              {/* Clinic Hours */}
              <div className="rounded-3xl border border-lavender-border bg-light-lavender/45 p-6 sm:p-7 space-y-4">
                <div className="flex items-center gap-2.5">
                  <Clock
                    className="size-5 text-primary-purple-deep shrink-0"
                    aria-hidden="true"
                  />
                  <h2 className="font-display text-2xl font-semibold text-deep-plum">
                    {copy.appointmentPage.sidebar.hoursHeading}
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

              {/* Location & Direct Phone */}
              <div className="rounded-3xl border border-pink-border bg-blush-pink/60 p-6 sm:p-7 space-y-4">
                <h2 className="font-display text-2xl font-semibold text-deep-plum">
                  {copy.appointmentPage.sidebar.locationHeading}
                </h2>

                <div className="space-y-3 text-sm text-plum-muted">
                  <a
                    href={getPhoneHref()}
                    className="inline-flex items-center gap-2 font-semibold text-deep-plum hover:text-primary-purple-deep transition-colors"
                  >
                    <Phone
                      className="size-4 text-primary-purple-deep shrink-0"
                      aria-hidden="true"
                    />
                    <span>{CLINIC_CONFIG.contact.phoneDisplay}</span>
                  </a>

                  <div className="flex items-start gap-2">
                    <MapPin
                      className="size-4 text-accent-pink-deep mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">
                      {CLINIC_CONFIG.location.fullAddress}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <a
                    href={CLINIC_CONFIG.maps.googleMapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-lavender-border bg-white px-4 py-1.5 text-xs font-semibold text-deep-plum transition-colors hover:bg-light-lavender/70"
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
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-lavender-border bg-white px-4 py-1.5 text-xs font-semibold text-deep-plum transition-colors hover:bg-light-lavender/70"
                  >
                    <span>{copy.footer.appleMaps}</span>
                    <ExternalLink
                      className="size-3.5 text-primary-purple-deep"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>

              {/* 3-Step Guide */}
              <div className="rounded-3xl border border-lavender-border bg-soft-neutral p-6 sm:p-7 space-y-4">
                <div className="flex items-center gap-2.5">
                  <Calendar
                    className="size-5 text-primary-purple-deep shrink-0"
                    aria-hidden="true"
                  />
                  <h2 className="font-display text-2xl font-semibold text-deep-plum">
                    {copy.appointmentPage.sidebar.howItWorksHeading}
                  </h2>
                </div>

                <ol className="space-y-3">
                  {copy.appointmentPage.sidebar.steps.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-sm text-plum-muted leading-relaxed"
                    >
                      <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-light-lavender border border-lavender-border text-xs font-semibold text-deep-plum mt-0.5">
                        {index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>
    </>
  )
}
