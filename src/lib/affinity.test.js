import { describe, it, expect } from 'vitest'
import { calculateProfile } from './scoring.js'
import { polesFor } from './percentages.js'
import {
  dimensionLean, categoryModifiers, computeAffinityVisuals, DIMENSION_WEIGHTS, MAX_SHIFT, MIN_INTENSITY, NODE_SIZE,
} from './affinity.js'
import { NEN_TYPES } from '../data/nenTypes.js'

describe('dimensionLean', () => {
  it('is neutral at 50% or without data', () => {
    expect(dimensionLean(50, 'I', 'E')).toBe(0)
    expect(dimensionLean(null, 'I', 'E')).toBe(0)
    expect(dimensionLean(80, null, 'E')).toBe(0)
  })
  it('flips sign when the user sits on the second pole', () => {
    expect(dimensionLean(100, 'E', 'E')).toBe(1)
    expect(dimensionLean(100, 'I', 'E')).toBe(-1)
    expect(dimensionLean(75, 'I', 'E')).toBe(-0.5)
  })
  it('clamps out-of-range values', () => {
    expect(dimensionLean(500, 'E', 'E')).toBe(1)
  })
})

describe('weights table', () => {
  it('covers every category with one weight per dimension', () => {
    for (const t of NEN_TYPES) {
      expect(DIMENSION_WEIGHTS[t.key]).toHaveLength(5)
      for (const w of DIMENSION_WEIGHTS[t.key]) expect(Math.abs(w)).toBeLessThanOrEqual(1)
    }
  })
})

describe('categoryModifiers', () => {
  it('all zero without percentages', () => {
    const m = categoryModifiers([null, null, null, null, null], ['I', 'N', 'T', 'J', 'A'])
    expect(Object.values(m).every((v) => v === 0)).toBe(true)
  })
  it('stay within [-1, 1]', () => {
    const m = categoryModifiers([100, 100, 100, 100, 100], ['E', 'N', 'T', 'J', 'A'])
    for (const v of Object.values(m)) { expect(v).toBeGreaterThanOrEqual(-1); expect(v).toBeLessThanOrEqual(1) }
  })
  it('a strongly thinking, assertive type leans to Manipulação over Emissão', () => {
    const m = categoryModifiers([null, null, 100, null, 100], ['I', 'N', 'T', 'J', 'A'])
    expect(m.manipulacao).toBeGreaterThan(m.emissao)
  })
})

describe('computeAffinityVisuals', () => {
  const profile = calculateProfile('ENFJ', 'T')

  it('without percentages equals the official profile (default view)', () => {
    const v = computeAffinityVisuals(profile, null, null)
    expect(v.active).toBe(false)
    for (const item of v.items) {
      expect(item.modifier).toBe(0)
      expect(item.intensity).toBeCloseTo(Math.max(MIN_INTENSITY, item.official / 100))
    }
    expect(v.nearby.map((n) => n.id)[0]).toBe(profile.secondary)
    expect(v.nearby).toHaveLength(5)
  })

  it('all-null values are treated as no percentages', () => {
    expect(computeAffinityVisuals(profile, [null, null, null, null, null], polesFor('ENFJ', 'T')).active).toBe(false)
  })

  it('never changes the official primary and always excludes it from nearby', () => {
    const poles = polesFor('ENFJ', 'T')
    for (const values of [[100, 100, 0, 0, 100], [0, 0, 100, 100, 0], [62, 71, 38, 55, 70]]) {
      const v = computeAffinityVisuals(profile, values, poles)
      expect(v.primary).toBe(profile.primary)
      expect(v.nearby.find((n) => n.id === profile.primary)).toBeUndefined()
      expect(v.byId[profile.primary].isPrimary).toBe(true)
    }
  })

  it('percentages change intensity, size and glow but within the allowed ranges', () => {
    const poles = polesFor('ENFJ', 'T')
    const plain = computeAffinityVisuals(profile, null, null)
    const shaped = computeAffinityVisuals(profile, [90, 90, 10, 10, 90], poles)
    expect(shaped.active).toBe(true)
    expect(shaped.items.some((i, k) => i.intensity !== plain.items[k].intensity)).toBe(true)
    for (const i of shaped.items) {
      expect(i.intensity).toBeGreaterThanOrEqual(MIN_INTENSITY)
      expect(i.intensity).toBeLessThanOrEqual(1)
      expect(i.size).toBeGreaterThanOrEqual(NODE_SIZE.min)
      expect(i.size).toBeLessThanOrEqual(NODE_SIZE.max)
      const base = i.official / 100
      expect(i.intensity).toBeLessThanOrEqual(Math.max(MIN_INTENSITY, base * (1 + MAX_SHIFT)) + 1e-9)
    }
  })

  it('link strength is symmetric and bounded', () => {
    const v = computeAffinityVisuals(profile, [62, 71, 38, 55, 70], polesFor('ENFJ', 'T'))
    expect(v.link('reforco', 'emissao')).toBeCloseTo(v.link('emissao', 'reforco'))
    expect(v.link('reforco', 'emissao')).toBeLessThanOrEqual(1)
  })
})

import { hexDistance, adjacentKeys, structuralProfile } from './affinity.js'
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
    expect(p.primary).toBe('manipulacao')
    expect(p.percentages.manipulacao).toBe(100)
    expect(p.percentages.especializacao).toBe(70)
    expect(p.percentages.transformacao).toBe(30)
  })
})
