import ImagePlaceholder from '../components/ImagePlaceholder.jsx'
import { CONTACT_EMAIL, TIKTOK_URL } from '../config.js'

const PRODUCT_LINKS = [
  { href: '#why-calurix', label: 'Why Calurix' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#kenyan-foods', label: 'Kenyan foods' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
  { href: '/blog/', label: 'Blog' },
]

export default function Footer() {
  return (
    <footer className="border-t border-hairline bg-canvas">
      <div className="mx-auto grid max-w-content gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:py-16">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <ImagePlaceholder
              name="mascot.png"
              ratio="1:1"
              alt="Calurix AI mascot"
              width={28}
              height={28}
              className="h-7 w-7 rounded-full"
            />
            <span className="text-base font-semibold text-ink">Calurix AI</span>
          </div>
          <p className="max-w-xs text-[15px] text-body">
            The first AI calorie tracker in Kenya built on official Kenyan nutrition data. Snap a
            photo, hit your goals.
          </p>
        </div>

        <nav aria-label="Product">
          <h3 className="caption-uppercase text-muted">Product</h3>
          <ul className="mt-4 flex flex-col gap-2.5">
            {PRODUCT_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-[15px] text-body transition-colors hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h3 className="caption-uppercase text-muted">Company</h3>
          <ul className="mt-4 flex flex-col gap-2.5">
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-[15px] text-body transition-colors hover:text-ink">
                Contact
              </a>
            </li>
            <li>
              <a href={TIKTOK_URL} className="text-[15px] text-body transition-colors hover:text-ink">
                TikTok
              </a>
            </li>
          </ul>
        </nav>

        <nav aria-label="Legal">
          <h3 className="caption-uppercase text-muted">Legal</h3>
          <ul className="mt-4 flex flex-col gap-2.5">
            <li>
              <a href="/privacy/" className="text-[15px] text-body transition-colors hover:text-ink">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="/terms/" className="text-[15px] text-body transition-colors hover:text-ink">
                Terms of Use
              </a>
            </li>
            <li>
              <a href="/delete-account/" className="text-[15px] text-body transition-colors hover:text-ink">
                Delete Account
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-hairline">
        <p className="mx-auto max-w-content px-4 py-6 text-sm text-muted sm:px-6">
          © 2026 Calurix AI. Made in Kenya 🇰🇪
        </p>
      </div>
    </footer>
  )
}
