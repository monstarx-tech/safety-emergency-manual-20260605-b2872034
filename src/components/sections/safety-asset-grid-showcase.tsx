import { designSystem } from '../../lib/designSystem'
import { siteContent } from '../../lib/siteContent'

export function SafetyAssetGridShowcase() {
  const section = siteContent.artifactGallery

  return (
    <section
      id={section.id}
      aria-label="Artifact gallery"
      className="border-b"
      style={{
        backgroundColor: designSystem.colors.background.lightSection,
        borderColor: designSystem.colors.border.dark
      }}
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <p
          className="mb-2 uppercase tracking-[0.14em]"
          style={{
            color: designSystem.colors.text.dark,
            fontFamily: designSystem.fonts.display,
            fontSize: designSystem.fontSizes.xs
          }}
        >
          {section.eyebrow}
        </p>
        <h2
          className="mb-8"
          style={{
            color: designSystem.colors.text.dark,
            fontFamily: designSystem.fonts.display,
            fontSize: designSystem.fontSizes['3xl']
          }}
        >
          {section.heading}
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {section.images.map((image, index) => (
            <figure
              key={image.src}
              className={`group overflow-hidden border bg-white ${
                index % 5 === 0 ? 'lg:col-span-2' : ''
              }`}
              style={{ borderColor: designSystem.colors.border.dark }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="h-56 w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <figcaption
                className="border-t px-3 py-2"
                style={{
                  borderColor: designSystem.colors.border.dark,
                  color: designSystem.colors.text.dark,
                  fontFamily: designSystem.fonts.body,
                  fontSize: designSystem.fontSizes.sm
                }}
              >
                {image.label}
              </figcaption>
            </figure>
          ))}
        </div>

        <a
          href={section.link.href}
          className="mt-6 inline-flex border px-4 py-2"
          style={{
            borderColor: designSystem.colors.accent.base,
            color: designSystem.colors.text.dark,
            fontFamily: designSystem.fonts.display,
            fontSize: designSystem.fontSizes.sm
          }}
        >
          {section.link.label}
        </a>
      </div>
    </section>
  )
}
