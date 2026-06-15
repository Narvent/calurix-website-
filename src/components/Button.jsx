// Brand buttons: ink pill primary, hairline outline secondary. Only CTA colors.
// Pass `href` to render as an <a> link instead of a <button>.
export function PrimaryButton({ children, className = '', href, ...props }) {
  const cls = `inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-primary-active active:bg-primary-active ${className}`
  if (href) return <a href={href} className={cls} {...props}>{children}</a>
  return <button className={cls} {...props}>{children}</button>
}

export function OutlineButton({ children, className = '', href, ...props }) {
  const cls = `inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-hairline-strong bg-transparent px-5 py-2.5 text-[15px] font-medium text-ink transition-colors hover:bg-surface-strong ${className}`
  if (href) return <a href={href} className={cls} {...props}>{children}</a>
  return <button className={cls} {...props}>{children}</button>
}
