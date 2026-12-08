// Official Nen category from the user's MBTI type, A/T identity and optional 16Personalities percentages.
//
// 1. Build the 5-axis user vector (percentages.js → toAxisVector).
// 2. Score each category as similarity to its prototype (mbtiMatrix.js): exp(-distSq / 2.5) + prior.
// 3. The highest score is the primary. Ties keep the Nen order (stable sort).
// 4. Classify the profile (pure / leaning / dual) and compute continuous efficiencies on the ring.
import { NEN_TYPES } from '../data/nenTypes.js'
import { NEN_PROTOTYPES } from '../data/mbtiMatrix.js'
import { toAxisVector } from './percentages.js'
import { canonicalPercentages, classifyAffinity } from './affinity.js'

const SIMILARITY_WIDTH = 2.5
// Per-axis weight in the distance. The A/T identity axis is down-weighted so it does not dominate the MBTI letters.
export const AXIS_WEIGHTS = [1.0, 1.0, 1.0, 1.0, 0.45]

export function psychologicalScores(vector) {
  return Object.fromEntries(NEN_TYPES.map((t) => {
    const p = NEN_PROTOTYPES[t.key]
    const distSq = vector.reduce((s, x, i) => s + AXIS_WEIGHTS[i] * (x - p.vec[i]) ** 2, 0)
    return [t.key, Math.exp(-distSq / SIMILARITY_WIDTH) + p.prior]
  }))
}

// type: 'ENFJ' (any case). identity: 'A' | 'T' | null. values: 5 percentages or nulls (optional).
export function calculateProfile(type, identity = null, values = null) {
  const vector = toAxisVector(type, identity, values)
  const scores = psychologicalScores(vector)

  // Array.prototype.sort is stable: ties keep the Nen order.
  const ranking = NEN_TYPES.map((t) => ({ id: t.key, score: scores[t.key] })).sort((a, b) => b.score - a.score)
  const primary = ranking[0].id

  const affinityProfile = classifyAffinity(scores, primary)
  const percentages = canonicalPercentages(primary, affinityProfile)
  // Second-best category with efficiency > 0 (never a 0% category).
  const secondary = ranking.find((r) => r.id !== primary && percentages[r.id] > 0).id

  return {
    primary,
    secondary,
    ranking,
    vector,
    psychologicalScores: scores,
    scores,
    canonicalPercentages: percentages,
    percentages,
    affinityProfile,
    hasLatentSpecialization: affinityProfile.hasLatentSpecialization,
    label: affinityProfile.label,
  }
}
