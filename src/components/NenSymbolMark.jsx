// Small static version of the Nen emblem used as the brand mark.
export default function NenSymbolMark({ size = 28 }) {
  const c = 16
  const v = (i, r) => [c + r * Math.cos(((-90 + 60 * i) * Math.PI) / 180), c + r * Math.sin(((-90 + 60 * i) * Math.PI) / 180)]
  const hex = [0, 1, 2, 3, 4, 5].map((i) => v(i, 6)).map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="mark">
      <circle cx={c} cy={c} r="14" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <polygon points={hex} fill="none" stroke="currentColor" strokeWidth="1.5" />
      {[0, 1, 2, 3, 4, 5].map((i) => { const [x1, y1] = v(i, 8.5); const [x2, y2] = v(i, 12); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="1.5" /> })}
      <circle cx={c} cy={c} r="1.6" fill="currentColor" />
    </svg>
  )
}
