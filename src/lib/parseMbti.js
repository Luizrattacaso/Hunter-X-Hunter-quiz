// Extracts an MBTI type (and optional -A/-T trait) from a URL or free text.
const PATTERN = /(?<![a-z])([ei][ns][tf][jp])(?![a-z])(?:-([at])(?![a-z]))?/i

export function parseMbti(text) {
  if (typeof text !== 'string') return null
  const m = PATTERN.exec(text)
  if (!m) return null
  return { type: m[1].toUpperCase(), identity: m[2] ? m[2].toUpperCase() : null }
}
