import { FormEvent, useState } from 'react'
import { Mail, Phone } from 'lucide-react'
import { designSystem } from '../../lib/designSystem'
import { siteContent } from '../../lib/siteContent'

export function ReadinessIntakePanel() {
  const section = siteContent.conversion
  const brand = siteContent.brand
  const [formData, setFormData] = useState({
    buildings: '',
    floors: '',
    city: '',
    role: '',
    concern: ''
  })

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const subject = encodeURIComponent('Building Readiness Review Request')
    const body = encodeURIComponent(
      `Number of buildings: ${formData.buildings}\nTypical floor count: ${formData.floors}\nCity: ${formData.city}\nRole: ${formData.role}\nMain concern: ${formData.concern}`
    )

    window.location.href = `mailto:${brand.email}?subject=${subject}&body=${body}`
  }

  return (
    <section
      id={section.id}
      aria-label="Readiness intake"
      className="border-b"
      style={{
        backgroundColor: designSystem.colors.background.base,
        borderColor: designSystem.colors.border.subtle
      }}
    >
      <div className="mx-auto grid max-w-5xl gap-6 px-4 py-16 md:grid-cols-3 md:px-6 md:py-24">
        <div
          className="md:col-span-2 border p-5 md:p-7"
          style={{
            borderColor: designSystem.colors.border.subtle,
            backgroundColor: designSystem.colors.background.panel
          }}
        >
          <h2
            className="mb-2"
            style={{
              color: designSystem.colors.text.primary,
              fontFamily: designSystem.fonts.display,
              fontSize: designSystem.fontSizes['3xl']
            }}
          >
            {section.heading}
          </h2>
          <p
            className="mb-6"
            style={{
              color: designSystem.colors.text.muted,
              fontFamily: designSystem.fonts.body,
              fontSize: designSystem.fontSizes.base
            }}
          >
            {section.subcopy}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {section.fields.map((field) => (
              <label key={field.name} className="block">
                <span
                  className="mb-1 block"
                  style={{
                    color: designSystem.colors.text.primary,
                    fontFamily: designSystem.fonts.body,
                    fontSize: designSystem.fontSizes.sm
                  }}
                >
                  {field.label}
                </span>
                {field.type === 'textarea' ? (
                  <textarea
                    required
                    value={formData[field.name as keyof typeof formData]}
                    onChange={(event) =>
                      setFormData((prev) => ({ ...prev, [field.name]: event.target.value }))
                    }
                    placeholder={field.placeholder}
                    rows={4}
                    className="w-full border bg-transparent px-3 py-2 outline-none transition focus:border-[#FF5C47]"
                    style={{
                      borderColor: designSystem.colors.border.strong,
                      color: designSystem.colors.text.primary,
                      fontFamily: designSystem.fonts.body
                    }}
                  />
                ) : (
                  <input
                    required
                    type="text"
                    value={formData[field.name as keyof typeof formData]}
                    onChange={(event) =>
                      setFormData((prev) => ({ ...prev, [field.name]: event.target.value }))
                    }
                    placeholder={field.placeholder}
                    className="w-full border bg-transparent px-3 py-2 outline-none transition focus:border-[#FF5C47]"
                    style={{
                      borderColor: designSystem.colors.border.strong,
                      color: designSystem.colors.text.primary,
                      fontFamily: designSystem.fonts.body
                    }}
                  />
                )}
              </label>
            ))}

            <button
              type="submit"
              className="inline-flex border px-5 py-3 font-semibold"
              style={{
                borderColor: designSystem.colors.accent.base,
                backgroundColor: designSystem.colors.accent.base,
                color: designSystem.colors.text.primary,
                fontFamily: designSystem.fonts.display
              }}
            >
              {section.submitLabel}
            </button>
          </form>

          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
            <a
              href={`mailto:${brand.email}`}
              className="inline-flex items-center gap-2"
              style={{ color: designSystem.colors.text.muted, fontFamily: designSystem.fonts.body }}
            >
              <Mail size={16} color={designSystem.colors.accent.base} />
              {brand.email}
            </a>
            <a
              href={`tel:${brand.phone}`}
              className="inline-flex items-center gap-2"
              style={{ color: designSystem.colors.text.muted, fontFamily: designSystem.fonts.body }}
            >
              <Phone size={16} color={designSystem.colors.accent.base} />
              {brand.phone}
            </a>
          </div>
        </div>

        <aside
          className="border p-5"
          style={{
            borderColor: designSystem.colors.border.subtle,
            backgroundColor: '#101E2D'
          }}
        >
          <h3
            className="mb-3"
            style={{
              color: designSystem.colors.text.primary,
              fontFamily: designSystem.fonts.display,
              fontSize: designSystem.fontSizes.xl
            }}
          >
            {section.expectationTitle}
          </h3>
          <ul className="space-y-3">
            {section.expectationBullets.map((bullet) => (
              <li
                key={bullet}
                className="border-l pl-3"
                style={{
                  borderColor: designSystem.colors.accent.base,
                  color: designSystem.colors.text.muted,
                  fontFamily: designSystem.fonts.body,
                  fontSize: designSystem.fontSizes.sm
                }}
              >
                {bullet}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
