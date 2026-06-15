import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { PrimaryButton } from '../components/Button.jsx'
import ImagePlaceholder from '../components/ImagePlaceholder.jsx'
import { PLAY_STORE_URL } from '../config.js'

const LINKS = [
  { href: '#why-calurix', label: 'Why Calurix' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#kenyan-foods', label: 'Kenyan foods' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
  { href: '/blog/', label: 'Blog' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/95 backdrop-blur-sm">
      <nav className="mx-auto flex h-16 max-w-content items-center justify-between px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2">
          <ImagePlaceholder
            name="mascot.png"
            ratio="1:1"
            alt="Calurix AI mascot"
            width={28}
            height={28}
            eager
            className="h-7 w-7 rounded-full"
          />
          <span className="text-base font-semibold text-ink">Calurix AI</span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-[15px] font-medium text-body transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <PrimaryButton href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
            Get the app
          </PrimaryButton>
        </div>

        <button
          className="flex h-11 w-11 items-center justify-center rounded-full text-ink md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-hairline bg-canvas px-4 pb-6 pt-2 md:hidden">
          <ul className="flex flex-col">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base font-medium text-body transition-colors hover:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <PrimaryButton
            className="mt-3 w-full"
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            Get the app
          </PrimaryButton>
        </div>
      )}
    </header>
  )
}
