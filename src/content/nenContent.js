// All characters here are ORIGINAL placeholders invented for this project.
// None is based on, named after, or imitating any existing anime/manga character.
// `sprite` is an id from src/sprites/original/ (file name without ".js").
// Keys are the type keys from src/data/nenTypes.js. Kanji fallbacks come from there too.

export const types = {
  reforco:   { label: 'Reforço',        icon: 'icon_reforco' },
  transformacao:  { label: 'Transformação',  icon: 'icon_transformacao' },
  conjuracao: { label: 'Materialização', icon: 'icon_conjuracao' },
  emissao:        { label: 'Emissão',        icon: 'icon_emissao' },
  manipulacao:    { label: 'Manipulação',    icon: 'icon_manipulacao' },
  especializacao:  { label: 'Especialização', icon: 'icon_especializacao' },
}

export const PROFILE_TITLE = 'Perfil comportamental segundo a teoria de Hisoka'

const fig = (code, sprite) => ({
  name: `Figura original ${code}`,
  note: 'Figura original deste projeto (provisória), sem relação com personagens existentes.',
  original: true,
  sprite,
})

export const characters = {
  reforco:   [fig('R1', 'reforco_r1')],
  transformacao:  [fig('T1', 'transformacao_t1')],
  conjuracao: [fig('C1', 'conjuracao_c1')],
  especializacao:  [fig('S1', 'especializacao_s1')],
  manipulacao:    [fig('M1', 'manipulacao_m1')],
  emissao:        [fig('E1', 'emissao_e1')],
}
