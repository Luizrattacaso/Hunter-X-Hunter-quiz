import { useEffect } from 'react'
import MainLayout from './components/MainLayout.jsx'
import Landing from './pages/Landing.jsx'
import TestPage from './pages/TestPage.jsx'
import ResultPage from './pages/ResultPage.jsx'
import Encyclopedia from './pages/Encyclopedia.jsx'
import TypePage from './pages/TypePage.jsx'
import { NEN_BY_KEY } from './data/nenTypes.js'
import { useHash, parseHash } from './lib/router.js'

const SITE = 'Nen · Sistema de classificação'

export default function App() {
  const hash = useHash()
  const { segments, query } = parseHash(hash)
  const [root, arg] = segments

  let section = 'inicio'
  let title = SITE
  let page
  if (root === 'teste') { section = 'teste'; title = `Análise · ${SITE}`; page = <TestPage /> }
  else if (root === 'resultado') { section = 'teste'; title = `Resultado · ${SITE}`; page = <ResultPage slug={arg} query={query} /> }
  else if (root === 'enciclopedia') {
    section = 'enciclopedia'
    if (arg) { title = `${NEN_BY_KEY[arg]?.namePt ?? 'Ficha'} · ${SITE}`; page = <TypePage nenId={arg} /> }
    else { title = `Enciclopédia · ${SITE}`; page = <Encyclopedia /> }
  } else page = <Landing />

  // New page: scroll to top and update the tab title.
  useEffect(() => { window.scrollTo(0, 0); document.title = title }, [hash, title])

  return (
    <MainLayout section={section}>
      <div className="page" key={`${root ?? ''}/${arg ?? ''}`}>{page}</div>
    </MainLayout>
  )
}
