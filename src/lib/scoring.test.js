import { describe, it, expect } from 'vitest'
import { calculateProfile } from './scoring.js'

describe('calculateProfile', () => {
  it('ENFJ-T → Specialization, then Emission', () => {
    const r = calculateProfile('ENFJ', 'T')
    expect(r.scores.especializacao).toBe(70)
    expect(r.scores.emissao).toBe(60)
    expect(r.primary).toBe('especializacao')
    expect(r.secondary).toBe('emissao')
    expect(r.percentages.especializacao).toBe(100)
    expect(r.percentages.emissao).toBe(86)
  })

  it('ENFJ-A → Emission, then Specialization', () => {
    const r = calculateProfile('ENFJ', 'A')
    expect(r.scores.emissao).toBe(70)
    expect(r.scores.especializacao).toBe(60)
    expect(r.primary).toBe('emissao')
    expect(r.secondary).toBe('especializacao')
  })

  it('ties keep Nen order (INTP without trait)', () => {
    const r = calculateProfile('INTP', null)
    expect(r.primary).toBe('transformacao')
    expect(r.secondary).toBe('manipulacao')
  })

  it('INFP uses the fallback', () => {
    const r = calculateProfile('INFP', null)
    expect(r.usedFallback).toBe(true)
    expect(r.primary).toBe('emissao')
  })

  it('no fallback flag for matrix types', () => {
    expect(calculateProfile('ENFJ', null).usedFallback).toBe(false)
  })
})
