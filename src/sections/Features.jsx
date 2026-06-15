import { useState } from 'react'
import { Camera, ScanBarcode, MessageSquareText, Droplets, Trophy, LineChart } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'

const FEATURES = [
  {
    icon: Camera,
    asset: 'camera.jpg',
    title: 'Photo scanning',
    copy: 'One photo logs the whole plate — calories, protein, carbs and fat.',
  },
  {
    icon: ScanBarcode,
    asset: 'barcode-scan.png',
    title: 'Barcode scanner',
    copy: 'Scan any supermarket snack and get its numbers instantly.',
  },
  {
    icon: MessageSquareText,
    asset: 'food-scanning.jpg',
    title: 'Describe your meal',
    copy: 'Just type ‘pilau na kachumbari’ and it’s logged — no menus, no forms.',
  },
  {
    icon: Droplets,
    asset: 'water.jpg',
    title: 'Hydration & weight tracking',
    copy: 'Log water and weigh-ins in two taps and watch the trend, not the noise.',
  },
  {
    icon: Trophy,
    asset: 'streaks-and-badges.jpg',
    title: 'Streaks and milestones',
    copy: 'Daily streaks and badges keep you showing up long enough to see results.',
  },
  {
    icon: LineChart,
    asset: 'progress.jpg',
    title: 'Progress dashboard',
    copy: 'Your week at a glance — so you always know what’s working.',
  },
]

// Real icon from public/assets/icons/ with lucide fallback if the file is missing.
function IconPlate({ asset, Fallback, title }) {
  const [failed, setFailed] = useState(false)
  return (
    <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-surface-strong">
      {asset && !failed ? (
        <img
          src={`/assets/icons/${asset}`}
          alt=""
          aria-hidden="true"
          width={40}
          height={40}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <Fallback className="h-5 w-5 text-ink" aria-hidden="true" />
      )}
    </span>
  )
}

export default function Features() {
  return (
    <section className="bg-canvas py-16 lg:py-24">
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <SectionHeading eyebrow="Features" title="Everything you need. Nothing you’ll ignore." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {FEATURES.map(({ icon, asset, title, copy }) => (
            <article
              key={title}
              className="rounded-2xl border border-hairline bg-surface-card p-6 transition-shadow hover:shadow-card"
            >
              <IconPlate asset={asset} Fallback={icon} title={title} />
              <h3 className="mt-4 text-xl font-medium text-ink">{title}</h3>
              <p className="mt-2 text-base text-body">{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
