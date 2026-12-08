// Resolves catalogue characters to the PNG sprites in src/assets (Vite bundles them; nothing is fetched at runtime).
// src/assets/derived/ holds cleaned copies (e.g. background removed); the originals in src/assets are never modified.
const files = import.meta.glob(['/src/assets/*.png', '/src/assets/derived/*.png'], { eager: true, import: 'default', query: '?url' })

// "Killua Zoldyck.png" / "killua_zoldyck" / "Kílluä-Zoldyck" → "killuazoldyck"
export const normalizeName = (s) =>
  String(s).replace(/\.png$/i, '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '')

// file base name (original spelling) → url
export const SPRITE_FILES = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.replace('/src/assets/', '').replace(/\.png$/i, ''), url]),
)

// Automatic matcher. Levels: exact (same spelling) > normalized > first-name (only if unambiguous).
export function matchSprite(characterName, fileNames = Object.keys(SPRITE_FILES)) {
  const exact = fileNames.find((f) => f === characterName)
  if (exact) return { file: exact, matchType: 'exact' }
  const n = normalizeName(characterName)
  const norm = fileNames.filter((f) => normalizeName(f) === n)
  if (norm.length === 1) return { file: norm[0], matchType: 'normalized' }
  if (norm.length > 1) return null
  // First name only when the character name IS a single word (never a partial match of a full name).
  if (/\s/.test(characterName.trim())) return null
  const first = fileNames.filter((f) => normalizeName(f.split(/\s+/)[0]) === n)
  return first.length === 1 ? { file: first[0], matchType: 'first-name' } : null
}

// Explicit, reviewed table (identity confirmed by looking at each image). A test checks the matcher agrees with it.
// Characters not listed have no sprite yet and use the fallback marker.
export const SPRITE_TABLE = [
  { characterId: 'gon', characterName: 'Gon Freecss', sprite: 'Gon Freecss.png', matchType: 'exact' },
  { characterId: 'killua', characterName: 'Killua Zoldyck', sprite: 'Killua Zoldyck.png', matchType: 'exact' },
  { characterId: 'hisoka', characterName: 'Hisoka', sprite: 'Hisoka Morow.png', matchType: 'first-name' },
  { characterId: 'kurapika', characterName: 'Kurapika', sprite: 'Kurapika.png', matchType: 'exact' },
  { characterId: 'kite', characterName: 'Kite', sprite: 'Kite.png', matchType: 'exact' },
  { characterId: 'chrollo', characterName: 'Chrollo Lucilfer', sprite: 'Chrollo Lucilfer.png', matchType: 'exact' },
  { characterId: 'illumi', characterName: 'Illumi Zoldyck', sprite: 'Illumi Zoldyck.png', matchType: 'exact' },
  { characterId: 'netero', characterName: 'Isaac Netero', sprite: 'Isaac Netero.png', matchType: 'exact' },
  { characterId: 'nobunaga', characterName: 'Nobunaga Hazama', sprite: 'Nobunaga Hazama.png', matchType: 'exact' },
  { characterId: 'feitan', characterName: 'Feitan Portor', sprite: 'Feitan Portor.png', matchType: 'exact' },
  // leorio.png has an opaque blue background: the derived copy (background keyed out) is used.
  { characterId: 'leorio', characterName: 'Leorio', sprite: 'derived/leorio.png', matchType: 'normalized' },
  { characterId: 'franklin', characterName: 'Franklin Bordeau', sprite: 'Franklin Bordeau.png', matchType: 'exact' },
  { characterId: 'Zeno', characterName: 'Zeno Zoldyck', sprite: 'Zeno Zoldyck.png', matchType: 'exact' },
  { characterId: 'uvogin', characterName: 'Uvogin', sprite: 'Uvogin.png', matchType: 'exact' },
  { characterId: 'neferpitou', characterName: 'Neferpitou', sprite: 'Neferpitou.png', matchType: 'exact' },
  { characterId: 'morel', characterName: 'Morel', sprite: 'Morel.png', matchType: 'exact' },
]

const BY_ID = Object.fromEntries(SPRITE_TABLE.map((r) => [r.characterId, r]))
export const spriteUrl = (characterId) => {
  const row = BY_ID[characterId]
  return row ? SPRITE_FILES[row.sprite.replace(/\.png$/i, '')] ?? null : null
}
export const hasSprite = (character) => !!spriteUrl(character.id)
