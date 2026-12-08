import { describe, it, expect } from 'vitest'
import { NEN_CHARACTERS, CONFIDENCE, mainReferences, uncertainReferences, SPRITE_STATUS } from './nenCharacters.js'
import { NEN_BY_KEY, NEN_TYPES } from './nenTypes.js'

describe('character catalogue', () => {
  it('has the twelve validated characters plus four with sprites', () => {
    expect(NEN_CHARACTERS.map((c) => c.id).sort()).toEqual(
      ['chrollo', 'feitan', 'franklin', 'gon', 'netero', 'nobunaga', 'illumi', 'kite', 'killua', 'kurapika', 'leorio', 'hisoka', 'morel', 'neferpitou', 'razor', 'uvogin'].sort())
  })
  it.each(NEN_CHARACTERS.map((c) => [c.id, c]))('%s: complete, valid and sourced', (_, c) => {
    for (const f of ['id', 'name', 'description', 'ability', 'classificationSource']) expect(c[f], f).toBeTruthy()
    expect(NEN_BY_KEY[c.type]).toBeDefined()
    expect(c.affinity.primary).toBe(c.type)
    if (c.affinity.secondary) expect(NEN_BY_KEY[c.affinity.secondary]).toBeDefined()
    expect(Object.keys(CONFIDENCE)).toContain(c.confidence)
  })
  it('ids are unique', () => expect(new Set(NEN_CHARACTERS.map((c) => c.id)).size).toBe(NEN_CHARACTERS.length))
  it('uncertain characters are never main references', () => {
    for (const t of NEN_TYPES) {
      expect(mainReferences(t.key).every((c) => c.confidence !== 'incerto')).toBe(true)
      expect(uncertainReferences(t.key).every((c) => c.confidence === 'incerto')).toBe(true)
    }
    expect(mainReferences('emissao').map((c) => c.id)).not.toContain('razor')
  })
  it('every category keeps at least one main reference', () => {
    for (const t of NEN_TYPES) expect(mainReferences(t.key).length).toBeGreaterThan(0)
  })
  it('flags the sprite as provisional', () => expect(SPRITE_STATUS).toMatch(/provisório/))
})
