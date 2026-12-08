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

import { toAxisVector, OMITTED_MAGNITUDE } from './percentages.js'
describe('toAxisVector (5-axis user vector)', () => {
  it('maps letters to signs on E, N, T, J, A', () => {
    expect(toAxisVector('ENFJ', 'T', null)).toEqual([OMITTED_MAGNITUDE, OMITTED_MAGNITUDE, -OMITTED_MAGNITUDE, OMITTED_MAGNITUDE, -OMITTED_MAGNITUDE].map((x) => x))
    expect(toAxisVector('ISFP', 'A', null)[4]).toBeCloseTo(OMITTED_MAGNITUDE)
  })
  it('maps 50% to 0 and 100% on the chosen pole to ±1', () => {
    expect(toAxisVector('INTJ', 'A', [50, 50, 50, 50, 50])).toEqual([0, 0, 0, 0, 0])
    // INTJ's second letter is N (first pole), so 100% on it is +1.
    expect(toAxisVector('INTJ', 'A', [null, 100, null, null, null])[1]).toBeCloseTo(1)
    expect(toAxisVector('ENTJ', 'A', [100, null, null, null, null])[0]).toBeCloseTo(1)
  })
  it('inverts the sign when the user types a value below 50%', () => {
    // E at 30% means the user is more I than E: the energy axis points to I (negative).
    expect(toAxisVector('ENTJ', 'A', [30, null, null, null, null])[0]).toBeCloseTo(-0.4)
  })
  it('omitted values use the 70% magnitude; identity missing gives 0', () => {
    expect(toAxisVector('INTJ', null, null)[4]).toBe(0)
    expect(toAxisVector('INTJ', null, [null, null, null, null, null])).toEqual([-0.4, 0.4, 0.4, 0.4, 0])
  })
  it('clamps out-of-range values', () => {
    expect(toAxisVector('ENTJ', 'A', [500, null, null, null, null])[0]).toBeCloseTo(1)
  })
  it('decodeValues keeps empty fields as null, so they fall back to the default', () => {
    expect(decodeValues('62,71,,55,70')).toEqual([62, 71, null, 55, 70])
  })
})
