import { describe, it, expect } from 'vitest'
import { readdirSync } from 'node:fs'
import { SPRITE_TABLE, SPRITE_FILES, matchSprite, normalizeName, spriteUrl, hasSprite } from './characterSprites.js'
import { NEN_CHARACTERS } from './nenCharacters.js'

const onDisk = readdirSync(new URL('../assets/', import.meta.url)).filter((f) => f.endsWith('.png'))
const derived = readdirSync(new URL('../assets/derived/', import.meta.url)).filter((f) => f.endsWith('.png'))
const fileOf = (sprite) => sprite.replace(/^derived\//, '')

describe('sprite name matching', () => {
  it('normalizes case, spaces, hyphens, underscores, accents and extension', () => {
    for (const v of ['Killua Zoldyck.png', 'killua_zoldyck', 'KILLUA-ZOLDYCK', 'Kíllua  Zoldyck']) expect(normalizeName(v)).toBe('killuazoldyck')
  })
  it('matches exact, normalized and unambiguous first names', () => {
    expect(matchSprite('Gon Freecss')).toMatchObject({ file: 'Gon Freecss', matchType: 'exact' })
    expect(matchSprite('gon_freecss')).toMatchObject({ file: 'Gon Freecss', matchType: 'normalized' })
    expect(matchSprite('Hisoka')).toMatchObject({ file: 'Hisoka Morow', matchType: 'first-name' })
  })
  it('never matches a partial or ambiguous name', () => {
    expect(matchSprite('Zoldyck')).toBeNull() // single word that is a surname, not a first name
    expect(matchSprite('Killua Freecss')).toBeNull() // shares only a word with a file
    expect(matchSprite('Zoldyck', ['Killua Zoldyck', 'Illumi Zoldyck'])).toBeNull()
    expect(matchSprite('Killua', ['Killua Zoldyck', 'Killua Other'])).toBeNull() // ambiguous first name
  })
})

describe('explicit sprite table', () => {
  it('every referenced file exists on disk and is bundled', () => {
    for (const r of SPRITE_TABLE) {
      expect(r.sprite.startsWith('derived/') ? derived : onDisk, r.sprite).toContain(fileOf(r.sprite))
      if (r.sprite.startsWith('derived/')) expect(onDisk, 'original kept').toContain(fileOf(r.sprite))
      expect(SPRITE_FILES[r.sprite.replace(/\.png$/, '')], r.sprite).toBeTruthy()
    }
  })
  it('each characterId exists in the catalogue and each sprite is used once', () => {
    const ids = new Set(NEN_CHARACTERS.map((c) => c.id))
    for (const r of SPRITE_TABLE) expect(ids.has(r.characterId), r.characterId).toBe(true)
    expect(new Set(SPRITE_TABLE.map((r) => r.sprite)).size).toBe(SPRITE_TABLE.length)
    expect(new Set(SPRITE_TABLE.map((r) => r.characterId)).size).toBe(SPRITE_TABLE.length)
  })
  it('the automatic matcher agrees with every row (name and match type)', () => {
    for (const r of SPRITE_TABLE) {
      const m = matchSprite(NEN_CHARACTERS.find((c) => c.id === r.characterId).name)
      expect(m, r.characterId).toMatchObject({ file: fileOf(r.sprite).replace(/\.png$/, ''), matchType: r.matchType })
    }
  })
  it('has the reviewed identities (guards against swapped files)', () => {
    const t = Object.fromEntries(SPRITE_TABLE.map((r) => [r.characterId, r.sprite]))
    expect(t).toMatchObject({ gon: 'Gon Freecss.png', killua: 'Killua Zoldyck.png', hisoka: 'Hisoka Morow.png', kurapika: 'Kurapika.png', illumi: 'Illumi Zoldyck.png', chrollo: 'Chrollo Lucilfer.png', uvogin: 'Uvogin.png', neferpitou: 'Neferpitou.png', morel: 'Morel.png' })
  })
  it('characters without a PNG fall back (no wrong image is borrowed)', () => {
    for (const id of ['razor']) expect(hasSprite({ id })).toBe(false)
    for (const id of ['uvogin', 'neferpitou', 'morel']) expect(hasSprite({ id })).toBe(true)
    expect(spriteUrl('gon')).toBeTruthy()
  })
  it('leaves unused files unassigned instead of guessing', () => {
    const used = new Set(SPRITE_TABLE.map((r) => fileOf(r.sprite)))
    expect(onDisk.filter((f) => !used.has(f)).sort()).toEqual(['Knuckle.png', 'Meruem.png', 'Shizuku Murasaki.png', 'Youpi.png'])
  })
})
