// Character catalogue (text only). Kept SEPARATE from the project's original figures (nenContent.js).
//
// Rules:
//  * `type` is the Nen category key from nenTypes.js; `affinity.primary` equals it. `affinity.secondary`
//    is only filled when the classification below documents one, otherwise null (nothing is invented).
//  * `confidence` says how solid the classification is:
//      'confirmado-mangá'  stated in the manga itself
//      'quadro-togashi'    taken from a chart/table published by the author (none used yet)
//      'interpretacao-fa'  fan inference from the character's abilities; not stated outright
//      'incerto'           not verified; never shown as a main reference
//  * `classificationSource` is a short human-readable origin. It deliberately has no chapter numbers:
//    they were not verified in this project. Add them when checked.
//  * No sprite exists for these characters. Original figures are generic and unrelated (see nenContent.js).
export const CONFIDENCE = {
  'confirmado-mangá': { label: 'Confirmado no mangá', short: 'Mangá', rank: 0, help: 'A classificação aparece na própria obra.' },
  'quadro-togashi': { label: 'Quadro do autor', short: 'Autor', rank: 1, help: 'A classificação vem de um quadro ou tabela publicada pelo autor.' },
  'interpretacao-fa': { label: 'Interpretação de fãs', short: 'Fãs', rank: 2, help: 'Dedução a partir das habilidades; a obra não afirma diretamente.' },
  incerto: { label: 'Incerto', short: 'Incerto', rank: 3, help: 'Fonte não verificada neste projeto. Não é usado como referência principal.' },
}

export const SPRITE_STATUS = 'Sem sprite ainda: exibido um marcador provisório com as iniciais.'
export const SPRITE_OK = 'Sprite em pixel art incluído no projeto.'

const MANGA = 'Mangá Hunter × Hunter (classificação declarada na obra)'
const FAN = 'Interpretação da comunidade de fãs a partir das habilidades; sem declaração direta verificada neste projeto'
const UNVERIFIED = 'Fonte não verificada neste projeto'

