import SectionHeading from '../components/SectionHeading.jsx'

const REVIEWS = [
  { file: 'testimonial-natasha.png', name: 'Natasha Nyambura' },
  { file: 'testimonial-benard.png',  name: 'Benard Kioko'     },
  { file: 'testimonial-sheila.png',  name: 'Sheila Waweru'    },
]

export default function Testimonials() {
  return (
    <section className="bg-canvas py-16 lg:py-24">
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <SectionHeading eyebrow="Early access" title="Early users are already seeing it work." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r) => (
            <figure
              key={r.file}
              className="overflow-hidden rounded-2xl border border-hairline bg-surface-card shadow-sm transition-shadow hover:shadow-card"
            >
              <img
                src={`/assets/images/${r.file}`}
                alt={`Review by ${r.name}`}
                loading="lazy"
                className="w-full object-cover"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
