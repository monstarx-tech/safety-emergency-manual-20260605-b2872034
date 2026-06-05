import { useEffect, useState } from 'react'
import { AlertCircle, Menu, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import languages from './i18n/languages'
import { designSystem } from './lib/designSystem'
import { siteContent } from './lib/siteContent'
import { UrbanRiskContextStrip } from './components/sections/urban-risk-context-strip'
import { DiagrammaticBuildingHero } from './components/sections/diagrammatic-building-hero'
import { PlanBuildRunFlow } from './components/sections/plan-build-run-flow'
import { SafetyAssetGridShowcase } from './components/sections/safety-asset-grid-showcase'
import { ResidentsVsManagersContrast } from './components/sections/residents-vs-managers-contrast'
import { ComplianceAndPartnersRow } from './components/sections/compliance-and-partners-row'
import { TieredBuildingReadiness } from './components/sections/tiered-building-readiness'
import { ReadinessIntakePanel } from './components/sections/readiness-intake-panel'

function App() {
  const { i18n } = useTranslation()
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const lang = languages.find((l) => l.code === i18n.language)
    document.documentElement.dir = lang?.dir ?? 'ltr'
    document.documentElement.lang = i18n.language
  }, [i18n.language])

  return (
    <div style={{ backgroundColor: designSystem.colors.background.base }}>
      <header
        className="sticky top-0 z-50 border-b backdrop-blur"
        style={{
          backgroundColor: 'rgba(5, 9, 16, 0.92)',
          borderColor: designSystem.colors.border.subtle
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
          <a
            href="#"
            style={{
              color: designSystem.colors.text.primary,
              fontFamily: designSystem.fonts.display,
              fontSize: designSystem.fontSizes.lg
            }}
          >
            {siteContent.brand.name}
          </a>

          <nav className="hidden items-center gap-6 md:flex">
            {siteContent.navigation.items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                style={{
                  color: designSystem.colors.text.muted,
                  fontFamily: designSystem.fonts.body,
                  fontSize: designSystem.fontSizes.sm
                }}
              >
                {item.label}
              </a>
            ))}
            <span
              className="inline-flex items-center gap-2 border px-3 py-1"
              style={{
                borderColor: designSystem.colors.accent.base,
                color: designSystem.colors.text.primary,
                fontFamily: designSystem.fonts.body,
                fontSize: designSystem.fontSizes.xs
              }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: designSystem.colors.accent.base }}
              />
              {siteContent.navigation.status}
            </span>
          </nav>

          <button
            className="inline-flex items-center justify-center border p-2 md:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            style={{ borderColor: designSystem.colors.border.subtle, color: designSystem.colors.text.primary }}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {mobileOpen ? (
          <div className="border-t px-4 py-3 md:hidden" style={{ borderColor: designSystem.colors.border.subtle }}>
            <div className="mb-3 flex items-center justify-between">
              <span
                className="inline-flex items-center gap-2"
                style={{
                  color: designSystem.colors.text.primary,
                  fontFamily: designSystem.fonts.body,
                  fontSize: designSystem.fontSizes.sm
                }}
              >
                <AlertCircle size={14} color={designSystem.colors.accent.base} />
                {siteContent.navigation.status.replace('Today: ', '')}
              </span>
            </div>
            <div className="flex flex-col gap-2">
              {siteContent.navigation.items.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="border px-3 py-2"
                  onClick={() => setMobileOpen(false)}
                  style={{
                    borderColor: designSystem.colors.border.subtle,
                    color: designSystem.colors.text.muted,
                    fontFamily: designSystem.fonts.body
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </header>

      <main>
        <UrbanRiskContextStrip />
        <DiagrammaticBuildingHero />
        <PlanBuildRunFlow />
        <SafetyAssetGridShowcase />
        <ResidentsVsManagersContrast />
        <ComplianceAndPartnersRow />
        <TieredBuildingReadiness />
        <ReadinessIntakePanel />
      </main>
    </div>
  )
}

export default App
