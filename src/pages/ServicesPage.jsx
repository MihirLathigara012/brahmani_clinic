import { Link } from 'react-router-dom'
import { Calendar } from 'lucide-react'
import { Layout } from '../components/Layout'
import { CLINIC_INFO } from '../data/clinicInfo'
import { SERVICE_MEDIA } from '../data/translations'
import { useLanguage } from '../context/LanguageContext'

export function ServicesPage() {
  const { copy } = useLanguage()

  return (
    <Layout>
      <section className="hero-atmosphere border-b border-purple-200">
        <div className="mx-auto max-w-6xl px-5 pt-12 pb-12 sm:px-8 sm:pt-16">
          <h1 className="m-0 max-w-2xl text-[2rem] leading-[1.15] font-semibold text-plum sm:text-[2.65rem]">
            {copy.servicesPage.title}
          </h1>
          <p className="mt-4 max-w-[60ch] text-[17px] leading-[1.65] text-mauve">
            {copy.servicesPage.subtitle}
          </p>
        </div>
      </section>

      <section className="bg-pink-50 py-10 sm:py-14">
        <div className="mx-auto max-w-6xl divide-y divide-hairline px-5 sm:px-8">
          {copy.services.items.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="grid scroll-mt-24 items-center gap-8 py-10 first:pt-2 last:pb-2 md:grid-cols-12 md:gap-12"
            >
              <div className="md:col-span-5">
                <div className="overflow-hidden rounded-xl border border-pink-200/70 bg-pink-100">
                  <img
                    src={SERVICE_MEDIA[service.id]}
                    alt={service.title}
                    className="aspect-[3/2] w-full object-cover"
                  />
                </div>
              </div>

              <div className="md:col-span-7">
                <h2 className="m-0 text-[1.55rem] font-semibold text-plum sm:text-[1.75rem]">
                  {service.title}
                </h2>
                <p className="mt-2.5 max-w-[54ch] text-[16.5px] font-medium text-plum-soft">
                  {service.description}
                </p>
                <p className="mt-2.5 max-w-[58ch] text-[15.5px] leading-[1.65] text-mauve">
                  {service.details}
                </p>
                <div className="mt-6">
                  <Link
                    to={`${CLINIC_INFO.routes.appointment}?service=${encodeURIComponent(service.id)}`}
                    className="inline-flex items-center gap-2 rounded-full border border-purple-300/80 bg-purple-100 px-5 py-2.5 text-[14.5px] font-medium text-plum transition-colors hover:border-pink-300 hover:bg-pink-100"
                  >
                    <Calendar className="h-4 w-4 text-pink-accent" strokeWidth={1.6} aria-hidden="true" />
                    <span>{copy.servicesPage.enquireButton}</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  )
}
