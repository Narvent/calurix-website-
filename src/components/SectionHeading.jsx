import Badge from './Badge.jsx'

// Eyebrow + display head + optional sub copy, centered by default.
export default function SectionHeading({ eyebrow, title, sub, align = 'center', className = '' }) {
  const alignCls = align === 'center' ? 'items-center text-center' : 'items-start text-left'
  return (
    <div className={`flex flex-col gap-4 ${alignCls} ${className}`}>
      {eyebrow && <Badge>{eyebrow}</Badge>}
      <h2 className="display-lg max-w-2xl">{title}</h2>
      {sub && <p className="max-w-xl text-base text-body">{sub}</p>}
    </div>
  )
}
