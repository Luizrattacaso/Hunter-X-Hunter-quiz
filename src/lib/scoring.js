import { NEN_TYPES } from '../data/nenTypes.js'
import { MBTI_MATRIX, FALLBACK } from '../data/mbtiMatrix.js'

const ROW_POINTS = 60
const TRAIT_POINTS = 10
const TRAIT_BONUS = {
  A: ['reforco', 'emissao'],
  T: ['transformacao', 'conjuracao', 'especializacao'],
}

export function calculateProfile(type, identity = null) {
  const scores = Object.fromEntries(NEN_TYPES.map((t) => [t.key, 0]))
  let matched = false
  for (const [nenId, list] of Object.entries(MBTI_MATRIX)) {
    if (list.includes(type)) {
      scores[nenId] += ROW_POINTS
      matched = true
    }
  }
  const usedFallback = !matched
  if (usedFallback && FALLBACK[type]) scores[FALLBACK[type]] += ROW_POINTS

  for (const id of TRAIT_BONUS[identity] ?? []) scores[id] += TRAIT_POINTS

  const max = Math.max(...Object.values(scores))
  // Array.prototype.sort is stable: ties keep the Nen order.
  const ranking = NEN_TYPES.map((t) => ({
    id: t.key,
    score: scores[t.key],
    percent: max > 0 ? Math.round((scores[t.key] / max) * 100) : 0,
  })).sort((a, b) => b.score - a.score)

  return {
    primary: ranking[0].id,
    secondary: ranking[1].id,
    ranking,
    percentages: Object.fromEntries(ranking.map((r) => [r.id, r.percent])),
    scores,
    usedFallback,
  }
}
