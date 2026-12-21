import { Link } from 'react-router-dom'
import { Calendar } from 'lucide-react'
import doctorPhoto from '../../assets/clinic/doctor-portrait.jpg'
import { CLINIC_INFO } from '../../data/clinicInfo'
import { useLanguage } from '../../context/LanguageContext'

export function DoctorSection() {
  const { copy } = useLanguage()

  return (
    <section className="mx-auto max-w-6xl px-5 pb-18 sm:px-8 sm:pb-24">
      <div className="grid items-center gap-10 rounded-[32px] bg-linear-to-br from-purple-100 via-purple-50 to-pink-100 p-7 shadow-[0_24px_60px_-28px_rgba(108,74,158,0.24)] ring-1 ring-purple-200/70 sm:p-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          {/* Placeholder portrait used until Dr. Jayshree P. Kakadiya's actual photograph is approved */}
          <div className="mx-auto max-w-xs overflow-hidden rounded-t-[130px] rounded-b-2xl bg-pink-100 ring-1 ring-white/90 shadow-[0_20px_48px_-20px_rgba(156,59,104,0.26)] lg:max-w-none">
            <img
              src={doctorPhoto}
              alt={copy.doctor.imageAlt}
              className="aspect-[3/4] w-full object-cover object-top"
            />
          </div>
        </div>

        <div className="lg:col-span-8">
          <p className="m-0 text-[14.5px] font-medium text-pink-accent">
            {copy.doctor.heading}
          </p>

          <h2 className="mt-2 mb-0 text-[2rem] leading-[1.15] font-medium text-plum sm:text-[2.55rem]">
            {copy.doctor.name}
          </h2>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-purple-200/80 py-3 text-[15.5px]">
            <span className="font-semibold text-pink-accent">
              {copy.doctor.qualifications}
            </span>
            <span className="h-3.5 w-px bg-purple-300/80" aria-hidden="true" />
            <span className="text-plum-soft">{copy.doctor.experience}</span>
          </div>

          <p className="mt-5 max-w-[52ch] text-[17.5px] leading-[1.7] text-plum-soft">
            {copy.doctor.bio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              to={CLINIC_INFO.routes.appointment}
              className="inline-flex items-center gap-2 rounded-full bg-purple-accent px-6 py-3 text-[15px] font-medium text-white shadow-[0_10px_26px_-10px_rgba(108,74,158,0.58)] transition-colors hover:bg-purple-accent-dark"
            >
              <Calendar className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              <span>{copy.doctor.bookWithDoctor}</span>
            </Link>

            <Link
              to={CLINIC_INFO.routes.about}
              className="text-[15px] font-medium text-pink-accent underline decoration-pink-300 underline-offset-4 transition-colors hover:text-pink-accent-dark"
            >
              {copy.doctor.aboutLink}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
