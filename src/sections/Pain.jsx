import { Hourglass, Globe2, Scale } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'

const PAINS = [
  {
    icon: Hourglass,
    title: 'Logging takes forever.',
    copy:
      'Searching, weighing and typing every ingredient turns one meal into five minutes of data entry. It’s why 4 out of 5 people who start tracking quit.',
  },
  {
    icon: Globe2,
    title: 'Global apps don’t know our food.',
    copy:
      `MyFitnessPal has never heard of mukimo. You end up logging "cornmeal porridge" for ugali and guessing everything else. Your numbers become fiction.`,
  },
  {
    icon: Scale,
    title: 'Portion sizes are a guessing game.',
    copy:
      'One person’s chapati is 150 calories, another’s is 300. Hidden oil alone can double a meal. Eyeballing it quietly wrecks your progress.',
  },
]

export default function Pain() {
  return (
    <section id="why-calurix" className="bg-canvas-soft py-16 lg:py-24">
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <SectionHeading eyebrow="The problem" title="Tracking food shouldn’t feel like a second job." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {PAINS.map(({ icon: Icon, title, copy }) => (
            <article
              key={title}
              className="rounded-2xl border border-hairline bg-surface-card p-6 transition-shadow hover:shadow-card"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-strong">
                <Icon className="h-5 w-5 text-ink" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-xl font-medium text-ink">{title}</h3>
              <p className="mt-2 text-base text-body">{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
