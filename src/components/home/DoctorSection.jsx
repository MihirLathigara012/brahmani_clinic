import { Link } from 'react-router-dom'
import { ArrowUpRight, UserRound } from 'lucide-react'
import { CLINIC_INFO } from '../../data/clinicInfo'
import { useLanguage } from '../../context/languageStore'
import { SectionReveal } from '../MotionPrimitives'

export function DoctorSection() {
  const { t } = useLanguage()

  return (
    <section id="doctor" className="bg-white py-6 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal className="overflow-hidden rounded-[2rem] border border-border-soft bg-gradient-to-br from-lavender-mist/75 via-pale-blush/65 to-white p-6 shadow-sleek sm:p-10 lg:p-12">
          <div className="grid items-center gap-10 md:grid-cols-12 lg:gap-14">
            {/* Clean Portrait Placeholder */}
            <div className="mx-auto w-full max-w-[16rem] md:col-span-4 md:max-w-none">
              <div className="flex aspect-[4/5] flex-col items-center justify-center rounded-3xl border border-white bg-gradient-to-b from-white/95 to-pale-blush/90 px-6 text-center shadow-card">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border border-soft-pink/30 bg-pale-blush text-deep-plum/70">
                  <UserRound className="h-9 w-9" strokeWidth={1.3} />
                </div>
                <p className="mt-5 text-sm font-medium text-deep-plum">
                  {t.doctor.photoPlaceholderTitle}
                </p>
                <p className="mt-1 text-xs text-plum-muted">
                  {t.doctor.photoPlaceholderSubtitle}
                </p>
              </div>
            </div>

            {/* Profile Info */}
            <div className="md:col-span-8">
              <p className="text-xs font-medium tracking-[0.14em] text-pink-deep uppercase">
                {t.doctor.eyebrow}
              </p>

              <h2 className="mt-2.5 font-serif text-3xl font-medium tracking-tight text-deep-plum sm:text-4xl">
                {t.doctor.name}
              </h2>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-border-soft bg-white px-3.5 py-1 text-xs font-medium text-deep-plum">
                  {t.doctor.qualifications}
                </span>
                <span className="rounded-full bg-soft-pink/20 px-3.5 py-1 text-xs font-medium text-pink-deep">
                  {t.doctor.experienceBadge}
                </span>
              </div>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-plum-soft">
                {t.doctor.bio}
              </p>

              <div className="mt-7">
                <Link
                  to={CLINIC_INFO.routes.appointment}
                  className="group inline-flex items-center gap-2 rounded-full bg-deep-plum px-6 py-3 text-sm font-medium text-white shadow-button transition-colors hover:bg-plum-soft"
                >
                  <span>{t.doctor.cta}</span>
                  <ArrowUpRight className="h-4 w-4 text-soft-pink transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}
