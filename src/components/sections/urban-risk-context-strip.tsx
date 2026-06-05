import { siteContent } from '../../lib/siteContent'
import { designSystem } from '../../lib/designSystem'

export function UrbanRiskContextStrip() {
  const section = siteContent.situationOverview

  return (
    <section
      aria-label="Situation overview"
      className="relative border-b"
      style={{
        backgroundColor: designSystem.colors.background.base,
        borderColor: designSystem.colors.border.subtle
      }}
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: designSystem.effects.gridOverlay,
          backgroundSize: '44px 44px'
        }}
      />
      <div className="relative mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-5 md:gap-10 md:px-6 md:py-14">
        <div className="order-2 md:order-1 md:col-span-2">
          <p
            className="mb-3 uppercase tracking-[0.16em]"
            style={{
              color: designSystem.colors.text.muted,
              fontFamily: designSystem.fonts.display,
              fontSize: designSystem.fontSizes.xs
            }}
          >
            {section.eyebrow}
          </p>
          <h2
            className="mb-4 leading-tight"
            style={{
              color: designSystem.colors.text.primary,
              fontFamily: designSystem.fonts.display,
              fontSize: designSystem.fontSizes['2xl']
            }}
          >
            {section.headline}
          </h2>
          <div className="space-y-3">
            {section.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="leading-relaxed"
                style={{
                  color: designSystem.colors.text.muted,
                  fontFamily: designSystem.fonts.body,
                  fontSize: designSystem.fontSizes.base
                }}
              >
                {paragraph}
              </p>
            ))}
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-3 md:grid-cols-1">
            {section.stats.map((stat) => (
              <div
                key={stat.label}
                className="border-l pl-3"
                style={{ borderColor: designSystem.colors.accent.base }}
              >
                <p
                  style={{
                    color: designSystem.colors.text.primary,
                    fontFamily: designSystem.fonts.display,
                    fontSize: designSystem.fontSizes.xl
                  }}
                >
                  {stat.value}
                </p>
                <p
                  style={{
                    color: designSystem.colors.text.muted,
                    fontFamily: designSystem.fonts.body,
                    fontSize: designSystem.fontSizes.sm
                  }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="order-1 md:order-2 md:col-span-3">
          <div className="flex gap-3 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:overflow-visible md:pb-0">
            {section.collageImages.map((image) => (
              <figure key={image.src} className="min-w-[72%] md:min-w-0">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-48 w-full border object-cover md:h-[26rem]"
                  style={{ borderColor: designSystem.colors.border.strong }}
                />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
