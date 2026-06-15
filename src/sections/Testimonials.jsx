import SectionHeading from '../components/SectionHeading.jsx'
import ImagePlaceholder from '../components/ImagePlaceholder.jsx'

// PLACEHOLDER quotes — owner must replace with real beta feedback.
// Do not ship invented named reviews.
const TESTIMONIALS = [1, 2, 3, 4].map((n) => ({
  avatar: `testimonial-${n}.jpg`,
  name: `{{TESTIMONIAL_${n}_NAME}}`,
  quote: `{{TESTIMONIAL_${n} — replace with a real quote from a beta user}}`,
}))

export default function Testimonials() {
  return (
    <section className="bg-canvas py-16 lg:py-24">
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <SectionHeading eyebrow="Early access" title="Early users are already seeing it work." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.avatar}
              className="flex flex-col gap-4 rounded-2xl border border-hairline bg-surface-card p-6 transition-shadow hover:shadow-card"
            >
              <blockquote className="text-base text-body">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-auto flex items-center gap-3">
                <ImagePlaceholder
                  name={t.avatar}
                  ratio="1:1"
                  alt=""
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full"
                />
                <span className="text-sm font-medium text-ink">{t.name}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
