// WORKING PROPOSAL — not a canonical source. Adjust freely; the tests in src/lib/scoring.test.js
// check the sanity rules, not these exact numbers.
//
// Each Nen category is a prototype in the 5-axis space used by percentages.js:
//   [energy E/I, mind N/S, nature T/F, tactics J/P, identity A/T]
// Positive = first pole of the axis (E, N, T, J, A); negative = the second one.
// `prior` is a rarity offset added to the similarity score (Especialização is the rarest).
export const NEN_PROTOTYPES = {
  reforco:        { vec: [ 0.2, -0.7, -0.5, -0.1,  0.5], prior:  0.00 },
  emissao:        { vec: [ 0.9, -0.2,  0.1, -0.3, -0.6], prior:  0.00 },
  transformacao:  { vec: [ 0.0,  0.5,  0.4, -0.8, -0.1], prior:  0.00 },
  conjuracao:     { vec: [-0.8, -0.2,  0.2,  0.6, -0.8], prior:  0.00 },
  manipulacao:    { vec: [ 0.2,  0.1,  0.8,  0.8,  0.4], prior:  0.00 },
  especializacao: { vec: [-0.7,  0.9, -0.5,  0.0,  0.0], prior: -0.12 },
}

export const MBTI_TYPES = [
  'INTJ', 'INTP', 'ENTJ', 'ENTP',
  'INFJ', 'INFP', 'ENFJ', 'ENFP',
  'ISTJ', 'ISFJ', 'ESTJ', 'ESFJ',
  'ISTP', 'ISFP', 'ESTP', 'ESFP',
]
