import { describe, it, expect } from 'vitest'
import { calculateProfile } from './scoring.js'
import { hexDistance, MIN_INTENSITY } from './affinity.js'
import { computeAffinityVisuals } from './affinity.js'
import { NEN_TYPES } from '../data/nenTypes.js'
import { MBTI_TYPES } from '../data/mbtiMatrix.js'

const KEYS = NEN_TYPES.map((t) => t.key)
const ALL_32 = MBTI_TYPES.flatMap((t) => ['A', 'T'].map((id) => [t, id]))

// Deterministic grid of percentage sets (including omitted fields and the 50% boundary).
const PCT_GRID = [
  [null, null, null, null, null],
  [100, 100, 100, 100, 100],
  [0, 0, 0, 0, 0],
  [50, 50, 50, 50, 50],
  [62, 71, 38, 55, 70],
  [95, 20, 90, 30, 85],
  [10, 90, 15, 88, 5],
  [null, 80, null, 90, null],
]

// Hexagon topology among the 5 regular categories: a category 2 or 3 steps from the primary never
// exceeds an adjacent regular category. Especialização is checked separately (always 0 unless primary).
const REGULAR = KEYS.filter((k) => k !== 'especializacao')
function assertTopology(profile) {
  const p = profile.primary
  for (const near of REGULAR.filter((k) => hexDistance(p, k) === 1)) {
    for (const far of REGULAR.filter((k) => hexDistance(p, k) > 1)) {
      expect(profile.percentages[far], `${far} (2–3 steps) vs ${near} (adjacent) with primary ${p}`).toBeLessThanOrEqual(profile.percentages[near])
    }
  }
}

describe('calculateProfile: the 32 MBTI × A/T profiles (no percentages)', () => {
  const profiles = ALL_32.map(([t, id]) => calculateProfile(t, id, null))
  const counts = Object.fromEntries(KEYS.map((k) => [k, 0]))
  for (const p of profiles) counts[p.primary]++

  it('every Nen category appears as a primary', () => {
    for (const k of KEYS) expect(counts[k], k).toBeGreaterThan(0)
  })

  it('no category takes more than 30% of the combinations', () => {
    for (const k of KEYS) expect(counts[k] / ALL_32.length, k).toBeLessThanOrEqual(0.3)
  })

  it('especializacao takes between 6% and 16% of the combinations', () => {
    const share = counts.especializacao / ALL_32.length
    expect(share).toBeGreaterThanOrEqual(0.06)
    expect(share).toBeLessThanOrEqual(0.16)
  })

  it('ENFJ-T → emissão, ENFJ-A → reforço (fixed reference points)', () => {
    expect(calculateProfile('ENFJ', 'T').primary).toBe('emissao')
    expect(calculateProfile('ENFJ', 'A').primary).toBe('reforco')
  })
})

describe('calculateProfile: sensitivity to percentages', () => {
  it('percentages alone switch the primary (same four letters and A/T)', () => {
    // Same INTJ-A letters; only the percentages differ.
    const toManipulacao = calculateProfile('INTJ', 'A', [55, 55, 95, 95, 90])
    const toEspecializacao = calculateProfile('INTJ', 'A', [95, 95, 52, 52, 55])
    expect(toManipulacao.primary).toBe('manipulacao')
    expect(toEspecializacao.primary).toBe('especializacao')
  })

  it('the identity side (A/T) changes the primary of INTJ', () => {
    expect(calculateProfile('INTJ', 'A').primary).not.toBe(calculateProfile('INTJ', 'T').primary)
  })

  it('percentages keep the primary at exactly 100 and the classification consistent', () => {
    for (const values of PCT_GRID) {
      const p = calculateProfile('ENFP', 'A', values)
      expect(p.percentages[p.primary]).toBe(100)
      expect(p.affinityProfile.secondary === null).toBe(p.affinityProfile.mode === 'pure')
    }
  })

  it('the identity side is applied from the -A/-T suffix or from the explicit identity argument', () => {
    expect(calculateProfile('INTJ', 'A').vector[4]).toBeGreaterThan(0)
    expect(calculateProfile('INTJ', 'T').vector[4]).toBeLessThan(0)
    expect(calculateProfile('INTJ', null).vector[4]).toBe(0)
  })
})

describe('calculateProfile: sanity of the calibrated prototypes', () => {
  it.each(MBTI_TYPES.filter((t) => t[0] === 'I').flatMap((t) => ['A', 'T'].map((id) => [t, id])))(
    '%s-%s (no percentages) never lands in emissão', (t, id) => {
      expect(calculateProfile(t, id, null).primary).not.toBe('emissao')
    })
})

describe('calculateProfile: hexagon topology invariant', () => {
  it.each(ALL_32.map(([t, id]) => [`${t}-${id}`, t, id]))('%s (no percentages)', (_, t, id) => {
    assertTopology(calculateProfile(t, id, null))
  })

  it.each(ALL_32.flatMap(([t, id]) => PCT_GRID.map((v, i) => [`${t}-${id} #${i}`, t, id, v])))('%s with percentages', (_, t, id, v) => {
    assertTopology(calculateProfile(t, id, v))
  })

  it('Especialização is exactly 0% for every primary other than itself', () => {
    for (const [t, id] of ALL_32) {
      for (const v of PCT_GRID) {
        const p = calculateProfile(t, id, v)
        if (p.primary !== 'especializacao') expect(p.percentages.especializacao, `${t}-${id} primary ${p.primary}`).toBe(0)
      }
    }
  })

  it('the secondary is never a 0% category', () => {
    for (const [t, id] of ALL_32) {
      for (const v of PCT_GRID) {
        const p = calculateProfile(t, id, v)
        expect(p.percentages[p.secondary], `${t}-${id}`).toBeGreaterThan(0)
        expect(p.secondary).not.toBe(p.primary)
      }
    }
  })
})

describe('calculateProfile: output shape', () => {
  it('exposes the psychological and canonical layers', () => {
    const p = calculateProfile('ENFJ', 'T', [62, 71, 38, 55, 70])
    expect(Object.keys(p.psychologicalScores).sort()).toEqual([...KEYS].sort())
    expect(p.canonicalPercentages).toBe(p.percentages)
    expect(p.percentages[p.primary]).toBe(100)
    expect(p.affinityProfile).toHaveProperty('mode')
    expect(p.label).toBe(p.affinityProfile.label)
  })
})

describe('visual sanity (0% efficiency must not light up)', () => {
  it('a 0% category gets intensity 0, not the 0.2 floor', () => {
    const profile = calculateProfile('ENFP', 'T', null) // primary emissão → especialização is 0%
    expect(profile.percentages.especializacao).toBe(0)
    const v = computeAffinityVisuals(profile, false)
    expect(v.byId.especializacao.intensity).toBe(0)
    expect(v.byId.especializacao.intensity).not.toBe(MIN_INTENSITY)
  })

  it('categories with efficiency > 0 keep the minimum intensity floor', () => {
    const profile = calculateProfile('ENFP', 'T', null)
    const v = computeAffinityVisuals(profile, false)
    for (const item of v.items) {
      if (item.official > 0) expect(item.intensity).toBeGreaterThanOrEqual(MIN_INTENSITY)
    }
  })
})
