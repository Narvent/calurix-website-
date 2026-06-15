const ORB_COLORS = {
  mint: '#a7e5d3',
  peach: '#f4c5a8',
  lavender: '#c8b8e0',
  sky: '#a8c8e8',
}

// Pure-atmosphere pastel orb. Decoration only — never holds content.
export default function Orb({ color = 'mint', size = 420, opacity = 0.55, className = '', style = {} }) {
  return (
    <div
      aria-hidden="true"
      className={`orb ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle at center, ${ORB_COLORS[color]} 0%, transparent 70%)`,
        opacity,
        ...style,
      }}
    />
  )
}
