// Selectable option (toggle button). Selection is shown by a check mark + border, not colour alone.
export default function AnswerOption({ selected, onSelect, children, sub, compact = false }) {
  return (
    <button
      type="button"
      className={`option${selected ? ' is-selected' : ''}${compact ? ' option--compact' : ''}`}
      aria-pressed={selected}
      onClick={onSelect}
    >
      <span className="option-main">{children}</span>
      {sub && <span className="option-sub">{sub}</span>}
      <span className="option-check" aria-hidden="true">{selected ? '✓' : ''}</span>
    </button>
  )
}
