import { CheckCircle2 } from 'lucide-react'
import { designSystem } from '../../lib/designSystem'
import { siteContent } from '../../lib/siteContent'

export function DiagrammaticBuildingHero() {
  const hero = siteContent.hero

  return (
    <section
      aria-label="Hero"
      className="relative border-b"
      style={{
        backgroundColor: designSystem.colors.background.base,
        borderColor: designSystem.colors.border.subtle
      }}
    >
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-10">
          <div className="order-2 md:order-1">
            <h1
              className="mb-4 leading-[1.1]"
              style={{
                color: designSystem.colors.text.primary,
                fontFamily: designSystem.fonts.display,
                fontSize: 'clamp(2rem, 5vw, 3.4rem)'
              }}
            >
              {hero.headline}
            </h1>
            <p
              className="mb-6 max-w-xl leading-relaxed"
              style={{
                color: designSystem.colors.text.muted,
                fontFamily: designSystem.fonts.body,
                fontSize: designSystem.fontSizes.lg
              }}
            >
              {hero.subheadline}
            </p>

            <div className="mb-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={hero.primaryCta.href}
                className="inline-flex items-center justify-center border px-5 py-3 font-semibold transition-colors duration-300 hover:opacity-95"
                style={{
                  backgroundColor: designSystem.colors.accent.base,
                  color: designSystem.colors.text.primary,
                  borderColor: designSystem.colors.accent.base,
                  fontFamily: designSystem.fonts.display
                }}
              >
                {hero.primaryCta.label}
              </a>
              <a
                href={hero.secondaryCta.href}
                className="inline-flex items-center justify-center border px-5 py-3 font-semibold transition-colors duration-300"
                style={{
                  borderColor: designSystem.colors.accent.base,
                  color: designSystem.colors.text.primary,
                  fontFamily: designSystem.fonts.display
                }}
              >
                {hero.secondaryCta.label}
              </a>
            </div>

            <ul className="space-y-2">
              {hero.proofPoints.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0"
                    color={designSystem.colors.accent.base}
                    strokeWidth={1.8}
                  />
                  <span
                    style={{
                      color: designSystem.colors.text.muted,
                      fontFamily: designSystem.fonts.body
                    }}
                  >
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="order-1 md:order-2">
            <div
              className="relative overflow-hidden border"
              style={{ borderColor: designSystem.colors.border.strong }}
            >
              <img
                src={hero.image.src}
                alt={hero.image.alt}
                className="h-[22rem] w-full object-cover md:h-[30rem]"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage: designSystem.effects.gridOverlay,
                  backgroundSize: '38px 38px'
                }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050910]/70 to-transparent" />
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-3 border-t pt-5 md:grid-cols-3" style={{ borderColor: designSystem.colors.border.subtle }}>
          {hero.badges.map((badge) => (
            <p
              key={badge}
              className="border px-3 py-2"
              style={{
                borderColor: designSystem.colors.border.subtle,
                color: designSystem.colors.text.muted,
                fontFamily: designSystem.fonts.body,
                fontSize: designSystem.fontSizes.sm
              }}
            >
              {badge}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
