import SectionHeading from '../components/SectionHeading.jsx'
import Orb from '../components/Orb.jsx'

export default function Founder() {
  return (
    <section className="relative overflow-hidden bg-canvas-soft py-16 lg:py-24">
      <Orb color="peach" size={440} className="-right-24 top-10" opacity={0.4} />
      <div className="relative mx-auto max-w-content px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="mx-auto flex w-full max-w-sm justify-center">
            <img
              src="/assets/images/founder-1.png"
              alt="Churchill, founder of Calurix AI"
              loading="lazy"
              width={320}
              height={427}
              className="w-full rounded-2xl object-cover shadow-card"
            />
          </div>

          <div className="flex flex-col gap-6 pt-8 lg:pt-0">
            <SectionHeading
              eyebrow="Why I built this"
              title="Why I Built Calurix AI"
              align="left"
            />
            <div className="flex flex-col gap-4 text-base text-body">
              <p>
                I started this because I kept seeing the same problem everywhere — people in Kenya genuinely trying to get healthier, and the tools just weren't built for us. Someone managing a health condition, a mother trying to lose weight after years of putting everyone else first, a corporate executive too busy to think about food until 9pm, someone like me trying to bulk up after being skinny my whole life. Different goals, same wall.
              </p>
              <p>
                Every calorie app treats Kenyan food like it doesn't exist, or gets it wrong. You'd search for ugali or sukuma wiki and get nothing. So people gave up logging, which meant they gave up tracking, which meant they gave up on the goal entirely.
              </p>
              <p>
                I built Calurix to close that gap. Not with Kenyan food as an afterthought — with it as the foundation. I've used it on myself every single day, refining it meal by meal until it actually understands what's on a Kenyan plate the way a global app understands a Western one. Snap a photo, get your numbers, stay consistent.
              </p>
              <p>
                This isn't just an app I built. It's the tool I needed and couldn't find — so people trying to lose weight, gain weight, manage a condition, or stay disciplined despite a packed schedule finally have something built for them, not adapted for them.
              </p>
            </div>
            <p className="font-display text-xl text-ink">— Churchill, Founder &amp; CEO</p>
          </div>
        </div>
      </div>
    </section>
  )
}
