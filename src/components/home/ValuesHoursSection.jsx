import {
  Activity,
  Clock,
  Heart,
  HeartHandshake,
  Moon,
  Phone,
  ShieldCheck,
  Sun,
} from 'lucide-react'
import { CLINIC_INFO } from '../../data/clinicInfo'
import { useLanguage } from '../../context/LanguageContext'

const VALUE_ICONS = {
  trust: ShieldCheck,
  service: HeartHandshake,
  compassion: Heart,
  health: Activity,
}

export function ValuesHoursSection() {
  const { copy } = useLanguage()

  return (
    <section className="border-t border-purple-200/70 bg-pink-50 py-18 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <h2 className="m-0 text-[1.9rem] leading-[1.18] font-medium text-plum sm:text-[2.3rem]">
            {copy.values.heading}
          </h2>

          <div className="mt-9 grid gap-6 sm:grid-cols-2">
            {copy.values.items.map((item, idx) => {
              const Icon = VALUE_ICONS[item.id] || ShieldCheck
              const isPinkCard = idx === 0 || idx === 3

              return (
                <div
                  key={item.id}
                  className={`rounded-2xl p-6 ${
                    isPinkCard
                      ? 'bg-pink-100/80 ring-1 ring-pink-200/90'
                      : 'bg-purple-100/80 ring-1 ring-purple-200/90'
                  }`}
                >
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 ${
                      isPinkCard ? 'text-pink-accent' : 'text-purple-accent'
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                  </span>

                  <h3 className="mt-4 mb-0 text-[19.5px] font-medium text-plum">
                    {item.title}
                  </h3>
                  <p className="mt-2 mb-0 text-[15.5px] leading-[1.65] text-mauve">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-[28px] bg-linear-to-br from-purple-100 via-purple-50 to-pink-100 p-7 shadow-[0_22px_52px_-26px_rgba(108,74,158,0.24)] ring-1 ring-purple-200/80 sm:p-9">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-purple-accent">
                <Clock className="h-4.5 w-4.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
              </span>
              <h2 className="m-0 text-[1.55rem] font-medium text-plum sm:text-[1.75rem]">
                {copy.hours.heading}
              </h2>
            </div>

            <div className="mt-7 divide-y divide-purple-200/80 rounded-2xl bg-white/75 px-5 backdrop-blur-xs">
              <div className="flex items-center justify-between gap-4 py-4">
                <span className="inline-flex items-center gap-2.5 text-[15.5px] font-medium text-plum">
                  <Sun className="h-4 w-4 text-pink-accent" strokeWidth={1.6} aria-hidden="true" />
                  <span>{copy.hours.morningLabel}</span>
                </span>
                <span className="text-[15.5px] font-semibold text-plum">
                  {copy.hours.morningTime}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4 py-4">
                <span className="inline-flex items-center gap-2.5 text-[15.5px] font-medium text-plum">
                  <Moon className="h-4 w-4 text-purple-accent" strokeWidth={1.6} aria-hidden="true" />
                  <span>{copy.hours.eveningLabel}</span>
                </span>
                <span className="text-[15.5px] font-semibold text-plum">
                  {copy.hours.eveningTime}
                </span>
              </div>
            </div>

            <p className="mt-4 mb-0 text-[14.5px] text-mauve">
              {copy.hours.note}
            </p>

            <div className="mt-6">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4.5 py-2 text-[14.5px] font-semibold text-pink-accent transition-colors hover:bg-white hover:text-pink-accent-dark"
              >
                <Phone className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                <span>{copy.hours.callClinic}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
