import { describe, it, expect } from 'vitest'
import { calculateProfile } from './scoring.js'
import {
  canonicalPercentages, classifyAffinity, hasLatentSpecialization, computeAffinityVisuals, formatPct,
  hexDistance, adjacentKeys, structuralProfile, showcaseProfile, MIN_INTENSITY, NODE_SIZE,
} from './affinity.js'
import { NEN_TYPES } from '../data/nenTypes.js'

const KEYS = NEN_TYPES.map((t) => t.key)
const REGULAR = KEYS.filter((k) => k !== 'especializacao')
const RING = KEYS // hexagon order

describe('hexagon geometry helpers', () => {
  it('distances wrap around the hexagon', () => {
    expect(hexDistance('reforco', 'emissao')).toBe(1)
    expect(hexDistance('reforco', 'transformacao')).toBe(1)
    expect(hexDistance('reforco', 'especializacao')).toBe(3)
    expect(hexDistance('manipulacao', 'manipulacao')).toBe(0)
  })

  it('adjacent categories follow the required layout', () => {
    expect(adjacentKeys('reforco').sort()).toEqual(['emissao', 'transformacao'])
    expect(adjacentKeys('especializacao').sort()).toEqual(['conjuracao', 'manipulacao'])
  })

  it('structural profile peaks at the category itself', () => {
    const p = structuralProfile('manipulacao')
    expect(p.percentages.manipulacao).toBe(100)
    expect(p.percentages.especializacao).toBe(70)
    expect(p.percentages.transformacao).toBe(30)
  })
})

describe('canonicalPercentages (pure layout, no classification)', () => {
  it('primary 100, neighbours 80, two steps 60, opposite 40 for the regular categories', () => {
    const c = canonicalPercentages('reforco')
    expect(c.reforco).toBe(100)
    expect(c.transformacao).toBe(80)
    expect(c.emissao).toBe(80)
    expect(c.conjuracao).toBe(60)
    expect(c.manipulacao).toBe(60)
  })

  it('Especialização is 0% for every primary except itself', () => {
    for (const primary of REGULAR) expect(canonicalPercentages(primary).especializacao, primary).toBe(0)
    expect(canonicalPercentages('especializacao')).toEqual({
      especializacao: 100, conjuracao: 80, manipulacao: 80, transformacao: 60, emissao: 60, reforco: 40,
    })
  })

  it('exposes the latent flag only for Conjuração and Manipulação', () => {
    expect(hasLatentSpecialization('conjuracao')).toBe(true)
    expect(hasLatentSpecialization('manipulacao')).toBe(true)
    expect(hasLatentSpecialization('reforco')).toBe(false)
    expect(hasLatentSpecialization('especializacao')).toBe(false)
  })

  it.each(REGULAR.map((k) => [k]))('topology among regular categories (primary %s)', (primary) => {
    const c = canonicalPercentages(primary)
    for (const near of REGULAR.filter((k) => hexDistance(primary, k) === 1)) {
      for (const far of REGULAR.filter((k) => hexDistance(primary, k) > 1)) {
        expect(c[far]).toBeLessThanOrEqual(c[near])
      }
    }
  })
})

describe('continuous efficiencies (delta)', () => {
  const DELTAS = [0, 0.05, 0.15, 0.25, 0.35, 0.5]

  it.each(KEYS.flatMap((p) => DELTAS.flatMap((d) => [1, -1].map((dir) => [p, d, dir]))))(
    'chain primary ≥ fav ≥ other ≥ step2fav ≥ step2other ≥ opposite (primary %s, delta %s, dir %s)',
    (primary, delta, dir) => {
      const c = canonicalPercentages(primary, { delta, dir })
      const at = (k) => RING[(RING.indexOf(primary) + k + 6) % 6]
      // Especialização is 0 unless it is the primary, so it is left out of the chain then.
      const chain = [0, dir, -dir, 2 * dir, -2 * dir, 3].map(at).filter((k) => k !== 'especializacao' || primary === 'especializacao')
      for (let i = 1; i < chain.length; i++) {
        expect(c[chain[i - 1]], `${chain[i - 1]} vs ${chain[i]}`).toBeGreaterThanOrEqual(c[chain[i]] - 1e-9)
      }
    })

  it('the primary closes at exactly 100 for every delta', () => {
    for (const d of [0, 0.017, 0.123, 0.5]) {
      expect(canonicalPercentages('conjuracao', { delta: d, dir: -1 }).conjuracao).toBe(100)
    }
  })

  it('returns fractional values with one decimal when delta > 0', () => {
    const c = canonicalPercentages('reforco', { delta: 0.3, dir: 1 })
    expect(c.transformacao).not.toBe(Math.round(c.transformacao))
    for (const v of Object.values(c)) expect(Math.round(v * 10)).toBeCloseTo(v * 10, 6)
  })

  it('Especialização stays 0 for a non-primary even when the position is continuous', () => {
    const c = canonicalPercentages('manipulacao', { delta: 0.4, dir: 1 })
    expect(c.especializacao).toBe(0)
  })
})

