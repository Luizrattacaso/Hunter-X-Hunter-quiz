// Single place that maps 16Personalities dimension percentages → visual influence on the hexagon.
//
// Rules (product decision):
//  * It only changes PRESENTATION (node size, glow, connection strength, order of nearby affinities).
//  * It never changes the official Nen type: `primary` always comes from calculateProfile.
//  * No percentages → every modifier is 0 and the hexagon is the plain official profile.
//
// WORKING PROPOSAL (like src/data/mbtiMatrix.js): the weights below are derived from Hisoka's
// personality descriptions and are meant to be tuned. Each weight says how much leaning toward
// the dimension's FIRST pole (E, N, T, J, A) pulls toward a category; negative = the opposite pole.
import { NEN_TYPES } from '../data/nenTypes.js'
import { DIMENSIONS } from './percentages.js'

export const DIMENSION_WEIGHTS = {
  //                energy mind  nature tactics identity
  reforco:        [  0.4, -0.5,  0.2,   0.3,    0.6 ],  // simples, determinados, diretos
  transformacao:  [  0.2,  0.5,  0.0,  -0.6,   -0.6 ],  // instáveis, excêntricos, dissimulados
  conjuracao:     [ -0.5, -0.3,  0.3,   0.6,   -0.3 ],  // sérios, cautelosos, observadores
  especializacao: [ -0.2,  0.6, -0.3,  -0.1,    0.2 ],  // carismáticos, reservados
  manipulacao:    [ -0.2,  0.2,  0.7,   0.2,    0.5 ],  // lógicos, argumentativos, independentes
  emissao:        [  0.5,  0.0, -0.6,  -0.4,   -0.2 ],  // impacientes, pavio curto, emotivos
}

// How strongly the modifier moves an intensity (±35%), and the visual ranges.
export const MAX_SHIFT = 0.35
export const MIN_INTENSITY = 0.2
export const NODE_SIZE = { min: 19, max: 26 } // % of the hexagon box (diameter)

const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n))

// Signed lean of one dimension toward its FIRST pole, in [-1, 1].
// pct is the percentage the user reads for THEIR pole; 50 = neutral (and the default).
export function dimensionLean(pct, pole, firstPole) {
  if (pct === null || pct === undefined || !pole) return 0
  const toward = (clamp(pct, 0, 100) - 50) / 50 // lean toward the user's own pole
  const lean = pole === firstPole ? toward : -toward
  return lean === 0 ? 0 : lean // avoid -0
}

// modifier per category in [-1, 1] (0 when nothing was provided).
export function categoryModifiers(values, poles) {
  const leans = DIMENSIONS.map((d, i) => dimensionLean(values?.[i], poles?.[i], d.first))
  return Object.fromEntries(
    NEN_TYPES.map((t) => {
      const w = DIMENSION_WEIGHTS[t.key]
      const total = w.reduce((s, x) => s + Math.abs(x), 0)
      const sum = w.reduce((s, x, i) => s + x * leans[i], 0)
      return [t.key, total > 0 ? clamp(sum / total, -1, 1) : 0]
    })
  )
}

// Visual state for each category.
// profile: result of calculateProfile. values/poles: optional percentages.
export function computeAffinityVisuals(profile, values = null, poles = null) {
  const active = !!values && values.some((v) => v !== null && v !== undefined)
  const mods = active ? categoryModifiers(values, poles) : Object.fromEntries(NEN_TYPES.map((t) => [t.key, 0]))

  const items = NEN_TYPES.map((t, order) => {
    const base = (profile.percentages[t.key] ?? 0) / 100
    const intensity = clamp(base * (1 + MAX_SHIFT * mods[t.key]), MIN_INTENSITY, 1)
    return {
      id: t.key,
      order,
      official: profile.percentages[t.key] ?? 0,
      score: profile.scores?.[t.key] ?? 0,
      modifier: mods[t.key],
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
  // Ties fall back to the official score, then to the Nen order.
  const nearby = items
    .filter((i) => !i.isPrimary)
    .sort((a, b) => b.intensity - a.intensity || b.score - a.score || a.order - b.order)

  return { active, items, byId, link, nearby, primary: profile.primary }
}

// Hexagon steps between two categories (0 = same, 1 = adjacent, 2, 3 = opposite).
export function hexDistance(keyA, keyB) {
  const a = NEN_TYPES.findIndex((t) => t.key === keyA)
  const b = NEN_TYPES.findIndex((t) => t.key === keyB)
  const d = Math.abs(a - b)
  return Math.min(d, NEN_TYPES.length - d)
}

// Neighbours (clockwise previous / next) of a category in the hexagon.
export function adjacentKeys(key) {
  const i = NEN_TYPES.findIndex((t) => t.key === key)
  const n = NEN_TYPES.length
  return [NEN_TYPES[(i + n - 1) % n].key, NEN_TYPES[(i + 1) % n].key]
}

// Structural (NOT statistical) profile used by the encyclopedia: how close each category sits in the
// hexagon to `key`. Only drives geometry — the UI labels it as proximity, not as a score.
const PROXIMITY = [100, 70, 45, 30]
export function structuralProfile(key) {
  const percentages = Object.fromEntries(NEN_TYPES.map((t) => [t.key, PROXIMITY[hexDistance(key, t.key)]]))
  return { primary: key, percentages, scores: percentages }
}

// Neutral profile for decorative use: no category stands out.
export function showcaseProfile() {
  const percentages = Object.fromEntries(NEN_TYPES.map((t) => [t.key, 80]))
  return { primary: null, percentages, scores: percentages }
}
