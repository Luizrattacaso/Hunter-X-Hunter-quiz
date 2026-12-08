import { NEN_BY_KEY } from '../data/nenTypes.js'
import { nenVars } from '../lib/nenStyle.js'

// Name pill in the category colour. Always carries text (never colour alone).
export default function NenTypeBadge({ nenId, filled = false, children }) {
  const t = NEN_BY_KEY[nenId]
  return (
    <span className={`badge${filled ? ' badge--filled' : ''}`} style={nenVars(nenId)}>
      <span className="badge-dot" aria-hidden="true" />
      {children ?? t.namePt}
    </span>
  )
}
