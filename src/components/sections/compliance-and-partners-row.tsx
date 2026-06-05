import { BarChart3, FileCheck2, Handshake } from 'lucide-react'
import { designSystem } from '../../lib/designSystem'
import { siteContent } from '../../lib/siteContent'

const icons = [FileCheck2, Handshake, BarChart3, BarChart3]

export function ComplianceAndPartnersRow() {
  const section = siteContent.evidenceStrip

  return (
    <section
      aria-label="Compliance and partners"
      className="border-b"
      style={{
        backgroundColor: designSystem.colors.background.panel,
        borderColor: designSystem.colors.border.subtle
      }}
    >
      <div className="mx-auto grid max-w-6xl gap-3 px-4 py-6 md:grid-cols-4 md:px-6">
        {section.items.map((item, index) => {
          const Icon = icons[index]
          return (
            <article
              key={item.title}
              className="flex items-start gap-3 border p-3"
              style={{ borderColor: designSystem.colors.border.subtle }}
            >
              <Icon
                size={18}
                strokeWidth={1.8}
                color={designSystem.colors.accent.base}
                className="mt-0.5 shrink-0"
              />
              <div>
                <h3
                  className="mb-1"
                  style={{
                    color: designSystem.colors.text.primary,
                    fontFamily: designSystem.fonts.display,
                    fontSize: designSystem.fontSizes.base
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    color: designSystem.colors.text.muted,
                    fontFamily: designSystem.fonts.body,
                    fontSize: designSystem.fontSizes.sm
                  }}
                >
                  {item.text}
                </p>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
