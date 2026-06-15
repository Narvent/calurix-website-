import SectionHeading from '../components/SectionHeading.jsx'
import Orb from '../components/Orb.jsx'
import ImagePlaceholder from '../components/ImagePlaceholder.jsx'

export default function Founder() {
  return (
    <section className="relative overflow-hidden bg-canvas-soft py-16 lg:py-24">
      <Orb color="peach" size={440} className="-right-24 top-10" opacity={0.4} />
      <div className="relative mx-auto max-w-content px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative mx-auto flex w-full max-w-md justify-center">
            <ImagePlaceholder
              name="founder-1.jpg"
              ratio="3:4"
              label="Founder photo 1"
              alt="Churchill, founder of Calurix AI"
              width={280}
              height={373}
              className="w-3/5 rounded-2xl shadow-card"
            />
            <ImagePlaceholder
              name="founder-2.jpg"
              ratio="3:4"
              label="Founder photo 2"
              alt="Churchill training"
              width={220}
              height={293}
              className="absolute -bottom-8 right-0 w-2/5 rounded-2xl border-4 border-canvas-soft shadow-card"
            />
          </div>

          <div className="flex flex-col gap-6 pt-8 lg:pt-0">
            <SectionHeading
              eyebrow="Why we built this"
              title="Built in Kenya. Held to a world standard."
              align="left"
            />
            {/* {{FOUNDER_PARAGRAPH}} — placeholder copy below; owner to replace with own words (60–90 words) */}
            <p className="max-w-xl text-base text-body">
              {'{{FOUNDER_PARAGRAPH — replace with your own words, 60–90 words: your physique journey through tracking, the frustration that no serious tool existed for Kenyan food, and the commitment to international-quality software made at home.}}'}
            </p>
            <p className="font-display text-xl text-ink">— Churchill, Founder</p>
          </div>
        </div>
      </div>
    </section>
  )
}
