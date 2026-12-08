import { NEN_BY_REGISTRY } from '../data/nenTypes.js'
import { nenVars } from '../lib/nenStyle.js'
import { DIMENSION_WEIGHTS, MAX_SHIFT } from '../lib/affinity.js'
import { DIMENSIONS } from '../lib/percentages.js'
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
            A categoria de Nen do seu resultado vem <strong>apenas do seu tipo MBTI</strong> e nunca muda por causa das porcentagens.
            As porcentagens do 16Personalities servem só para a <strong>apresentação</strong>: tamanho, brilho e conexões dos nós do hexágono.
          </p>
          <p>
            Cada dimensão (Energia, Mente, Natureza, Táticas e Identidade) puxa um pouco cada categoria para cima ou para baixo, de acordo com o perfil descrito por Hisoka.
            Quanto mais distante de 50% for o seu valor, maior o efeito, limitado a {Math.round(MAX_SHIFT * 100)}% de variação.
            Sem porcentagens, nada é alterado e você vê a visualização padrão.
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
                  {DIMENSIONS.map((d, i) => <td key={d.key}>{weightText(DIMENSION_WEIGHTS[t.key][i], d)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="muted small">Leitura: “mais” indica que inclinar-se para esse polo reforça a categoria; “menos”, que a atenua. “Leve” e “forte” indicam a intensidade. O sinal “—” indica influência desprezível.</p>
      </section>
    </>
  )
}

function weightText(w, dim) {
  const abs = Math.abs(w)
  if (abs < 0.15) return '—'
  const poles = Object.keys(dim.poles)
  const pole = dim.poles[w > 0 ? dim.first : poles.find((p) => p !== dim.first)]
  return `${abs >= 0.5 ? 'forte' : 'leve'}: mais ${pole}`
}
