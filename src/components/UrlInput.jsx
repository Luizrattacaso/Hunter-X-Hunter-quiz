export default function UrlInput({ value, onChange, parsed }) {
  const trimmed = value.trim()
  return (
    <div className="field">
      <label htmlFor="result-url" className="field-label">Link do resultado</label>
      <input
        id="result-url"
        type="text"
        className="input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="https://www.16personalities.com/enfj-t"
        autoComplete="off"
        spellCheck="false"
        aria-describedby="result-url-feedback"
      />
      <p className="feedback" id="result-url-feedback" role="status" aria-live="polite">
        {trimmed && parsed && (
          <span className="ok">✓ Detectado: {parsed.type}{parsed.identity ? `-${parsed.identity}` : ''}</span>
        )}
        {trimmed && !parsed && (
          <span className="err">Não encontrei um tipo MBTI neste texto. Confira o link ou escolha o tipo abaixo.</span>
        )}
      </p>
      <p className="muted small">O link é lido apenas como texto, no seu navegador. Nada é enviado nem acessado.</p>
    </div>
  )
}
