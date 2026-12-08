// Hexagon presentation and the affinity classification.
//
//  1. classifyAffinity: from the psychological scores, decides whether the user is a pure type, a type
//     leaning toward one neighbour, or a dual/hybrid between two neighbours. Produces `delta` in [0, 0.5],
//     the distance travelled from the primary toward the favoured neighbour along the ring.
//  2. canonicalPercentages: continuous efficiency on the ring. The position is `primary + dir * delta`,
//     and each category's efficiency falls 20 points per hexagon step from that position.
//     Values are normalised to the primary (100 exactly). Especialização is 0% unless it is the primary.
//
// The official primary comes from calculateProfile (scoring.js). Nothing here changes it.
import { NEN_TYPES, NEN_BY_KEY } from '../data/nenTypes.js'

const SPECIALIZATION = 'especializacao'
const RING = NEN_TYPES.map((t) => t.key) // hexagon order, clockwise from the top
const RAW_STEP = 20 // efficiency points lost per hexagon step
const LATENT_GAP = 0.12
const PURE_BELOW = 0.15
const LEANING_BELOW = 0.35

// Floor for categories that have efficiency > 0. Efficiency 0% gets intensity 0 (no floor).
export const MIN_INTENSITY = 0.2
export const NODE_SIZE = { min: 19, max: 26 } // % of the hexagon box (diameter)

const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n))

// Hexagon steps between two categories (0 = same, 1 = adjacent, 2, 3 = opposite).
export function hexDistance(keyA, keyB) {
  const a = RING.indexOf(keyA)
  const b = RING.indexOf(keyB)
  const d = Math.abs(a - b)
  return Math.min(d, RING.length - d)
}

// Neighbours (counter-clockwise previous / clockwise next) of a category in the hexagon.
export function adjacentKeys(key) {
  const i = RING.indexOf(key)
  const n = RING.length
  return [RING[(i + n - 1) % n], RING[(i + 1) % n]]
}

// True when Especialização is only latent for this primary (Conjuração or Manipulação, per the canon).
export const hasLatentSpecialization = (primary) => primary === 'conjuracao' || primary === 'manipulacao'

// Active neighbours: Especialização is never an active neighbour unless it is the primary itself.
function activeNeighbours(primary) {
  return adjacentKeys(primary).filter((k) => k !== SPECIALIZATION || primary === SPECIALIZATION)
}

/**
 * Classifies the profile from the psychological scores. Returns:
 *  mode: 'pure' (delta < 0.15) · 'leaning' (< 0.35) · 'dual' (>= 0.35)
 *  secondary: favoured neighbour when mode !== 'pure', else null
 *  delta: distance toward the favoured neighbour, 3 decimals, in [0, 0.5]
 *  dir: +1 when the favoured neighbour is clockwise of the primary, -1 otherwise
 *  hasLatentSpecialization, label (Portuguese text for the result card)
 */
export function classifyAffinity(scores, primary) {
  if (!primary) {
    return { primary: null, mode: 'pure', secondary: null, delta: 0, dir: 1, hasLatentSpecialization: false, label: '' }
  }
  const sp = scores[primary]
  const active = activeNeighbours(primary)
  let fav
  let delta
  if (active.length === 2) {
    const [prev, next] = active
    fav = scores[prev] >= scores[next] ? prev : next
    const other = fav === prev ? next : prev
    delta = 0.5 * clamp((scores[fav] - scores[other]) / ((sp - scores[other]) + 1e-6), 0, 1)
  } else {
    fav = active[0]
    const gap = Math.max(0, sp - scores[fav])
    delta = 0.5 * Math.exp(-gap / 0.14)
  }
  delta = Math.round(delta * 1000) / 1000
  const mode = delta < PURE_BELOW ? 'pure' : delta < LEANING_BELOW ? 'leaning' : 'dual'
  const secondary = mode === 'pure' ? null : fav
  const dir = fav === RING[(RING.indexOf(primary) + 1) % RING.length] ? 1 : -1
  const latent = hasLatentSpecialization(primary) && (sp - scores[SPECIALIZATION]) < LATENT_GAP

  const P = NEN_BY_KEY[primary].namePt
  const S = secondary ? NEN_BY_KEY[secondary].namePt : null
  const label = mode === 'pure' ? `${P} (Puro)`
    : mode === 'leaning' ? `${P} com inclinação para ${S}`
      : `Híbrido: ${P} & ${S}`

  return { primary, mode, secondary, delta, dir, hasLatentSpecialization: latent, label }
}

