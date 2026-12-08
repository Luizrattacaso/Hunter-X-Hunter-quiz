import { DIMENSIONS } from '../lib/percentages.js'

// Thin bars with the exact values the user typed. Only provided values are shown.
export default function DimensionMeters({ values, poles }) {
  const rows = DIMENSIONS.map((d, i) => ({ d, v: values[i], pole: poles[i] })).filter((r) => r.v !== null && r.v !== undefined && r.pole)
  if (!rows.length) return null
  return (
    <ul className="meters">
      {rows.map(({ d, v, pole }) => (
        <li className="meter" key={d.key}>
          <div className="meter-head">
            <span className="meter-title">{d.title}</span>
            <span className="meter-value"><strong>{formatPct(v)}</strong> {d.poles[pole]}</span>
          </div>
          <div className="meter-bar" role="img" aria-label={`${d.title}: ${formatPct(v)} ${d.poles[pole]}`}>
            <div className="meter-fill" style={{ width: `${v}%` }} />
            <div className="meter-mid" aria-hidden="true" />
          </div>
        </li>
      ))}
    </ul>
  )
}

const formatPct = (v) => `${String(v).replace('.', ',')}%`
