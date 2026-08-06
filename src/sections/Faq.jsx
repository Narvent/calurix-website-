import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'

const FAQS = [
  {
    q: 'How accurate is the photo scanning?',
    a: 'Very good, and getting better. The AI identifies your dishes and estimates portions, then calculates nutrition from official Kenyan food data. Estimates improve further when you confirm or adjust the portion size after a scan, which takes one tap. No tracker is perfect to the gram, but consistent estimates beat guessing every time. Consistency is what makes a weight loss app actually deliver results.',
  },
  {
    q: 'Does it work with mixed Kenyan dishes?',
    a: 'Yes. Calurix AI was built around real Kenyan plates — ugali na sukuma, pilau, mukimo, githeri, nyama choma and more. It recognises multiple foods on one plate and logs each one separately, so a mixed plate doesn’t confuse it.',
  },
  {
    q: 'Do I need internet?',
    a: 'You need a connection for photo scans, since the analysis happens securely in the cloud. Browsing your history, logged meals and progress works offline, and the app is light on data — scans are compressed before upload.',
  },
  {
    q: 'How do I pay for a subscription?',
    a: 'Through Google Play, using whatever payment method you already have set up on your Google account. Your subscription lives in Google Play, so you can see it, change plan or cancel any time under Payments and subscriptions — cancelling stops the next renewal and you keep access until the period you paid for ends.',
  },
  {
    q: 'Is my data private?',
    a: 'Yes. Your food logs, weight and progress photos belong to you alone. We never sell your data, and photos you scan are used only to calculate your meal. You can delete your account and data at any time from inside the app.',
  },
  {
    q: 'When is iOS coming?',
    a: `Android is first because that’s where most of our users are. iOS is on the roadmap — download the Android app today and iOS support will be added to your account the moment it ships.`,
  },
]

function FaqItem({ q, a, open, onToggle }) {
  return (
    <div className="border-b border-hairline">
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="flex min-h-[44px] w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="text-base font-medium text-ink sm:text-lg">{q}</span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-muted transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      {open && <p className="pb-5 pr-9 text-base text-body">{a}</p>}
    </div>
  )
}

export default function Faq() {
  const [openIdx, setOpenIdx] = useState(0)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <section id="faq" className="bg-canvas py-16 lg:py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading eyebrow="FAQ" title="Questions, answered." />
        <div className="mt-10">
          {FAQS.map((f, i) => (
            <FaqItem
              key={f.q}
              {...f}
              open={openIdx === i}
              onToggle={() => setOpenIdx(openIdx === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
