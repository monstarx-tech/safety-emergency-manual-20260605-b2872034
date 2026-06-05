import { useState } from 'react'
import { designSystem } from '../../lib/designSystem'
import { siteContent } from '../../lib/siteContent'

export function ResidentsVsManagersContrast() {
  const section = siteContent.stakeholderPerspective
  const [activeTab, setActiveTab] = useState<'residents' | 'managers'>('residents')

  return (
    <section className="border-b" style={{ borderColor: designSystem.colors.border.dark }}>
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <h2
          className="mb-6"
          style={{
            color: designSystem.colors.text.dark,
            fontFamily: designSystem.fonts.display,
            fontSize: designSystem.fontSizes['3xl']
          }}
        >
          {section.heading}
        </h2>

        <div className="mb-4 flex gap-2 md:hidden">
          <button
            onClick={() => setActiveTab('residents')}
            className="flex-1 border px-3 py-2"
            style={{
              borderColor: designSystem.colors.border.dark,
              backgroundColor:
                activeTab === 'residents' ? designSystem.colors.background.panelSoft : '#FFFFFF',
              color: activeTab === 'residents' ? designSystem.colors.text.primary : designSystem.colors.text.dark,
              fontFamily: designSystem.fonts.display,
              fontSize: designSystem.fontSizes.sm
            }}
          >
            Residents
          </button>
          <button
            onClick={() => setActiveTab('managers')}
            className="flex-1 border px-3 py-2"
            style={{
              borderColor: designSystem.colors.border.dark,
              backgroundColor:
                activeTab === 'managers' ? designSystem.colors.background.panelSoft : '#FFFFFF',
              color: activeTab === 'managers' ? designSystem.colors.text.primary : designSystem.colors.text.dark,
              fontFamily: designSystem.fonts.display,
              fontSize: designSystem.fontSizes.sm
            }}
          >
            Property teams
          </button>
        </div>

        <div className="relative hidden md:grid md:grid-cols-2">
          <div
            className="border p-6"
            style={{ borderColor: designSystem.colors.border.dark, backgroundColor: '#F7F3EF' }}
          >
            <Column
              title={section.residents.title}
              narrative={section.residents.narrative}
              bullets={section.residents.bullets}
              quote={section.residents.quote}
              image={section.residents.image}
              dark={false}
            />
          </div>
          <div
            className="border border-l-0 p-6"
            style={{ borderColor: designSystem.colors.border.dark, backgroundColor: '#EEF2F7' }}
          >
            <Column
              title={section.managers.title}
              narrative={section.managers.narrative}
              bullets={section.managers.bullets}
              quote={section.managers.quote}
              image={section.managers.image}
              dark={false}
            />
          </div>
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rotate-180 border px-2 py-4 [writing-mode:vertical-rl]"
            style={{
              borderColor: designSystem.colors.border.dark,
              backgroundColor: '#FFFFFF',
              color: designSystem.colors.text.dark,
              fontFamily: designSystem.fonts.display,
              fontSize: designSystem.fontSizes.xs
            }}
          >
            Same plan, two perspectives.
          </div>
        </div>

        <div className="md:hidden">
          {activeTab === 'residents' ? (
            <div
              className="border p-4"
              style={{ borderColor: designSystem.colors.border.dark, backgroundColor: '#F7F3EF' }}
            >
              <Column
                title={section.residents.title}
                narrative={section.residents.narrative}
                bullets={section.residents.bullets}
                quote={section.residents.quote}
                image={section.residents.image}
                dark={false}
              />
            </div>
          ) : (
            <div
              className="border p-4"
              style={{ borderColor: designSystem.colors.border.dark, backgroundColor: '#EEF2F7' }}
            >
              <Column
                title={section.managers.title}
                narrative={section.managers.narrative}
                bullets={section.managers.bullets}
                quote={section.managers.quote}
                image={section.managers.image}
                dark={false}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

type ColumnProps = {
  title: string
  narrative: string
  bullets: readonly string[]
  quote: string
  image: { src: string; alt: string }
  dark?: boolean
}

function Column({ title, narrative, bullets, quote, image }: ColumnProps) {
  return (
    <div>
      <div className="relative mb-4 overflow-hidden border" style={{ borderColor: 'rgba(16,32,51,0.25)' }}>
        <img src={image.src} alt={image.alt} className="h-36 w-full object-cover" />
        <div className="absolute inset-0 bg-[#050910]/35" />
      </div>
      <h3
        className="mb-2"
        style={{
          color: designSystem.colors.text.dark,
          fontFamily: designSystem.fonts.display,
          fontSize: designSystem.fontSizes.xl
        }}
      >
        {title}
      </h3>
      <p
        className="mb-3"
        style={{
          color: '#314960',
          fontFamily: designSystem.fonts.body,
          fontSize: designSystem.fontSizes.base
        }}
      >
        {narrative}
      </p>
      <ul className="mb-4 space-y-2">
        {bullets.map((bullet) => (
          <li
            key={bullet}
            className="border-l pl-3"
            style={{
              borderColor: designSystem.colors.accent.base,
              color: '#314960',
              fontFamily: designSystem.fonts.body,
              fontSize: designSystem.fontSizes.sm
            }}
          >
            {bullet}
          </li>
        ))}
      </ul>
      <p
        style={{
          color: '#314960',
          fontFamily: designSystem.fonts.body,
          fontSize: designSystem.fontSizes.sm,
          fontStyle: 'italic'
        }}
      >
        {quote}
      </p>
    </div>
  )
}
