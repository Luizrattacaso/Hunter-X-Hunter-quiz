import { describe, it, expect } from 'vitest'
import { parseMbti } from './parseMbti.js'

describe('parseMbti', () => {
  it.each([
    ['https://www.16personalities.com/enfj-t', 'ENFJ', 'T'],
    ['https://www.16personalities.com/profiles/ISTP-A', 'ISTP', 'A'],
    ['enfj-personality', 'ENFJ', null],
    ['INFP', 'INFP', null],
  ])('%s', (input, type, identity) => {
    expect(parseMbti(input)).toEqual({ type, identity })
  })

  it.each(['', 'hello world', 'ABCD', 'https://example.com/xenfjx'])('returns null for %j', (input) => {
    expect(parseMbti(input)).toBeNull()
  })
})
