import { NEN_BY_REGISTRY } from '../data/nenTypes.js'
import { nenVars } from '../lib/nenStyle.js'
import NenTypeCard from '../components/NenTypeCard.jsx'

export default function Encyclopedia() {
  return (
    <>
      <header className="page-head">
        <p className="eyebrow">Enciclopédia do Nen</p>
        <h1 className="page-title">As seis categorias</h1>
        <p className="page-lead">Registro das categorias de Nen: habilidade principal, teste da água e perfil comportamental de cada uma.</p>
      </header>
      <div className="cards">
        {NEN_BY_REGISTRY.map((t) => <NenTypeCard key={t.key} nenId={t.key} />)}
      </div>

      <section className="section" aria-labelledby="cmp">
        <h2 className="section-title" id="cmp">Quadro comparativo</h2>
        <div className="table-wrap" tabIndex={0} role="region" aria-label="Quadro comparativo das categorias, role para ver mais">
          <table className="table">
            <thead>
              <tr><th scope="col">Categoria</th><th scope="col">Teste da água</th><th scope="col">Perfil (Hisoka)</th><th scope="col">Referências</th></tr>
            </thead>
            <tbody>
              {NEN_BY_REGISTRY.map((t) => (
                <tr key={t.key} style={nenVars(t.key)}>
                  <th scope="row"><a className="table-link" href={`#/enciclopedia/${t.key}`}>{t.namePt}</a></th>
                  <td>{t.water.effect}</td>
                  <td>{t.personality.traits.join(', ')}</td>
                  <td>{t.references.join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}
