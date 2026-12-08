import { describe, it, expect } from 'vitest'
import { NEN_TYPES, NEN_BY_REGISTRY } from './nenTypes.js'

const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
}
const contrast = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

describe('Nen category data', () => {
  it('has the six categories in hexagon order', () => {
    expect(NEN_TYPES.map((t) => t.key)).toEqual(['reforco', 'transformacao', 'conjuracao', 'especializacao', 'manipulacao', 'emissao'])
    expect(NEN_BY_REGISTRY.map((t) => t.registry)).toEqual([1, 2, 3, 4, 5, 6])
  })
  it('every category carries the full reference content', () => {
    for (const t of NEN_TYPES) {
      for (const f of ['namePt', 'altPt', 'ability', 'characteristics', 'howItWorks', 'examples', 'color', 'colorAlt', 'accent', 'bg', 'gradient', 'chart']) {
        expect(t[f], `${t.key}.${f}`).toBeTruthy()
      }
      expect(t.water.effect && t.water.meaning).toBeTruthy()
      expect(t.personality.traits.length).toBeGreaterThan(1)
      expect(t.references.length).toBe(2)
      expect(t.applications.length).toBeGreaterThan(2)
    }
  })
  it('colours are unique per category', () => {
    expect(new Set(NEN_TYPES.map((t) => t.color)).size).toBe(6)
  })
  it.each(NEN_TYPES.map((t) => [t.key, t]))('%s: text colours meet WCAG AA on the dark surfaces', (_, t) => {
    for (const surface of ['#101114', '#17191E', '#20232A', t.bg]) {
      expect(contrast(t.color, surface), `${t.key} on ${surface}`).toBeGreaterThanOrEqual(4.5)
      expect(contrast(t.accent, surface)).toBeGreaterThanOrEqual(4.5)
    }
    expect(contrast('#101114', t.color)).toBeGreaterThanOrEqual(4.5) // dark text on filled badges
  })
})
