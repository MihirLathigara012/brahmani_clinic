import { Link } from 'react-router-dom'
import { CLINIC_INFO } from '../../data/clinicInfo'
import { useLanguage } from '../../context/LanguageContext'

export function ClinicIntroSection() {
  const { copy } = useLanguage()

  return (
    <section className="bg-pink-50 py-18 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <h2 className="m-0 text-[1.9rem] leading-[1.18] font-medium text-plum sm:text-[2.3rem]">
            {copy.intro.heading}
          </h2>
        </div>

        <div className="border-l-2 border-pink-300/80 pl-6 sm:pl-8 lg:col-span-7">
          <p className="m-0 max-w-[58ch] text-[17.5px] leading-[1.72] text-plum">
            {copy.intro.p1}
          </p>
          <p className="mt-4 mb-0 max-w-[58ch] text-[16.5px] leading-[1.72] text-mauve">
            {copy.intro.p2}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to={`${CLINIC_INFO.routes.services}#skin`}
              className="rounded-full bg-pink-100 px-4 py-1.5 text-[13.5px] font-medium text-pink-accent transition-colors hover:bg-pink-200/80"
            >
              {copy.intro.pillSkin}
            </Link>
            <Link
              to={`${CLINIC_INFO.routes.services}#womens`}
              className="rounded-full bg-purple-100 px-4 py-1.5 text-[13.5px] font-medium text-purple-accent transition-colors hover:bg-purple-200/80"
            >
              {copy.intro.pillWomen}
            </Link>
            <Link
              to={`${CLINIC_INFO.routes.services}#general`}
              className="rounded-full bg-pink-100 px-4 py-1.5 text-[13.5px] font-medium text-pink-accent transition-colors hover:bg-pink-200/80"
            >
              {copy.intro.pillGeneral}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
