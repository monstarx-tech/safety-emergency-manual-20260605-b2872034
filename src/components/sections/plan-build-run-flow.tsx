import { ClipboardList, FileSpreadsheet, FileText, Smartphone } from 'lucide-react'
import { designSystem } from '../../lib/designSystem'
import { siteContent } from '../../lib/siteContent'

const icons = [ClipboardList, FileSpreadsheet, Smartphone]

export function PlanBuildRunFlow() {
  const section = siteContent.process

  return (
    <section
      id={section.id}
      aria-label="Process"
      className="relative border-b"
      style={{
        backgroundColor: designSystem.colors.background.base,
        borderColor: designSystem.colors.border.subtle
      }}
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <p
          className="mb-2 uppercase tracking-[0.14em]"
          style={{
            color: designSystem.colors.text.muted,
            fontFamily: designSystem.fonts.display,
            fontSize: designSystem.fontSizes.xs
          }}
        >
          {section.eyebrow}
        </p>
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

        <div className="relative grid gap-5 md:grid-cols-3">
          <div
            className="absolute left-4 top-0 block h-full w-px md:hidden"
            style={{
              backgroundImage: designSystem.effects.dottedPath,
              backgroundSize: '10px 10px'
            }}
          />
          <div
            className="absolute left-0 right-0 top-1/2 hidden h-px -translate-y-1/2 md:block"
            style={{
              backgroundImage: designSystem.effects.dottedPath,
              backgroundSize: '12px 12px'
            }}
          />

          {section.steps.map((step, index) => {
            const Icon = icons[index]
            return (
              <article
                key={step.code}
                className="relative ml-8 border p-5 md:ml-0"
                style={{
                  borderColor: designSystem.colors.border.subtle,
                  backgroundColor: designSystem.colors.background.panel
                }}
              >
                <div
                  className="absolute left-0 top-0 h-full w-1"
                  style={{ backgroundColor: designSystem.colors.accent.base }}
                />
                <div className="mb-3 flex items-center gap-3">
                  <span
                    className="inline-flex h-8 w-8 items-center justify-center border"
                    style={{
                      borderColor: designSystem.colors.border.strong,
                      color: designSystem.colors.text.primary,
                      fontFamily: designSystem.fonts.display
                    }}
                  >
                    {step.code}
                  </span>
                  <Icon color={designSystem.colors.accent.base} size={18} strokeWidth={1.8} />
                </div>
                <h3
                  className="mb-2"
                  style={{
                    color: designSystem.colors.text.primary,
                    fontFamily: designSystem.fonts.display,
                    fontSize: designSystem.fontSizes.xl
                  }}
                >
                  {step.title}
                </h3>
                <p
                  className="mb-3"
                  style={{
                    color: designSystem.colors.text.muted,
                    fontFamily: designSystem.fonts.body
                  }}
                >
                  {step.description}
                </p>
                <p
                  className="border-l pl-3"
                  style={{
                    borderColor: designSystem.colors.border.strong,
                    color: designSystem.colors.text.muted,
                    fontFamily: designSystem.fonts.body,
                    fontSize: designSystem.fontSizes.sm
                  }}
                >
                  {step.detail}
                </p>
              </article>
            )
          })}
        </div>

        <a
          href={section.microCta.href}
          className="mt-7 inline-flex items-center gap-2 border px-4 py-2 transition-colors duration-200"
          style={{
            borderColor: designSystem.colors.accent.base,
            color: designSystem.colors.text.primary,
            fontFamily: designSystem.fonts.display,
            fontSize: designSystem.fontSizes.sm
          }}
        >
          <FileText size={16} strokeWidth={1.8} color={designSystem.colors.accent.base} />
          {section.microCta.label}
        </a>
      </div>
    </section>
  )
}
