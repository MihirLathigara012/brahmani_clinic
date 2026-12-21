import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle2, Clock, MessageCircle, Phone } from 'lucide-react'
import { Layout } from '../components/Layout'
import { CLINIC_INFO } from '../data/clinicInfo'
import { useLanguage } from '../context/LanguageContext'

export function AppointmentPage() {
  const { copy } = useLanguage()
  const [searchParams] = useSearchParams()
  const initialServiceId = searchParams.get('service')
  const validInitialService = copy.services.items.some(
    (item) => item.id === initialServiceId,
  )
    ? initialServiceId
    : copy.services.items[0].id

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [serviceId, setServiceId] = useState(validInitialService)
  const [slot, setSlot] = useState('morning')
  const [notes, setNotes] = useState('')
  const [error, setError] = useState('')
  const [readyUrl, setReadyUrl] = useState('')

  const selectedService =
    copy.services.items.find((item) => item.id === serviceId)?.title ||
    copy.services.items[0].title

  const slotLabel =
    slot === 'morning'
      ? copy.appointmentPage.morningOption
      : copy.appointmentPage.eveningOption

  function handleSubmit(event) {
    event.preventDefault()
    const cleanName = name.trim()
    const cleanPhone = phone.replace(/\D/g, '')

    if (!cleanName || cleanPhone.length < 10) {
      setError(copy.appointmentPage.validationError)
      return
    }

    setError('')
    const lines = [
      `Hello Brahmani Clinic & Skin Care,`,
      `I would like to enquire about an appointment.`,
      `Name: ${cleanName}`,
      `Phone: ${phone.trim()}`,
      `Service: ${selectedService}`,
      `Preferred Slot: ${slotLabel}`,
    ]
    if (notes.trim()) {
      lines.push(`Notes: ${notes.trim()}`)
    }

    const url = `${CLINIC_INFO.whatsappBase}?text=${encodeURIComponent(
      lines.join('\n'),
    )}`
    setReadyUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <Layout>
      <section className="hero-atmosphere border-b border-purple-200 mb-10">
        <div className="mx-auto max-w-6xl px-5 pt-12 pb-10 sm:px-8 sm:pt-16">
          <h1 className="m-0 max-w-2xl text-[2rem] leading-[1.15] font-semibold text-plum sm:text-[2.65rem]">
            {copy.appointmentPage.title}
          </h1>
          <p className="mt-4 max-w-[58ch] text-[17px] leading-[1.65] text-mauve">
            {copy.appointmentPage.subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 rounded-3xl border border-purple-200 bg-white/90 p-6 shadow-[0_20px_48px_-26px_rgba(110,75,163,0.22)] sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="patient-name"
                    className="block text-[14.5px] font-medium text-plum"
                  >
                    {copy.appointmentPage.nameLabel}
                  </label>
                  <input
                    id="patient-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={copy.appointmentPage.namePlaceholder}
                    className="mt-1.5 w-full rounded-lg border border-hairline bg-canvas px-3.5 py-2.5 text-[15.5px] text-plum placeholder:text-mauve/70"
                  />
                </div>

                <div>
                  <label
                    htmlFor="patient-phone"
                    className="block text-[14.5px] font-medium text-plum"
                  >
                    {copy.appointmentPage.phoneLabel}
                  </label>
                  <input
                    id="patient-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={copy.appointmentPage.phonePlaceholder}
                    className="mt-1.5 w-full rounded-lg border border-hairline bg-canvas px-3.5 py-2.5 text-[15.5px] text-plum placeholder:text-mauve/70"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="patient-service"
                    className="block text-[14.5px] font-medium text-plum"
                  >
                    {copy.appointmentPage.serviceLabel}
                  </label>
                  <select
                    id="patient-service"
                    value={serviceId}
                    onChange={(e) => setServiceId(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-hairline bg-canvas px-3.5 py-2.5 text-[15.5px] text-plum"
                  >
                    {copy.services.items.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="patient-slot"
                    className="block text-[14.5px] font-medium text-plum"
                  >
                    {copy.appointmentPage.slotLabel}
                  </label>
                  <select
                    id="patient-slot"
                    value={slot}
                    onChange={(e) => setSlot(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-hairline bg-canvas px-3.5 py-2.5 text-[15.5px] text-plum"
                  >
                    <option value="morning">
                      {copy.appointmentPage.morningOption}
                    </option>
                    <option value="evening">
                      {copy.appointmentPage.eveningOption}
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="patient-notes"
                  className="block text-[14.5px] font-medium text-plum"
                >
                  {copy.appointmentPage.notesLabel}
                </label>
                <textarea
                  id="patient-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={copy.appointmentPage.notesPlaceholder}
                  className="mt-1.5 w-full rounded-lg border border-hairline bg-canvas px-3.5 py-2.5 text-[15.5px] text-plum placeholder:text-mauve/70"
                />
              </div>

              {error && (
                <p role="alert" className="m-0 text-[14.5px] font-medium text-rose">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-pink-accent px-6.5 py-3 text-[15px] font-medium text-white shadow-[0_10px_24px_-10px_rgba(156,59,104,0.52)] transition-colors hover:bg-pink-accent-dark"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                <span>{copy.appointmentPage.submitButton}</span>
              </button>

              {readyUrl && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl bg-petal p-4 text-[14.5px] text-plum"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-rose"
                      aria-hidden="true"
                    />
                    <div className="space-y-2">
                      <p className="m-0">{copy.appointmentPage.sentConfirmation}</p>
                      <a
                        href={readyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block font-medium text-rose underline underline-offset-4"
                      >
                        {copy.hero.whatsappCta}
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}
            </form>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-purple-200/80 bg-purple-100 p-7">
              <div className="flex items-center gap-2.5">
                <Clock className="h-5 w-5 text-rose" aria-hidden="true" />
                <h2 className="m-0 text-[1.35rem] font-semibold text-plum">
                  {copy.hours.heading}
                </h2>
              </div>

              <dl className="mt-5 divide-y divide-hairline">
                <div className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="text-[15.5px] font-medium text-plum">
                    {copy.hours.morningLabel}
                  </dt>
                  <dd className="m-0 text-[15.5px] font-semibold text-plum">
                    {copy.hours.morningTime}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="text-[15.5px] font-medium text-plum">
                    {copy.hours.eveningLabel}
                  </dt>
                  <dd className="m-0 text-[15.5px] font-semibold text-plum">
                    {copy.hours.eveningTime}
                  </dd>
                </div>
              </dl>

              <p className="mt-3 mb-0 text-[14px] text-mauve">
                {copy.hours.note}
              </p>
            </div>

            <div className="rounded-2xl border border-pink-200 bg-pink-100/70 p-7">
              <p className="m-0 text-[15.5px] font-medium text-plum">
                {copy.appointmentPage.directCallLabel}
              </p>
              <a
                href={CLINIC_INFO.phoneHref}
                className="mt-3 inline-flex items-center gap-2 text-[17px] font-semibold text-rose underline decoration-rose/40 underline-offset-4 hover:text-rose-hover"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{copy.appointmentPage.directCallAction}</span>
              </a>
              <p className="mt-4 mb-0 text-[14.5px] leading-[1.6] text-mauve">
                {copy.footer.address}
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
