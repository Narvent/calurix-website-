import Orb from '../components/Orb.jsx'
import { OutlineButton } from '../components/Button.jsx'
import { PLAY_STORE_URL } from '../config.js'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-canvas">
      <Orb color="mint" size={520} className="-left-32 -top-24" />
      <Orb color="peach" size={460} className="right-[10%] top-12" style={{ animationDelay: '-12s' }} />

      <div className="relative mx-auto grid max-w-content items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
        <div className="flex flex-col items-start gap-6">
          <h1 className="display-mega max-w-xl text-brand-green">
            The weight management tool you have been looking for
          </h1>
          <p className="max-w-xl text-2xl font-light text-ink" style={{ letterSpacing: '-0.3px' }}>
            Reach your body goals faster. Just snap a photo.
          </p>
          <p className="max-w-[520px] text-base text-body">
            Calurix AI looks at your plate — ugali, nyama choma, pilau, anything — and instantly
            calculates your calories, protein, carbs and fat. No searching, no guessing, no giving up.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" aria-label="Get it on Google Play">
              <img
                src="/assets/images/googleplay-badge.jpg"
                alt="Get it on Google Play"
                width={180}
                height={54}
                loading="eager"
                className="h-9 w-auto rounded-lg transition-opacity hover:opacity-80"
              />
            </a>
            <OutlineButton onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}>
              See how it works
            </OutlineButton>
          </div>
          <p className="text-sm text-muted">
            Free 3-day trial &middot; Built for Kenyan foods &middot; iOS coming soon
          </p>
        </div>

        <div className="relative flex items-end justify-center gap-4 lg:justify-end">
          {/* second mockup — slanted left, slightly behind */}
          <div className="relative -mb-4 shrink-0" style={{ transform: 'rotate(-8deg) translateX(12px)', zIndex: 0 }}>
            <img
              src="/assets/images/hero-phone-2.png"
              alt="Calurix AI app results screen"
              loading="eager"
              width={260}
              height={549}
              className="w-44 rounded-[2rem] shadow-card sm:w-52 lg:w-60"
            />
          </div>
          {/* primary mockup — upright, in front */}
          <div className="relative shrink-0" style={{ zIndex: 1 }}>
            <img
              src="/assets/images/hero-phone.png"
              alt="Calurix AI app scanning a plate of Kenyan food"
              loading="eager"
              width={300}
              height={633}
              className="w-52 rounded-[2rem] shadow-card sm:w-60 lg:w-64"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
