import { nenVars } from '../lib/nenStyle.js'

// Soft aura glow behind a section. Decorative; pulse is disabled with reduced motion.
// Without nenId it uses the six-colour conic identity of the system.
export default function AuraEffect({ nenId = null, strength = 1 }) {
  return (
    <div
      className={`aura${nenId ? '' : ' aura--system'}`}
      style={{ ...(nenId ? nenVars(nenId) : {}), '--aura-strength': strength }}
      aria-hidden="true"
    />
  )
}
