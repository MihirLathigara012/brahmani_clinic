import { LANGUAGES } from '../data/clinicInfo'
import { useLanguage } from '../context/languageStore'

export function LanguageSelector({ variant = 'light', className = '' }) {
  const { language, setLanguage, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      className={`inline-flex items-center rounded-full border p-0.5 ${
        variant === 'dark'
          ? 'border-white/15 bg-white/10'
          : 'border-border-soft bg-lavender-mist/75'
      } ${className}`}
    >
      {LANGUAGES.map((lang) => {
        const isActive = language === lang.code
        const activeClass =
          variant === 'dark'
            ? 'bg-soft-pink text-deep-plum font-semibold shadow-2xs'
            : 'bg-white text-deep-plum font-semibold shadow-2xs'
        const inactiveClass =
          variant === 'dark'
            ? 'text-pale-blush/75 hover:text-white'
            : 'text-plum-soft hover:text-deep-plum'

        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => setLanguage(lang.code)}
            aria-pressed={isActive}
            title={lang.fullLabel}
            className={`cursor-pointer whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft-pink ${
              isActive ? activeClass : inactiveClass
            }`}
          >
            {lang.label}
          </button>
        )
      })}
    </div>
  )
}
