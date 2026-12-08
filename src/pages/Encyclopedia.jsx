import { NEN_BY_REGISTRY } from '../data/nenTypes.js'
import { nenVars } from '../lib/nenStyle.js'
import { NEN_PROTOTYPES } from '../data/mbtiMatrix.js'
import { DIMENSIONS, AXIS_FIRST } from '../lib/percentages.js'
import { mainReferences } from '../data/nenCharacters.js'
import NenTypeCard from '../components/NenTypeCard.jsx'

export default function Encyclopedia() {
  return (
    <>
      <header className="page-head">
        <p className="eyebrow">Enciclopédia do Nen</p>
        <h1 className="page-title">As seis categorias</h1>
        <p className="page-lead">Registro das categorias de Nen: habilidade principal, teste da água e perfil comportamental segundo a teoria de Hisoka.</p>
      </header>
      <div className="cards">
        {NEN_BY_REGISTRY.map((t) => <NenTypeCard key={t.key} nenId={t.key} />)}
      </div>

      <section className="section" aria-labelledby="cmp">
        <h2 className="section-title" id="cmp">Quadro comparativo</h2>
        <div className="table-wrap" tabIndex={0} role="region" aria-label="Quadro comparativo das categorias, role para ver mais">
          <table className="table">
            <thead>
              <tr><th scope="col">Categoria</th><th scope="col">Teste da água</th><th scope="col">Perfil comportamental segundo a teoria de Hisoka</th><th scope="col">Referências principais</th></tr>
            </thead>
            <tbody>
              {NEN_BY_REGISTRY.map((t) => (
                <tr key={t.key} style={nenVars(t.key)}>
                  <th scope="row"><a className="table-link" href={`#/enciclopedia/${t.key}`}>{t.namePt}</a></th>
                  <td>{t.water.effect}</td>
                  <td>{t.personality.traits.join(', ')}</td>
                  <td>{mainReferences(t.key).map((c) => c.name).join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section" aria-labelledby="how">
        <h2 className="section-title" id="how">Como o hexágono é calculado</h2>
        <div className="prose">
          <p>
            Seu tipo MBTI e o traço A/T viram um ponto em cinco eixos (Energia, Mente, Natureza, Táticas e Identidade).
            As porcentagens do 16Personalities ajustam a posição desse ponto: quanto mais forte o polo, mais longe do centro.
            Cada categoria tem um perfil de referência nesses eixos, e a mais próxima do seu ponto vira a <strong>categoria predominante</strong>.
          </p>
          <p>
            A intensidade dos nós segue a <strong>posição no hexágono</strong>: 100% na predominante, 80% nas vizinhas, 60% a dois passos e 40% na oposta.
            Especialização só aparece com força quando é a predominante. Conjuração e Manipulação têm apenas uma chance latente de despertá-la, por isso ela fica em 0% nelas. Quando o seu perfil fica entre duas categorias vizinhas, a posição no anel é contínua e as porcentagens mostram números quebrados (uma casa decimal).
          </p>
          <p className="note">
            <strong>Importante:</strong> estes pesos são uma <strong>interpretação deste projeto</strong>, não uma regra da obra nem do 16Personalities. Eles podem ser ajustados.
          </p>
        </div>
        <div className="table-wrap" tabIndex={0} role="region" aria-label="Pesos de cada dimensão por categoria, role para ver mais">
          <table className="table">
            <caption className="sr-only">Direção da influência de cada dimensão sobre cada categoria</caption>
            <thead>
              <tr>
                <th scope="col">Categoria</th>
                {DIMENSIONS.map((d) => <th scope="col" key={d.key}>{d.title}</th>)}
              </tr>
            </thead>
            <tbody>
              {NEN_BY_REGISTRY.map((t) => (
                <tr key={t.key} style={nenVars(t.key)}>
                  <th scope="row">{t.namePt}</th>
                  {DIMENSIONS.map((d, i) => <td key={d.key}>{weightText(NEN_PROTOTYPES[t.key].vec[i], d, AXIS_FIRST[i])}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="muted small">Leitura: cada célula mostra o polo que aproxima o seu perfil da categoria; “leve” e “forte” indicam a intensidade. O sinal “—” indica eixo praticamente neutro para a categoria.</p>
      </section>
    </>
  )
}

// w: prototype value on the axis, in [-1, 1]. Positive = the first pole.
function weightText(w, dim, first) {
  const abs = Math.abs(w)
  if (abs < 0.15) return '—'
  const poles = Object.keys(dim.poles)
  const pole = dim.poles[w > 0 ? first : poles.find((p) => p !== first)]
  return `${abs >= 0.5 ? 'forte' : 'leve'}: ${pole}`
}
