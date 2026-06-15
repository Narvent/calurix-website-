import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import ImagePlaceholder from './ImagePlaceholder.jsx'
import { PrimaryButton } from './Button.jsx'
import { PLAY_STORE_URL } from '../config.js'

// Mobile-only bar that slides in after the user scrolls past the hero.
export default function StickyDownloadBar() {
  const [visible, setVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById('top')
      const threshold = hero ? hero.offsetHeight : 600
      setVisible(window.scrollY > threshold)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (dismissed || !visible) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-hairline bg-surface-card px-4 py-3 md:hidden">
      <ImagePlaceholder
        name="mascot.png"
        ratio="1:1"
        alt=""
        width={24}
        height={24}
        className="h-6 w-6 shrink-0 rounded-full"
      />
      <p className="min-w-0 flex-1 truncate text-sm font-medium text-ink">
        Calurix AI — track with a photo
      </p>
      <PrimaryButton
        className="!min-h-[40px] !px-4 !py-2"
        href={PLAY_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        Get app
      </PrimaryButton>
      <button
        onClick={() => setDismissed(true)}
        aria-label="Dismiss download bar"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted hover:text-ink"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  )
}
