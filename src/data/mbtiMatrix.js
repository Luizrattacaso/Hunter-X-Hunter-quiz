// WORKING PROPOSAL — not a canonical source. Adjust freely.
// Each row lists the MBTI types associated with a Nen type.
// A type may appear in more than one row (INTP, INFJ, ENFJ, INTJ); scoring
// resolves this by adding points per row, not by list order.
export const MBTI_MATRIX = {
  reforco: ['ESFP', 'ESTP', 'ISFP', 'ESFJ'],
  transformacao: ['ENTP', 'ENFP', 'INTP'],
  conjuracao: ['ISTJ', 'INTJ', 'ISFJ'],
  emissao: ['ESTJ', 'ENTJ', 'ENFJ'],
  manipulacao: ['ISTP', 'INTP', 'INFJ'],
  especializacao: ['INFJ', 'ENFJ', 'INTJ'],
  // NOTE: the row originally labelled "Materialization" is stored under `conjuracao`,
  // following the type keys in nenTypes.js. Confirm this is the intended mapping.
}

// INFP is in no row of the matrix. This is a fallback, not part of the proposal.
export const FALLBACK = {
  INFP: 'emissao',
}

export const MBTI_TYPES = [
  'INTJ', 'INTP', 'ENTJ', 'ENTP',
  'INFJ', 'INFP', 'ENFJ', 'ENFP',
  'ISTJ', 'ISFJ', 'ESTJ', 'ESFJ',
  'ISTP', 'ISFP', 'ESTP', 'ESFP',
]
