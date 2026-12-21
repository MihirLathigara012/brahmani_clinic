import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { CLINIC_INFO } from '../data/clinicInfo'
import { useLanguage } from '../context/languageStore'

export function PlaceholderPage({ titleKey }) {
  const { t } = useLanguage()

  return (
    <section className="mx-auto flex min-h-[58svh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <p className="text-xs font-medium tracking-[0.14em] text-pink-deep uppercase">
        {t.placeholders.noticeEyebrow}
      </p>
      <h1 className="mt-3 font-serif text-3xl font-medium text-deep-plum sm:text-4xl">
        {t.placeholders[titleKey]}
      </h1>
      <p className="mt-3 max-w-md text-base leading-relaxed text-plum-soft">
        {t.placeholders.message}
      </p>
      <Link
        to={CLINIC_INFO.routes.home}
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-deep-plum px-6 py-3 text-sm font-medium text-white shadow-button transition-colors hover:bg-plum-soft"
      >
        <ArrowLeft className="h-4 w-4 text-soft-pink" />
        <span>{t.placeholders.backHome}</span>
      </Link>
    </section>
  )
}
