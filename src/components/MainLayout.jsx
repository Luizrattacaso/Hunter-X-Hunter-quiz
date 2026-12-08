import NenSymbolMark from './NenSymbolMark.jsx'

const LINKS = [
  { id: 'inicio', href: '#/', label: 'Início' },
  { id: 'teste', href: '#/teste', label: 'Teste' },
  { id: 'enciclopedia', href: '#/enciclopedia', label: 'Enciclopédia' },
]

export default function MainLayout({ section, children }) {
  return (
    <div className="shell">
      <a className="skip" href="#conteudo" onClick={(e) => { e.preventDefault(); document.getElementById('conteudo')?.focus() }}>Pular para o conteúdo</a>
      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand" href="#/" aria-label="Sistema de classificação Nen, início">
            <NenSymbolMark />
            <span className="brand-text"><strong>NEN</strong><span>Classificação</span></span>
          </a>
          <nav aria-label="Principal" className="nav">
            {LINKS.map((l) => (
              <a key={l.id} href={l.href} className={`nav-link${section === l.id ? ' is-current' : ''}`} aria-current={section === l.id ? 'page' : undefined}>{l.label}</a>
            ))}
          </nav>
        </div>
      </header>
      <main id="conteudo" tabIndex={-1} className="main">{children}</main>
      <footer className="footer">
        <p>Projeto de fã inspirado em Hunter x Hunter, sem afiliação com os autores, estúdios ou com o 16Personalities. Roda inteiramente no seu navegador.</p>
      </footer>
    </div>
  )
}
