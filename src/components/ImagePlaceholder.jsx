import { useState } from 'react'
import { Image as ImageIcon } from 'lucide-react'

const RATIOS = {
  '9:19': '9 / 19',
  '4:3': '4 / 3',
  '1:1': '1 / 1',
  '3:4': '3 / 4',
  '16:9': '16 / 9',
}

/**
 * Renders /assets/images/<name> when the file exists; otherwise a dashed
 * placeholder block showing the exact filename the owner must supply.
 */
export default function ImagePlaceholder({
  name,
  ratio = '1:1',
  label,
  alt = '',
  className = '',
  imgClassName = '',
  width,
  height,
  eager = false,
}) {
  const [failed, setFailed] = useState(false)
  const aspectRatio = RATIOS[ratio] || ratio.replace(':', ' / ')

  if (!failed) {
    return (
      <img
        src={`/assets/images/${name}`}
        alt={alt || label || name}
        loading={eager ? 'eager' : 'lazy'}
        width={width}
        height={height}
        onError={() => setFailed(true)}
        className={`object-cover ${className} ${imgClassName}`}
        style={{ aspectRatio }}
      />
    )
  }

  return (
    <div
      role="img"
      aria-label={alt || label || `Placeholder for ${name}`}
      className={`flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-hairline-strong bg-surface-strong p-4 text-center ${className}`}
      style={{ aspectRatio }}
    >
      <ImageIcon className="h-6 w-6 text-muted" aria-hidden="true" />
      {label && <span className="text-xs text-muted">{label}</span>}
      <code className="text-[11px] text-muted">assets/images/{name}</code>
    </div>
  )
}
