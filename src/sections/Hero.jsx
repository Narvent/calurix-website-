import Orb from '../components/Orb.jsx'
import ImagePlaceholder from '../components/ImagePlaceholder.jsx'
import { PrimaryButton, OutlineButton } from '../components/Button.jsx'
import { PLAY_STORE_URL } from '../config.js'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-canvas">
      <Orb color="mint" size={520} className="-left-32 -top-24" />
      <Orb color="peach" size={460} className="right-[10%] top-12" style={{ animationDelay: '-12s' }} />

      <div className="relative mx-auto grid max-w-content items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-hairline-strong bg-surface-strong px-5 py-2.5 text-sm font-semibold uppercase tracking-[1.4px] text-ink sm:text-base sm:tracking-[1.8px]">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-green" aria-hidden="true"></span>
            Kenya&rsquo;s first AI calorie tracker
          </span>
          <h1 className="display-mega max-w-xl">
            Reach your body goals faster. Just snap a photo.
          </h1>
          <p className="max-w-[540px] text-base text-body">
            Calurix AI looks at your plate (ugali, nyama choma, pilau, anything) and instantly
            calculates your calories, protein, carbs and fat. No searching, no guessing, no giving up.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <PrimaryButton href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
              Download for Android
            </PrimaryButton>
            <OutlineButton onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}>
              See how it works
            </OutlineButton>
          </div>
          <p className="text-sm text-muted">
            Free 3-day trial &middot; Built for Kenyan foods &middot; iOS coming soon
          </p>
        </div>

        <div className="flex justify-center lg:justify-end">
          <ImagePlaceholder
            name="hero-phone.png"
            ratio="9:19"
            label="Phone mockup — food-scan screen"
            alt="Calurix AI app scanning a plate of Kenyan food"
            width={300}
            height={633}
            eager
            className="w-56 rotate-2 rounded-[2rem] shadow-card sm:w-64 lg:w-72"
          />
        </div>
      </div>
    </section>
  )
}
