import { useState } from 'react'
import { Check, Minus } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import { PrimaryButton, OutlineButton } from '../components/Button.jsx'
import { PRICING, PLAN_FEATURES, PLAY_STORE_URL } from '../config.js'

function formatPrice(plan, currency) {
  if (currency === 'KES') return `KES ${plan.kes.toLocaleString()}`
  return `$${plan.usd}`
}

export default function Pricing() {
  const [currency, setCurrency] = useState('KES')
  const plans = [PRICING.weekly, PRICING.monthly, PRICING.yearly]

  return (
    <section id="pricing" className="bg-canvas-soft py-16 lg:py-24">
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <SectionHeading
          eyebrow="Pricing"
          title="One app. Three ways to pay."
          sub="Every plan gives you the whole app. The plans differ in how much you can scan, log and ask each day. Try it free for 3 days on Monthly or Yearly. Cancel anytime."
        />

        {/* Currency toggle */}
        <div className="mt-8 flex justify-center">
          <div className="inline-flex rounded-full border border-hairline-strong bg-surface-card p-1" role="group" aria-label="Currency">
            {['KES', 'USD'].map((c) => (
              <button
                key={c}
                onClick={() => setCurrency(c)}
                aria-pressed={currency === c}
                className={`min-h-[44px] rounded-full px-5 text-sm font-medium transition-colors ${
                  currency === c ? 'bg-primary text-white' : 'text-body hover:text-ink'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Plan cards */}
        <div className="mt-10 grid gap-4 lg:grid-cols-3 lg:gap-6">
          {plans.map((plan) => {
            const featured = plan.featured
            return (
              <article
                key={plan.name}
                className={`flex flex-col rounded-2xl border p-8 ${
                  featured
                    ? 'border-ink bg-ink text-white'
                    : 'border-hairline bg-surface-card transition-shadow hover:shadow-card'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className={`text-xl font-medium ${featured ? 'text-white' : 'text-ink'}`}>
                    {plan.name}
                  </h3>
                  {plan.badge && (
                    <span
                      className={`caption-uppercase rounded-full px-3 py-1 ${
                        featured ? 'bg-white/15 text-white' : 'bg-surface-strong text-ink'
                      }`}
                    >
                      {plan.badge}
                    </span>
                  )}
                </div>

                <p className={`mt-1.5 text-sm ${featured ? 'text-white/70' : 'text-muted'}`}>
                  {plan.desc}
                </p>

                <p className="mt-5 flex items-baseline gap-1.5">
                  <span className={`font-display text-4xl ${featured ? 'text-white' : 'text-ink'}`}>
                    {formatPrice(plan, currency)}
                  </span>
                  <span className={`text-sm ${featured ? 'text-white/70' : 'text-muted'}`}>
                    {plan.period}
                  </span>
                </p>

                <p className={`mt-2 min-h-[20px] text-sm ${featured ? 'text-white/70' : 'text-muted'}`}>
                  {plan.note
                    ? currency === 'USD' && plan.noteUsd
                      ? plan.noteUsd
                      : plan.note
                    : ' '}
                </p>

                <p
                  className={`mt-4 w-fit rounded-full px-3 py-1 text-xs font-semibold ${
                    featured
                      ? 'bg-white/15 text-white'
                      : 'bg-surface-strong text-ink'
                  }`}
                >
                  {plan.trial ?? 'No trial — pay as you go'}
                </p>

                <ul className={`mt-5 flex flex-col gap-2 text-sm ${featured ? 'text-white/80' : 'text-body'}`}>
                  {plan.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <Check className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${featured ? 'text-white/60' : 'text-brand-green'}`} aria-hidden="true" />
                      {h}
                    </li>
                  ))}
                  {plan.excludes.map((h) => (
                    <li
                      key={h}
                      className={`flex items-start gap-2 ${featured ? 'text-white/50' : 'text-muted'}`}
                    >
                      <Minus className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  {featured ? (
                    <a
                      href={PLAY_STORE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-white px-5 py-2.5 text-[15px] font-medium text-ink transition-colors hover:bg-surface-strong"
                    >
                      Start free trial
                    </a>
                  ) : plan.trial ? (
                    <PrimaryButton
                      className="w-full"
                      href={PLAY_STORE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Start free trial
                    </PrimaryButton>
                  ) : (
                    <OutlineButton
                      className="w-full"
                      href={PLAY_STORE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Get started
                    </OutlineButton>
                  )}
                </div>
              </article>
            )
          })}
        </div>

        {/* Full feature list */}
        <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-hairline bg-surface-card p-8">
          <h3 className="display-sm text-center">Every plan includes</h3>
          <p className="mt-2 text-center text-sm text-muted">
            No plan is a stripped-down version. Daily scan, voice and coach limits are what change
            between them.
          </p>
          <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {PLAN_FEATURES.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-base text-body">
                <Check className="mt-1 h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-8 text-center text-sm text-muted">
          Billed securely through Google Play. Cancel anytime in your Google Play subscriptions.
        </p>
      </div>
    </section>
  )
}
