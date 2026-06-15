import { Flame } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import ImagePlaceholder from '../components/ImagePlaceholder.jsx'

// Approximate kcal per typical serving (Kenya Food Composition Tables–based estimates).
const FOODS = [
  { name: 'Ugali', file: 'food-ugali.jpg', kcal: 220, serving: 'per serving (200g)' },
  { name: 'Nyama Choma', file: 'food-nyamachoma.jpg', kcal: 260, serving: 'per 100g' },
  { name: 'Pilau', file: 'food-pilau.jpg', kcal: 360, serving: 'per plate' },
  { name: 'Chapati', file: 'food-chapati.jpg', kcal: 240, serving: 'per piece' },
  { name: 'Mandazi', file: 'food-mandazi.jpg', kcal: 180, serving: 'per piece' },
  { name: 'Sukuma Wiki', file: 'food-sukumawiki.jpg', kcal: 60, serving: 'per cup' },
]

export default function KenyanFoods() {
  return (
    <section id="kenyan-foods" className="bg-canvas-soft py-16 lg:py-24">
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <SectionHeading
          eyebrow="Made for our plates"
          title="From ugali to nyama choma — we already know it."
        />
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-6">
          {FOODS.map((f) => (
            <article
              key={f.name}
              className="overflow-hidden rounded-2xl border border-hairline bg-surface-card transition-shadow hover:shadow-card"
            >
              <ImagePlaceholder
                name={f.file}
                ratio="1:1"
                label={f.name}
                alt={`${f.name} — Kenyan dish`}
                width={400}
                height={400}
                className="w-full"
              />
              <div className="flex flex-col gap-2 p-4">
                <h3 className="text-base font-medium text-ink sm:text-lg">{f.name}</h3>
                {/* App-style result chip — macro color allowed inside chips only */}
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-surface-strong px-2.5 py-1 text-xs font-semibold text-ink">
                  <Flame className="h-3.5 w-3.5 text-[#FF6B35]" aria-hidden="true" />
                  {f.kcal} kcal
                  <span className="font-normal text-muted">{f.serving}</span>
                </span>
              </div>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-xl text-center text-base text-body">
          Plus international foods, packaged snacks and barcode scanning for everything in the
          supermarket.
        </p>
      </div>
    </section>
  )
}
