import Orb from '../components/Orb.jsx'
import { PLAY_STORE_URL } from '../config.js'

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-canvas py-16 lg:py-24">
      <Orb color="mint" size={380} opacity={0.3} className="-left-20 top-0" />
      <Orb color="peach" size={360} opacity={0.3} className="right-[5%] top-8" style={{ animationDelay: '-6s' }} />
      <Orb color="lavender" size={340} opacity={0.3} className="left-[30%] bottom-0" style={{ animationDelay: '-14s' }} />
      <Orb color="sky" size={320} opacity={0.3} className="right-[25%] -bottom-16" style={{ animationDelay: '-20s' }} />

      <div className="relative mx-auto flex max-w-content flex-col items-center gap-8 px-4 text-center sm:px-6">
        <h2 className="display-lg max-w-2xl">Your body goals are one photo away.</h2>
        <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" aria-label="Get it on Google Play">
          <img
            src="/assets/images/googleplay-badge.jpg"
            alt="Get it on Google Play"
            width={200}
            height={60}
            loading="lazy"
            className="h-14 w-auto rounded-xl transition-opacity hover:opacity-80"
          />
        </a>
        <p className="text-sm text-muted">Free to download &middot; Android today, iOS soon.</p>
      </div>
    </section>
  )
}
