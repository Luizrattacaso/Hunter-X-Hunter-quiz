import { NEN_BY_KEY } from '../data/nenTypes.js'
import NenTypeDetail from '../components/NenTypeDetail.jsx'

export default function TypePage({ nenId }) {
  if (!NEN_BY_KEY[nenId]) {
    return (
      <header className="page-head">
        <h1 className="page-title">Categoria não encontrada</h1>
        <p className="page-lead">Não existe uma ficha com esse nome.</p>
        <a className="btn btn--primary" href="#/enciclopedia">Ver todas as categorias</a>
      </header>
    )
  }
  return <NenTypeDetail nenId={nenId} />
}
