import { NEN_BY_KEY } from '../data/nenTypes.js'

// CSS custom properties for a category. Spread on a wrapper so every child shares the identity.
export function nenVars(key) {
  const t = NEN_BY_KEY[key]
  if (!t) return {}
  return {
    '--nen': t.color,
    '--nen-2': t.colorAlt,
    '--nen-accent': t.accent,
    '--nen-bg': t.bg,
    '--nen-grad': t.gradient,
  }
}
