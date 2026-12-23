export function ClinicLogo({
  clinicName = 'Brahmani Skin & Gynec Care Clinic',
  variant = 'default',
  showSubtitle = false,
  subtitle = '',
}) {
  const isLight = variant === 'light'

  return (
    <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
      <div
        className={`shrink-0 flex items-center justify-center size-10 sm:size-11 rounded-2xl border transition-colors ${
          isLight
            ? 'bg-white/10 border-white/20 text-soft-pink'
            : 'bg-blush-pink border-pink-border text-primary-purple-deep'
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className="size-6 sm:size-6.5"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M18 5C14.2 9.4 12.2 13.8 12.2 18C12.2 22.2 14.8 25.5 18 26.8C21.2 25.5 23.8 22.2 23.8 18C23.8 13.8 21.8 9.4 18 5Z"
            fill={isLight ? 'rgba(252, 231, 243, 0.22)' : '#FCE7F3'}
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M18 11.5V22.5M12.5 17H23.5"
            stroke={isLight ? '#FCE7F3' : '#6B4E91'}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle
            cx="18"
            cy="29.5"
            r="2"
            fill={isLight ? '#F3E8FF' : '#D879A5'}
          />
        </svg>
      </div>
      <div className="min-w-0">
        <span
          className={`block font-display font-semibold tracking-tight leading-snug text-[13px] sm:text-base ${
            isLight ? 'text-white' : 'text-deep-plum'
          }`}
        >
          {clinicName}
        </span>
        {showSubtitle && subtitle ? (
          <span
            className={`block text-xs mt-0.5 ${
              isLight ? 'text-soft-pink/85' : 'text-plum-muted'
            }`}
          >
            {subtitle}
          </span>
        ) : null}
      </div>
    </div>
  )
}
