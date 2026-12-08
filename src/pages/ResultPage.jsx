import { useMemo } from 'react'
import ResultCard from '../components/ResultCard.jsx'
import { parseMbti } from '../lib/parseMbti.js'
import { calculateProfile } from '../lib/scoring.js'
import { decodeValues } from '../lib/percentages.js'

// Route: #/resultado/ENFJ-T?d=62,71,,55,70&ip=A
export default function ResultPage({ slug, query }) {
  const parsed = useMemo(() => (slug ? parseMbti(slug) : null), [slug])
  const values = useMemo(() => decodeValues(query.get('d')), [query])
  const ip = query.get('ip')
  const identityPole = ip === 'A' || ip === 'T' ? ip : null
  // The identity side comes from the URL suffix (-A/-T) or, when absent, from the `ip` parameter.
  const identity = parsed?.identity ?? identityPole
  const profile = useMemo(
    () => (parsed ? calculateProfile(parsed.type, identity, values) : null),
    [parsed, identity, values],
  )

  if (!parsed) {
    return (
      <header className="page-head">
        <h1 className="page-title">Resultado não encontrado</h1>
        <p className="page-lead">Não consegui identificar um tipo MBTI neste endereço. Refaça a análise para gerar um resultado.</p>
        <a className="btn btn--primary" href="#/teste">Iniciar análise</a>
      </header>
    )
  }
  return <ResultCard type={parsed.type} identity={parsed.identity} profile={profile} values={values} identityPole={identityPole} />
}
