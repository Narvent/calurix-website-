// Eyebrow badge-pill: surface-strong plate, uppercase caption type.
export default function Badge({ children, className = '' }) {
  return (
    <span
      className={`caption-uppercase inline-flex items-center rounded-full bg-surface-strong px-3 py-1.5 text-ink ${className}`}
    >
      {children}
    </span>
  )
}
