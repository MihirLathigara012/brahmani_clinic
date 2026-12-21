import { HandHeart, Heart, ShieldCheck, SunMedium } from 'lucide-react'
import { useLanguage } from '../../context/languageStore'
import { SectionReveal, StaggerCard, StaggerGrid } from '../MotionPrimitives'

const VALUE_ICON_MAP = {
  trust: ShieldCheck,
  service: HandHeart,
  compassion: Heart,
  health: SunMedium,
}

export function ValuesSection() {
  const { t } = useLanguage()

  return (
    <section
      id="values"
      className="border-y border-border-soft/70 bg-pale-blush/70 py-18 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal className="max-w-xl">
          <p className="text-xs font-medium tracking-[0.14em] text-pink-deep uppercase">
            {t.values.eyebrow}
          </p>
          <h2 className="mt-2.5 font-serif text-3xl font-medium tracking-tight text-deep-plum sm:text-4xl">
            {t.values.title}
          </h2>
          <p className="mt-3 text-base text-plum-soft">
            {t.values.description}
          </p>
        </SectionReveal>

        <StaggerGrid className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {t.values.items.map((value, idx) => {
            const Icon = VALUE_ICON_MAP[value.id] || ShieldCheck
            const isPink = idx % 2 === 0

            return (
              <StaggerCard key={value.id}>
                <div className="border-t border-deep-plum/15 pt-6">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                      isPink
                        ? 'bg-white text-pink-deep border border-soft-pink/30'
                        : 'bg-white text-lavender-deep border border-light-lavender/40'
                    }`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.65} />
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-medium text-deep-plum">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-plum-soft">
                    {value.description}
                  </p>
                </div>
              </StaggerCard>
            )
          })}
        </StaggerGrid>
      </div>
    </section>
  )
}