describe('classifyAffinity', () => {
  const base = (over) => ({ reforco: 0.1, transformacao: 0.1, conjuracao: 0.1, especializacao: 0.1, manipulacao: 0.1, emissao: 0.1, ...over })

  it('pure when the two neighbours tie', () => {
    const a = classifyAffinity(base({ reforco: 1, transformacao: 0.9, emissao: 0.9 }), 'reforco')
    expect(a.mode).toBe('pure')
    expect(a.secondary).toBeNull()
    expect(a.label).toBe('Reforço (Puro)')
  })

  it('leaning when delta is between 0.15 and 0.35', () => {
    const a = classifyAffinity(base({ reforco: 1, transformacao: 0.9, emissao: 0.8 }), 'reforco')
    expect(a.mode).toBe('leaning')
    expect(a.secondary).toBe('transformacao')
    expect(a.label).toBe('Reforço com inclinação para Transformação')
  })

  it('dual when delta is at least 0.35', () => {
    const a = classifyAffinity(base({ reforco: 1, transformacao: 1, emissao: 0 }), 'reforco')
    expect(a.mode).toBe('dual')
    expect(a.delta).toBe(0.5)
    expect(a.label).toBe('Híbrido: Reforço & Transformação')
  })

  it('a primary with one active neighbour uses that neighbour alone', () => {
    const a = classifyAffinity(base({ conjuracao: 1, transformacao: 0.9, especializacao: 0.99 }), 'conjuracao')
    expect(a.mode).not.toBe('pure')
    expect(a.secondary).toBe('transformacao')
    expect(a.dir).toBe(-1)
  })

  it('latent Especialização is flagged only for Conjuração/Manipulação with a small gap', () => {
    expect(classifyAffinity(base({ conjuracao: 0.5, especializacao: 0.45 }), 'conjuracao').hasLatentSpecialization).toBe(true)
    expect(classifyAffinity(base({ conjuracao: 0.5, especializacao: 0.2 }), 'conjuracao').hasLatentSpecialization).toBe(false)
    expect(classifyAffinity(base({ reforco: 0.5, especializacao: 0.49 }), 'reforco').hasLatentSpecialization).toBe(false)
  })

  it('real profiles classify into the three modes', () => {
    expect(calculateProfile('INTJ', 'T').affinityProfile.mode).toBe('pure')
    expect(calculateProfile('ENFJ', 'A').affinityProfile.mode).toBe('leaning')
    expect(calculateProfile('ENFP', 'A').affinityProfile.mode).toBe('dual')
  })
})

describe('formatPct', () => {
  it('uses a decimal comma and hides ",0" for integers', () => {
    expect(formatPct(100)).toBe('100%')
    expect(formatPct(0)).toBe('0%')
    expect(formatPct(89.5)).toBe('89,5%')
  })
})

describe('computeAffinityVisuals', () => {
  it('intensity follows the continuous efficiency', () => {
    const profile = calculateProfile('ENFP', 'A')
    const v = computeAffinityVisuals(profile, true)
    for (const item of v.items) {
      if (item.official === 0) expect(item.intensity).toBe(0)
      else expect(item.intensity).toBeCloseTo(Math.min(1, Math.max(MIN_INTENSITY, item.official / 100)))
    }
  })

  it('a 0% category has intensity 0 (no floor)', () => {
    const v = computeAffinityVisuals(calculateProfile('ENFP', 'T'), false)
    expect(v.byId.especializacao.official).toBe(0)
    expect(v.byId.especializacao.intensity).toBe(0)
    expect(v.byId.especializacao.role).toBe('latent')
    for (const item of v.items) {
      if (item.official > 0) expect(item.intensity).toBeGreaterThanOrEqual(MIN_INTENSITY)
      expect(item.size).toBeGreaterThanOrEqual(NODE_SIZE.min)
      expect(item.size).toBeLessThanOrEqual(NODE_SIZE.max)
    }
  })

  it('the secondary role follows the classification (none for a pure type)', () => {
    const pure = computeAffinityVisuals(calculateProfile('INTJ', 'T'), false)
    expect(pure.items.some((i) => i.role === 'secondary')).toBe(false)
    const leaning = computeAffinityVisuals(calculateProfile('ENFJ', 'A'), true)
    expect(leaning.byId.transformacao.role === 'secondary' || leaning.byId.emissao.role === 'secondary').toBe(true)
  })

  it('nearby list never includes a 0% category and never the primary', () => {
    const profile = calculateProfile('INTJ', 'A')
    const v = computeAffinityVisuals(profile, false)
    expect(v.nearby.every((n) => n.official > 0)).toBe(true)
    expect(v.nearby.find((n) => n.id === profile.primary)).toBeUndefined()
    expect(v.nearby.find((n) => n.id === 'especializacao')).toBeUndefined()
  })

  it('link strength is symmetric and bounded', () => {
    const v = computeAffinityVisuals(calculateProfile('ENFJ', 'T', [62, 71, 38, 55, 70]), true)
    expect(v.link('reforco', 'emissao')).toBeCloseTo(v.link('emissao', 'reforco'))
    expect(v.link('reforco', 'emissao')).toBeLessThanOrEqual(1)
  })

  it('showcase profile (decorative) has no primary and every category at 80%', () => {
    const v = computeAffinityVisuals(showcaseProfile(), false)
    expect(v.primary).toBeNull()
    for (const item of v.items) expect(item.official).toBe(80)
  })
})
