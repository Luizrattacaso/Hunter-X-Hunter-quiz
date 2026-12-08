// Step progress: numbered steps with a filling bar. Text carries the state, not only colour.
export default function ProgressIndicator({ steps, current }) {
  const pct = steps.length > 1 ? (current / (steps.length - 1)) * 100 : 100
  return (
    <nav className="progress" aria-label="Progresso da análise">
      <p className="sr-only" role="status" aria-live="polite">Etapa {current + 1} de {steps.length}: {steps[current]}</p>
      <div className="progress-track" aria-hidden="true"><div className="progress-fill" style={{ width: `${pct}%` }} /></div>
      <ol className="progress-steps">
        {steps.map((label, i) => (
          <li key={label} className={i < current ? 'is-done' : i === current ? 'is-current' : ''} aria-current={i === current ? 'step' : undefined}>
            <span className="progress-num">{i < current ? '✓' : i + 1}</span>
            <span className="progress-label">{label}</span>
            <span className="sr-only">{i < current ? ' (concluída)' : i === current ? ' (etapa atual)' : ''}</span>
          </li>
        ))}
      </ol>
    </nav>
  )
}
