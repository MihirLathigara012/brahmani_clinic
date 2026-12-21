import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { CLINIC_INFO } from '../../data/clinicInfo'
import { SERVICE_MEDIA } from '../../data/translations'
import { useLanguage } from '../../context/LanguageContext'

export function FeaturedServicesSection() {
  const { copy } = useLanguage()

  return (
    <section className="border-t border-purple-200/70 bg-purple-50 py-18 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="m-0 text-[1.9rem] leading-[1.18] font-medium text-plum sm:text-[2.3rem]">
            {copy.services.heading}
          </h2>
          <Link
            to={CLINIC_INFO.routes.services}
            className="inline-flex items-center gap-1.5 rounded-full bg-pink-100 px-4.5 py-2 text-[14.5px] font-medium text-pink-accent transition-colors hover:bg-pink-200/80 hover:text-pink-accent-dark"
          >
            <span>{copy.services.viewAll}</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
          {copy.services.items.map((service) => (
            <Link
              key={service.id}
              to={`${CLINIC_INFO.routes.services}#${service.id}`}
              className="group block border-b border-purple-200/70 pb-6 no-underline transition-colors hover:border-pink-300"
            >
              <div className="overflow-hidden rounded-2xl bg-pink-100 shadow-[0_14px_34px_-22px_rgba(108,74,158,0.28)] ring-1 ring-white/80">
                <img
                  src={SERVICE_MEDIA[service.id]}
                  alt={service.title}
                  className="aspect-[3/2] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-5 flex items-center justify-between gap-3">
                <h3 className="m-0 text-[20px] font-medium text-plum transition-colors group-hover:text-pink-accent">
                  {service.title}
                </h3>

                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-pink-100 text-pink-accent transition-colors group-hover:bg-pink-accent group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </span>
              </div>

              <p className="mt-2 mb-0 max-w-[42ch] text-[15.5px] leading-[1.65] text-mauve">
                {service.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
