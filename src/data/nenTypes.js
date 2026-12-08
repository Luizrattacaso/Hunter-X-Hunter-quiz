// Single source of truth for the six Nen categories.
// ORDER = hexagon vertex order, clockwise from the top:
// Reforço, Transformação, Materialização (key `conjuracao`), Especialização, Manipulação, Emissão.
// The `key` values are used by scoring/matrix code and must not change.
//
// Colour identity is fixed per category and must be the same on every page:
//   color (main) · colorAlt (secondary) · accent (highlight) · bg (card background) · gradient · chart
export const NEN_TYPES = [
  {
    key: 'reforco', registry: 1,
    namePt: 'Reforço', altPt: 'Intensificação', nameEn: 'Enhancement', original: 'Enhancer',
    kanji: '強',
    color: '#4cc26a', colorAlt: '#2e8b3e', accent: '#9be8ae', bg: '#14211a', chart: '#4cc26a',
    gradient: 'linear-gradient(135deg, #2e8b3e 0%, #4cc26a 60%, #9be8ae 100%)',
    descPt: 'Fortalecendo a si mesmo ou objetos.',
    descEn: 'Strengthening themselves or objects.',
    summary: 'Potencializa o corpo e os objetos com aura: força, resistência, defesa e regeneração.',
    ability: 'Usa a aura para potencializar as capacidades naturais de um objeto ou do próprio corpo: força, resistência, defesa, ataque e regeneração física.',
    characteristics: 'Equilibra ataque e defesa, com grande eficiência em combates físicos.',
    howItWorks: 'O usuário concentra aura sobre o alvo (o próprio corpo ou um objeto) e amplia o que ele já é capaz de fazer. Nada é criado nem alterado: o que já existe fica mais forte, mais duro ou mais rápido.',
    applications: ['Golpes de força e velocidade', 'Defesa contra impactos', 'Fortalecimento de armas e objetos', 'Recuperação física'],
    examples: 'Concentrar aura no punho para aumentar o poder de um soco; reforçar o corpo para resistir a um golpe pesado.',
    water: {
      effect: 'O volume da água aumenta.',
      meaning: 'Indica afinidade com Reforço: a aura intensifica a própria água, que cresce no copo.',
    },
    personality: {
      traits: ['Simples', 'Determinados', 'Diretos'],
      text: 'Segundo Hisoka, quem tem afinidade com Reforço costuma ser simples e determinado, vai direto ao ponto e encara os problemas de frente.',
    },
    references: ['Gon Freecss', 'Uvogin'],
  },
  {
    key: 'transformacao', registry: 2,
    namePt: 'Transformação', altPt: 'Transmutação', nameEn: 'Transmutation', original: 'Transmuter',
    kanji: '変',
    color: '#a07cf5', colorAlt: '#6d44c9', accent: '#cdb9ff', bg: '#1b1830', chart: '#a07cf5',
    gradient: 'linear-gradient(135deg, #6d44c9 0%, #a07cf5 60%, #cdb9ff 100%)',
    descPt: 'Mudando os atributos da aura para combinar com outra coisa.',
    descEn: 'Changing the quality or aura to match something else.',
    summary: 'Altera as propriedades da própria aura para imitar outras substâncias ou energias.',
    ability: 'Altera as propriedades da própria aura para reproduzir outras substâncias ou energias: eletricidade, elasticidade, propriedades semelhantes à borracha.',
    characteristics: 'Modifica a qualidade da própria aura, dando-lhe propriedades específicas.',
    howItWorks: 'A aura deixa de ser apenas aura: ela passa a se comportar como outra coisa. O usuário escolhe uma propriedade (como elasticidade ou carga elétrica) e a imprime na própria aura.',
    applications: ['Aura elástica ou adesiva', 'Aura com propriedades elétricas', 'Ataques com características especiais', 'Truques de combate e de surpresa'],
    examples: 'Fazer a aura se comportar como borracha ou eletricidade, mudando como ela toca e reage ao alvo.',
    water: {
      effect: 'O sabor da água muda.',
      meaning: 'Indica afinidade com Transformação: a aura altera a qualidade da água, não a quantidade.',
    },
    personality: {
      traits: ['Instáveis', 'Excêntricos', 'Dissimulados'],
      text: 'Segundo Hisoka, esse tipo tende a ser instável e excêntrico, difícil de ler e propenso a esconder as próprias intenções.',
    },
    references: ['Killua Zoldyck', 'Hisoka'],
  },
  {
    key: 'conjuracao', registry: 3,
    namePt: 'Materialização', altPt: 'Conjuração', nameEn: 'Conjuration', original: 'Conjurer',
    kanji: '具',
    color: '#f0646a', colorAlt: '#b8353d', accent: '#ffaaa8', bg: '#261617', chart: '#f0646a',
    gradient: 'linear-gradient(135deg, #b8353d 0%, #f0646a 60%, #ffaaa8 100%)',
    descPt: 'Criando objetos a partir da aura.',
    descEn: 'Creating objects from aura.',
    summary: 'Transforma aura em objetos físicos, com regras e limitações definidas pelo usuário.',
    ability: 'Transforma aura em objetos físicos: armas, ferramentas, objetos especiais, estruturas e espaços independentes.',
    characteristics: 'Os objetos podem ter regras, limitações e habilidades especiais definidas pelo usuário.',
    howItWorks: 'O usuário dá forma física à aura. Quanto mais detalhado o objeto e mais claras as suas regras, mais estável e poderoso ele se torna.',
    applications: ['Armas e ferramentas', 'Objetos com habilidades próprias', 'Estruturas e espaços independentes', 'Criações sujeitas a regras e limitações'],
    examples: 'Materializar uma arma única, com regras próprias, ou um objeto especial que só funciona sob certas condições.',
    water: {
      effect: 'Surgem impurezas na água.',
      meaning: 'Indica afinidade com Materialização: a aura se condensa em matéria dentro da água.',
    },
    personality: {
      traits: ['Sérios', 'Cautelosos', 'Observadores'],
      text: 'Segundo Hisoka, esse tipo costuma ser sério e cauteloso, atento aos detalhes e ao que acontece ao redor.',
    },
    references: ['Kurapika', 'Kite'],
  },
  {
    key: 'especializacao', registry: 6,
    namePt: 'Especialização', altPt: 'Habilidade única', nameEn: 'Specialization', original: 'Specialist',
    kanji: '特',
    color: '#e55bb4', colorAlt: '#a02a7d', accent: '#ff9fd8', bg: '#25131f', chart: '#e55bb4',
    gradient: 'linear-gradient(135deg, #a02a7d 0%, #e55bb4 60%, #ff9fd8 100%)',
    descPt: 'Habilidade única.',
    descEn: 'Unique effect.',
    summary: 'Reúne habilidades que não se encaixam nas outras cinco categorias.',
    ability: 'Reúne habilidades que não se encaixam nas outras cinco: roubar habilidades, prever acontecimentos, ler memórias e poderes altamente específicos.',
    characteristics: 'Habilidades particulares, de funcionamento próprio, difíceis de classificar no sistema tradicional.',
    howItWorks: 'Não segue o caminho das outras categorias: cada habilidade tem lógica própria e costuma ser única de quem a possui.',
    applications: ['Roubo de habilidades', 'Previsão de acontecimentos', 'Leitura de memórias', 'Poderes altamente específicos'],
    examples: 'Habilidades como roubar poderes de outros usuários ou ler memórias de objetos e pessoas.',
    water: {
      effect: 'Qualquer outro efeito que não corresponda aos cinco resultados tradicionais.',
      meaning: 'Indica afinidade com Especialização: a água reage de um jeito que as outras categorias não explicam.',
    },
    personality: {
      traits: ['Carismáticos', 'Reservados'],
      text: 'Segundo Hisoka, esse tipo costuma ser carismático e, ao mesmo tempo, reservado: chama atenção sem se revelar por completo.',
    },
    references: ['Chrollo Lucilfer', 'Neferpitou'],
  },
  {
    key: 'manipulacao', registry: 5,
    namePt: 'Manipulação', altPt: 'Controle', nameEn: 'Manipulation', original: 'Manipulator',
    kanji: '操',
    color: '#a3b27a', colorAlt: '#6f7d4a', accent: '#d0dba8', bg: '#1c2016', chart: '#a3b27a',
    gradient: 'linear-gradient(135deg, #6f7d4a 0%, #a3b27a 60%, #d0dba8 100%)',
    descPt: 'Controlando coisas animadas e inanimadas.',
    descEn: 'Controlling animate and inanimate things.',
    summary: 'Controla seres vivos ou objetos com aura, sob regras específicas.',
    ability: 'Controla seres vivos ou objetos inanimados com aura: movimentos, objetos, seres vivos, comandos e controle sob regras específicas.',
    characteristics: 'O nível de controle depende das condições impostas, de comandos simples ao domínio de um alvo.',
    howItWorks: 'A aura passa a guiar o alvo. Em geral, quanto mais condições o usuário impõe, mais completo é o controle que ele consegue exercer.',
    applications: ['Controle de objetos', 'Controle de seres vivos', 'Comandos simples ou domínio total', 'Técnicas sujeitas a condições'],
    examples: 'Mover objetos à distância ou conduzir um alvo por meio de comandos, dentro das regras da habilidade.',
    water: {
      effect: 'A folha se movimenta na água.',
      meaning: 'Indica afinidade com Manipulação: a aura move a folha sem tocar nela.',
    },
    personality: {
      traits: ['Lógicos', 'Argumentativos', 'Independentes'],
      text: 'Segundo Hisoka, esse tipo costuma ser lógico e argumentativo, com forte senso de independência.',
    },
    references: ['Illumi Zoldyck', 'Morel'],
  },
  {
    key: 'emissao', registry: 4,
    namePt: 'Emissão', altPt: 'Projeção', nameEn: 'Emission', original: 'Emitter',
    kanji: '放',
    color: '#f2c744', colorAlt: '#b8901c', accent: '#ffe28a', bg: '#25200f', chart: '#f2c744',
    gradient: 'linear-gradient(135deg, #b8901c 0%, #f2c744 60%, #ffe28a 100%)',
    descPt: 'Desprendendo aura do corpo.',
    descEn: 'Detaching aura from the body.',
    summary: 'Separa a aura do corpo e a mantém ativa à distância: projéteis e técnicas remotas.',
    ability: 'Separa a aura do corpo e a mantém ativa a grandes distâncias: projéteis, ataques à distância e técnicas que funcionam longe do usuário.',
    characteristics: 'Especialmente adequada para técnicas que dependem de projetar e manter a aura fora do corpo.',
    howItWorks: 'A aura é lançada para longe do corpo e continua ativa sem contato com o usuário. O alcance e a duração dependem de quanto ele consegue sustentá-la.',
    applications: ['Projéteis de aura', 'Ataques à distância', 'Técnicas que operam longe do usuário', 'Aura mantida fora do corpo'],
    examples: 'Disparar aura como projétil ou deixar uma técnica ativa a grande distância.',
    water: {
      effect: 'A cor da água muda.',
      meaning: 'Indica afinidade com Emissão: a aura se desprende e tinge a água.',
    },
    personality: {
      traits: ['Impacientes', 'Pavio curto', 'Emotivos'],
      text: 'Segundo Hisoka, esse tipo costuma ser impaciente e de pavio curto, com emoções que vêm rápido à superfície.',
    },
    references: ['Leorio', 'Razor'],
  },
]

// Lookup by key (added for the UI/scoring layers).
export const NEN_BY_KEY = Object.fromEntries(NEN_TYPES.map((t) => [t.key, t]))

// Registry order (Pokédex numbering) — differs from hexagon order.
export const NEN_BY_REGISTRY = [...NEN_TYPES].sort((a, b) => a.registry - b.registry)

export const formatRegistry = (n) => `Nº ${String(n).padStart(3, '0')}`
