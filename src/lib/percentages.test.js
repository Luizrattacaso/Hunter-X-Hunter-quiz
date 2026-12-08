import { describe, it, expect } from 'vitest'
import { parsePercent, validateAll, polesFor, encodeValues, decodeValues, hasAnyValue } from './percentages.js'

describe('parsePercent', () => {
  it.each([['62', 62], ['62%', 62], [' 71 ', 71], ['38,5', 38.5], ['0', 0], ['100', 100]])('accepts %j', (raw, v) => {
    expect(parsePercent(raw)).toEqual({ ok: true, value: v })
  })
  it.each([[''], ['   '], [null], [undefined]])('empty %j is skipped', (raw) => {
    expect(parsePercent(raw)).toEqual({ ok: true, value: null })
  })
  it.each([['101'], ['-5'], ['abc'], ['12x'], ['1e2'], ['50.']])('rejects %j with a message', (raw) => {
    const r = parsePercent(raw)
    expect(r.ok).toBe(false)
    expect(r.error).toMatch(/\w/)
  })
  it('distinguishes range from format errors', () => {
    expect(parsePercent('150').error).toMatch(/entre 0 e 100/)
    expect(parsePercent('foo').error).toMatch(/números/)
  })
})

describe('validateAll', () => {
  it('collects per-field errors and keeps valid values', () => {
    const r = validateAll(['62', '200', '', 'x', '70'])
    expect(r.valid).toBe(false)
    expect(r.values).toEqual([62, null, null, null, 70])
    expect(r.errors[1]).toBeTruthy()
    expect(r.errors[3]).toBeTruthy()
    expect(r.errors[0]).toBeNull()
  })
  it('all empty is valid and skipped', () => {
    const r = validateAll([])
    expect(r.valid).toBe(true)
    expect(hasAnyValue(r.values)).toBe(false)
  })
})

describe('polesFor', () => {
  it('reads poles from the MBTI letters and the identity', () => {
    expect(polesFor('INTJ', 'A')).toEqual(['I', 'N', 'T', 'J', 'A'])
    expect(polesFor('ESFP', 'T')).toEqual(['E', 'S', 'F', 'P', 'T'])
  })
  it('uses the chosen identity pole when the type has none', () => {
    expect(polesFor('INTJ', null)[4]).toBeNull()
    expect(polesFor('INTJ', null, 'T')[4]).toBe('T')
  })
})

describe('URL serialisation', () => {
  it('round-trips with gaps', () => {
    const values = [62, 71, null, 55, 70]
    expect(encodeValues(values)).toBe('62,71,,55,70')
    expect(decodeValues('62,71,,55,70')).toEqual(values)
  })
  it('ignores garbage', () => {
    expect(decodeValues('999,abc,,,')).toEqual([null, null, null, null, null])
    expect(decodeValues(null)).toEqual([null, null, null, null, null])
  })
})