export const NEN_CHARACTERS = [
  { id: 'gon', name: 'Gon Freecss', type: 'reforco', affinity: { primary: 'reforco', secondary: null },
    description: 'Protagonista da obra.', ability: 'Jajanken: concentra aura no punho para golpes de grande força.',
    classificationSource: MANGA, confidence: 'confirmado-mangá' },
  { id: 'uvogin', name: 'Uvogin', type: 'reforco', affinity: { primary: 'reforco', secondary: null },
    description: 'Membro da Tropa Fantasma.', ability: 'Big Bang Impact: acumula aura no punho para um único golpe devastador.',
    classificationSource: MANGA, confidence: 'confirmado-mangá' },
  { id: 'killua', name: 'Killua Zoldyck', type: 'transformacao', affinity: { primary: 'transformacao', secondary: null },
    description: 'Membro da família Zoldyck e amigo de Gon.', ability: 'Transforma a aura em eletricidade.',
    classificationSource: MANGA, confidence: 'confirmado-mangá' },
  { id: 'hisoka', name: 'Hisoka', type: 'transformacao', affinity: { primary: 'transformacao', secondary: null },
    description: 'Mágico e caçador de adversários fortes.', ability: 'Bungee Gum e Texture Surprise: aura com propriedades de elástico e de adesivo.',
    classificationSource: MANGA, confidence: 'confirmado-mangá' },
  { id: 'kurapika', name: 'Kurapika', type: 'conjuracao', affinity: { primary: 'conjuracao', secondary: 'especializacao' },
    description: 'Último sobrevivente do clã Kurta.', ability: 'Materializa correntes, entre elas a Corrente do Julgamento.',
    specialCondition: 'Com os Olhos Escarlates ativos, pode usar o Emperor Time, que o aproxima de todas as categorias.',
    classificationSource: MANGA, confidence: 'confirmado-mangá' },
  { id: 'kite', name: 'Kite', type: 'conjuracao', affinity: { primary: 'conjuracao', secondary: null },
    description: 'Caçador e guia de Gon.', ability: 'Crazy Slots: arma materializada.',
    classificationSource: FAN, confidence: 'interpretacao-fa' },
  { id: 'chrollo', name: 'Chrollo Lucilfer', type: 'especializacao', affinity: { primary: 'especializacao', secondary: null },
    description: 'Líder da Tropa Fantasma.', ability: 'Skill Hunter: rouba habilidades de outros usuários de Nen.',
    classificationSource: MANGA, confidence: 'confirmado-mangá' },
  { id: 'neferpitou', name: 'Neferpitou', type: 'especializacao', affinity: { primary: 'especializacao', secondary: null },
    description: 'Guarda real das Formigas Quimera.', ability: 'Habilidades de manipulação e de cura.',
    classificationSource: FAN, confidence: 'interpretacao-fa' },
  { id: 'illumi', name: 'Illumi Zoldyck', type: 'manipulacao', affinity: { primary: 'manipulacao', secondary: null },
    description: 'Irmão mais velho de Killua.', ability: 'Agulhas implantadas para controlar pessoas à distância.',
    classificationSource: MANGA, confidence: 'confirmado-mangá' },
  { id: 'morel', name: 'Morel', type: 'manipulacao', affinity: { primary: 'manipulacao', secondary: null },
    description: 'Caçador veterano do arco das Formigas Quimera.', ability: 'Usa fumaça para prender e controlar alvos.',
    classificationSource: FAN, confidence: 'interpretacao-fa' },
  { id: 'netero', name: 'Isaac Netero', type: 'reforco', affinity: { primary: 'reforco', secondary: null },
    description: 'Presidente da Associação de Caçadores.', ability: 'Bodhisattva de Cem Mãos: invoca uma figura que ataca em altíssima velocidade.',
    classificationSource: MANGA, confidence: 'confirmado-mangá' },
  { id: 'nobunaga', name: 'Nobunaga Hazama', type: 'reforco', affinity: { primary: 'reforco', secondary: null },
    description: 'Membro da Tropa Fantasma.', ability: 'Combate com katana, reforçando a lâmina e o corpo.',
    classificationSource: MANGA, confidence: 'confirmado-mangá' },
  { id: 'feitan', name: 'Feitan Portor', type: 'transformacao', affinity: { primary: 'transformacao', secondary: null },
    description: 'Membro da Tropa Fantasma.', ability: 'Rising Sun: transforma a aura em calor intenso.',
    classificationSource: MANGA, confidence: 'confirmado-mangá' },
  { id: 'franklin', name: 'Franklin Bordeau', type: 'emissao', affinity: { primary: 'emissao', secondary: null },
    description: 'Membro da Tropa Fantasma.', ability: 'Double Machine Gun: dispara projéteis de aura pelos dedos.',
    classificationSource: MANGA, confidence: 'confirmado-mangá' },
  { id: 'leorio', name: 'Leorio', type: 'emissao', affinity: { primary: 'emissao', secondary: null },
    description: 'Amigo de Gon e aspirante a médico.', ability: 'Projeta aura à distância.',
    classificationSource: MANGA, confidence: 'confirmado-mangá' },
  { id: 'razor', name: 'Razor', type: 'emissao', affinity: { primary: 'emissao', secondary: null },
    description: 'Jogador de Greed Island.', ability: 'Habilidade não detalhada neste catálogo (fonte pendente).',
    classificationSource: UNVERIFIED, confidence: 'incerto' },
]

export const charactersOf = (type) => NEN_CHARACTERS.filter((c) => c.type === type)
// Main references: never the 'incerto' ones; best-confirmed first.
export const mainReferences = (type) =>
  charactersOf(type).filter((c) => c.confidence !== 'incerto').sort((a, b) => CONFIDENCE[a.confidence].rank - CONFIDENCE[b.confidence].rank)
export const uncertainReferences = (type) => charactersOf(type).filter((c) => c.confidence === 'incerto')

// Lead character of a category (shown at the hexagon): best-confirmed main reference that has a sprite.
export const leadCharacter = (type, hasSprite) => mainReferences(type).find((c) => hasSprite(c)) ?? mainReferences(type)[0] ?? null
