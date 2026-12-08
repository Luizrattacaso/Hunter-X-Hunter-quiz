// 16Personalities dimension percentages: definitions, input validation, URL (de)serialisation.
// Presentation only — nothing here changes the official Nen type.

// Order matters: it is the order of the form fields and of the serialised list.
export const DIMENSIONS = [
  { key: 'energy',  letterIdx: 0, poles: { E: 'Extrovertido', I: 'Introvertido' }, first: 'E', title: 'Energia' },
  { key: 'mind',    letterIdx: 1, poles: { N: 'Intuitivo', S: 'Realista' },       first: 'N', title: 'Mente' },
  { key: 'nature',  letterIdx: 2, poles: { T: 'Analítico', F: 'Emocional' },          first: 'T', title: 'Natureza' },
  { key: 'tactics', letterIdx: 3, poles: { J: 'Planejador', P: 'Desbravador' },       first: 'J', title: 'Abordagem' },
  { key: 'identity', letterIdx: null, poles: { A: 'Assertivo', T: 'Turbulento' },   first: 'A', title: 'Identidade' },
]

// Pole (letter) the user sits on for each dimension, given type and identity.
// `identityPole` is only used when the type came without a -A/-T suffix.
export function polesFor(type, identity, identityPole = null) {
  return DIMENSIONS.map((d) => {
    if (d.key === 'identity') return identity ?? identityPole ?? null
    return type?.[d.letterIdx]?.toUpperCase() ?? null
  })
}

export const poleLabel = (dim, pole) => dim.poles[pole] ?? null

// Parses one field. Empty → { ok: true, value: null } (skipped; default applies).
// Accepts "62", "62%", "62,5". Valid range 0–100.
export function parsePercent(raw) {
  if (raw === null || raw === undefined) return { ok: true, value: null }
  const text = String(raw).trim().replace('%', '').replace(',', '.').trim()
  if (text === '') return { ok: true, value: null }
  if (!/^\d+(\.\d+)?$/.test(text)) {
    return { ok: false, value: null, error: 'Digite apenas números, de 0 a 100.' }
  }
  const n = Number(text)
  if (n < 0 || n > 100) return { ok: false, value: null, error: 'O valor deve estar entre 0 e 100.' }
  return { ok: true, value: n }
}

// Validates all raw fields. Returns { values: (number|null)[], errors: (string|null)[], valid }.
export function validateAll(rawList) {
  const results = DIMENSIONS.map((_, i) => parsePercent(rawList?.[i]))
  return {
    values: results.map((r) => (r.ok ? r.value : null)),
    errors: results.map((r) => (r.ok ? null : r.error)),
    valid: results.every((r) => r.ok),
  }
}

export const hasAnyValue = (values) => Array.isArray(values) && values.some((v) => v !== null && v !== undefined)

// Serialises values for the URL hash: "62,71,,55,70" (empty = skipped).
export const encodeValues = (values) => values.map((v) => (v === null || v === undefined ? '' : String(v))).join(',')

export function decodeValues(text) {
  if (!text) return DIMENSIONS.map(() => null)
  const parts = String(text).split(',')
  return DIMENSIONS.map((_, i) => {
    const r = parsePercent(parts[i])
    return r.ok ? r.value : null
  })
}

// ---- 5-axis user vector -------------------------------------------------------------------
// Axis order matches DIMENSIONS. `AXIS_FIRST` is the pole that maps to +1 on each axis.
export const AXIS_FIRST = ['E', 'N', 'T', 'J', 'A']

// Magnitude used when a percentage is omitted: equivalent to 70% on the chosen pole.
export const OMITTED_MAGNITUDE = 0.4

// Builds the 5-axis vector in [-1, 1] from MBTI letters, the A/T identity and optional percentages.
// - pct in [50, 100] on the chosen pole → magnitude = (pct - 50) / 50.
// - pct < 50 means the user sits on the OTHER pole → the sign is inverted, magnitude = (50 - pct) / 50.
// - pct omitted → magnitude OMITTED_MAGNITUDE.
// - identity missing (no -A/-T and no `ip`) → 0 on that axis (we do not know the side).
export function toAxisVector(type, identity, values = null) {
  const letters = [type?.[0], type?.[1], type?.[2], type?.[3], identity]
  return AXIS_FIRST.map((first, i) => {
    const letter = letters[i]
    if (!letter) return 0
    const sign = letter.toUpperCase() === first ? 1 : -1
    const pct = values?.[i]
    if (pct === null || pct === undefined) return sign * OMITTED_MAGNITUDE
    const d = (clampPct(pct) - 50) / 50
    if (d === 0) return 0 // avoid -0 from a negated sign
    // Keep the sign of the chosen pole when pct >= 50; invert it when the user typed < 50.
    return d >= 0 ? sign * Math.min(d, 1) : -sign * Math.min(-d, 1)
  })
}

const clampPct = (n) => Math.min(100, Math.max(0, n))
