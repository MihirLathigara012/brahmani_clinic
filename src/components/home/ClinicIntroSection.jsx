import { SectionReveal } from '../MotionPrimitives'
import { useLanguage } from '../../context/languageStore'

export function ClinicIntroSection() {
  const { t } = useLanguage()

  return (
    <section
      id="introduction"
      className="border-t border-border-soft/70 bg-white py-18 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <SectionReveal className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.14em] text-pink-deep uppercase">
              {t.intro.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight font-medium tracking-tight text-deep-plum sm:text-4xl">
              {t.intro.title}
            </h2>
          </SectionReveal>

          <SectionReveal delay={0.08} className="lg:col-span-7">
            <p className="text-base leading-relaxed text-deep-plum/90 sm:text-lg">
              {t.intro.paragraph1}
            </p>
            <p className="mt-4 text-base leading-relaxed text-plum-soft">
              {t.intro.paragraph2}
            </p>

            <dl className="mt-8 grid gap-6 border-t border-border-soft pt-6 sm:grid-cols-3">
              {t.intro.highlights.map((item) => (
                <div key={item.label}>
                  <dt className="text-[11px] font-medium tracking-[0.1em] text-plum-muted uppercase">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-deep-plum">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}