/**
 * Continuous efficiency of every category, given the primary and the classification.
 * Without a classification the position is the primary itself (the pure, integer-step layout).
 */
export function canonicalPercentages(primary, affinity = null) {
  if (!primary) return Object.fromEntries(RING.map((k) => [k, 0]))
  const delta = affinity?.delta ?? 0
  const dir = affinity?.dir ?? 1
  const pos = (RING.indexOf(primary) + dir * delta + RING.length) % RING.length
  const rawPrimary = 100 - RAW_STEP * delta
  return Object.fromEntries(RING.map((k, i) => {
    if (k === SPECIALIZATION && primary !== SPECIALIZATION) return [k, 0]
    const raw = Math.abs(pos - i)
    const dist = Math.min(raw, RING.length - raw)
    const rawEff = 100 - RAW_STEP * dist
    return [k, Math.round((rawEff / rawPrimary) * 1000) / 10] // one decimal, primary closes at 100
  }))
}

// Brazilian Portuguese percent: "100%", "89,5%" (no ",0" for integers).
export function formatPct(v) {
  return Number.isInteger(v) ? `${v}%` : `${v.toFixed(1).replace('.', ',')}%`
}

// Structural (NOT statistical) profile used by the encyclopedia: how close each category sits in the
// hexagon to `key`. Only drives geometry — the UI labels it as proximity, not as a score.
const PROXIMITY = [100, 70, 45, 30]
export function structuralProfile(key) {
  const percentages = Object.fromEntries(NEN_TYPES.map((t) => [t.key, PROXIMITY[hexDistance(key, t.key)]]))
  return { primary: key, percentages, scores: percentages, affinityProfile: null }
}

// Neutral profile for decorative use: no category stands out.
export function showcaseProfile() {
  const percentages = Object.fromEntries(NEN_TYPES.map((t) => [t.key, 80]))
  return { primary: null, percentages, scores: percentages, affinityProfile: null }
}

// Role of a category in the user's profile, used for labels.
function roleOf(id, primary, secondary, percentages) {
  if (id === primary) return 'primary'
  if (percentages[id] === 0) return 'latent'
  if (id === secondary) return 'secondary'
  return hexDistance(primary, id) === 1 ? 'neighbor' : 'distant'
}

// Visual state for each category.
// profile: result of calculateProfile (percentages, scores, primary, affinityProfile).
// personalised: true when the user typed at least one percentage (only changes the copy in the UI).
export function computeAffinityVisuals(profile, personalised = false) {
  const percentages = profile.percentages ?? {}
  const secondary = profile.affinityProfile?.secondary ?? null

  const items = NEN_TYPES.map((t, order) => {
    const official = percentages[t.key] ?? 0
    const base = official / 100
    const intensity = base === 0 ? 0 : clamp(base, MIN_INTENSITY, 1)
    return {
      id: t.key,
      order,
      official,
      score: profile.scores?.[t.key] ?? 0,
      role: roleOf(t.key, profile.primary, secondary, percentages),
      intensity,
      size: NODE_SIZE.min + (NODE_SIZE.max - NODE_SIZE.min) * intensity,
      glow: 0.12 + 0.78 * intensity,
      isPrimary: t.key === profile.primary,
    }
  })
  const byId = Object.fromEntries(items.map((i) => [i.id, i]))

  // Connection strength between two categories.
  const link = (a, b) => Math.sqrt(byId[a].intensity * byId[b].intensity)

  // Nearby affinities: everything but the official primary, strongest first.
  // Categories with 0% (latent Especialização) are not listed.
  const nearby = items
    .filter((i) => !i.isPrimary && i.official > 0)
    .sort((a, b) => b.intensity - a.intensity || b.score - a.score || a.order - b.order)

  return { active: !!personalised, items, byId, link, nearby, primary: profile.primary, affinityProfile: profile.affinityProfile ?? null }
}
