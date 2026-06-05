import { useState } from 'react'
import { ChevronDown, Check } from 'lucide-react'
import { designSystem } from '../../lib/designSystem'
import { siteContent } from '../../lib/siteContent'

export function TieredBuildingReadiness() {
  const section = siteContent.packages
  const [openTier, setOpenTier] = useState(section.tiers[0].name)

  return (
    <section
      id={section.id}
      aria-label="Package comparison"
      className="border-b"
      style={{
        backgroundColor: designSystem.colors.background.base,
        borderColor: designSystem.colors.border.subtle
      }}
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <h2
          className="mb-8"
          style={{
            color: designSystem.colors.text.primary,
            fontFamily: designSystem.fonts.display,
            fontSize: designSystem.fontSizes['3xl']
          }}
        >
          {section.heading}
        </h2>

        <div className="hidden gap-4 md:grid md:grid-cols-3">
          {section.tiers.map((tier) => (
            <article
              key={tier.name}
              className="border p-5"
              style={{
                borderColor: tier.featured
                  ? designSystem.colors.accent.base
                  : designSystem.colors.border.subtle,
                backgroundColor: tier.featured
                  ? designSystem.colors.background.panel
                  : 'transparent'
              }}
            >
              <h3
                className="mb-1"
                style={{
                  color: designSystem.colors.text.primary,
                  fontFamily: designSystem.fonts.display,
                  fontSize: designSystem.fontSizes['2xl']
                }}
              >
                {tier.name}
              </h3>
              <p
                className="mb-2"
                style={{
                  color: designSystem.colors.text.muted,
                  fontFamily: designSystem.fonts.body,
                  fontSize: designSystem.fontSizes.sm
                }}
              >
                {tier.useCase}
              </p>
              <p
                className="mb-4"
                style={{
                  color: designSystem.colors.accent.base,
                  fontFamily: designSystem.fonts.display,
                  fontSize: designSystem.fontSizes.base
                }}
              >
                {tier.priceHint}
              </p>

              <ul className="mb-5 space-y-2">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <Check size={16} color={designSystem.colors.accent.base} className="mt-0.5" />
                    <span
                      style={{
                        color: designSystem.colors.text.muted,
                        fontFamily: designSystem.fonts.body,
                        fontSize: designSystem.fontSizes.sm
                      }}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#start"
                className="inline-flex border px-4 py-2"
                style={{
                  borderColor: designSystem.colors.accent.base,
                  color: designSystem.colors.text.primary,
                  fontFamily: designSystem.fonts.display,
                  fontSize: designSystem.fontSizes.sm
                }}
              >
                {tier.cta}
              </a>
            </article>
          ))}
        </div>

        <div className="space-y-3 md:hidden">
          {section.tiers.map((tier) => {
            const open = openTier === tier.name
            return (
              <article key={tier.name} className="border" style={{ borderColor: designSystem.colors.border.subtle }}>
                <button
                  onClick={() => setOpenTier(open ? '' : tier.name)}
                  className="flex w-full items-center justify-between px-4 py-3"
                  style={{
                    backgroundColor: tier.featured ? designSystem.colors.background.panel : 'transparent'
                  }}
                >
                  <span
                    style={{
                      color: designSystem.colors.text.primary,
                      fontFamily: designSystem.fonts.display
                    }}
                  >
                    {tier.name}
                  </span>
                  <ChevronDown
                    size={18}
                    color={designSystem.colors.accent.base}
                    className={`transition-transform ${open ? 'rotate-180' : ''}`}
                  />
                </button>
                {open ? (
                  <div className="border-t px-4 py-3" style={{ borderColor: designSystem.colors.border.subtle }}>
                    <p
                      className="mb-1"
                      style={{
                        color: designSystem.colors.text.muted,
                        fontFamily: designSystem.fonts.body,
                        fontSize: designSystem.fontSizes.sm
                      }}
                    >
                      {tier.useCase}
                    </p>
                    <p
                      className="mb-3"
                      style={{
                        color: designSystem.colors.accent.base,
                        fontFamily: designSystem.fonts.display,
                        fontSize: designSystem.fontSizes.sm
                      }}
                    >
                      {tier.priceHint}
                    </p>
                    <ul className="mb-3 space-y-1.5">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex gap-2">
                          <Check size={15} color={designSystem.colors.accent.base} className="mt-0.5" />
                          <span
                            style={{
                              color: designSystem.colors.text.muted,
                              fontFamily: designSystem.fonts.body,
                              fontSize: designSystem.fontSizes.sm
                            }}
                          >
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href="#start"
                      className="inline-flex border px-4 py-2"
                      style={{
                        borderColor: designSystem.colors.accent.base,
                        color: designSystem.colors.text.primary,
                        fontFamily: designSystem.fonts.display,
                        fontSize: designSystem.fontSizes.sm
                      }}
                    >
                      {tier.cta}
                    </a>
                  </div>
                ) : null}
              </article>
            )
          })}
        </div>

        <p
          className="mt-5"
          style={{
            color: designSystem.colors.text.muted,
            fontFamily: designSystem.fonts.body,
            fontSize: designSystem.fontSizes.sm
          }}
        >
          {section.note}
        </p>
      </div>
    </section>
  )
}
