import { Camera, Sparkles, CheckCircle2 } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import Orb from '../components/Orb.jsx'
import ImagePlaceholder from '../components/ImagePlaceholder.jsx'

const STEPS = [
  {
    n: '1',
    icon: Camera,
    title: 'Snap a photo',
    copy: 'Point your camera at the plate — home-cooked, hotel, or kibandaski.',
    image: { name: 'scan-demo.jpg', ratio: '734:461', width: 734, height: 461, label: 'Snapping a photo of a plate' },
  },
  {
    n: '2',
    icon: Sparkles,
    title: 'AI identifies your meal & portions',
    copy: 'It recognises the dishes on your plate and estimates how much of each you’re having.',
    caption: 'Trained on Kenyan dishes using the official Kenya Food Composition Tables.',
    image: { name: 'ai-identifies.jpg', ratio: '900:491', width: 900, height: 491, label: 'Calurix AI identifying a Kenyan meal' },
  },
  {
    n: '3',
    icon: CheckCircle2,
    title: 'Calories + macros logged in seconds',
    copy: 'Your calories, protein, carbs and fat land in your day automatically.',
    image: { name: 'app-results.jpg', ratio: '480:724', width: 480, height: 724, label: 'Calurix AI results screen', portrait: true },
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative overflow-hidden bg-canvas py-16 lg:py-24">
      <Orb color="lavender" size={480} className="left-1/2 top-0 -translate-x-1/2" opacity={0.4} />
      <div className="relative mx-auto max-w-content px-4 sm:px-6">
        <SectionHeading eyebrow="The fix" title="Snap. We calculate. You progress." />
        <div className="mt-12 grid gap-4 lg:grid-cols-3 lg:gap-6">
          {STEPS.map(({ n, icon: Icon, title, copy, caption, image }) => (
            <article
              key={n}
              className="flex flex-col rounded-2xl border border-hairline bg-surface-card p-6 transition-shadow hover:shadow-card"
            >
              <div className="flex items-center gap-3">
                <span className="font-display text-4xl text-muted">{n}</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-strong">
                  <Icon className="h-5 w-5 text-ink" aria-hidden="true" />
                </span>
              </div>
              <h3 className="mt-4 text-xl font-medium text-ink">{title}</h3>
              <p className="mt-2 text-base text-body">{copy}</p>
              {caption && <p className="mt-3 text-sm text-muted">{caption}</p>}
              {image && (
                <ImagePlaceholder
                  name={image.name}
                  ratio={image.ratio}
                  label={image.label}
                  alt={image.label}
                  width={image.width}
                  height={image.height}
                  className={`mt-auto pt-5 w-full rounded-xl ${image.portrait ? 'mx-auto max-w-[200px]' : ''}`}
                />
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
