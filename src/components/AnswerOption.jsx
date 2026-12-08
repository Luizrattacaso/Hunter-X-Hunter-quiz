// Selectable option (toggle button). Selection is shown by a check mark + border, not colour alone.
// Arrow keys move focus between the options of the same group (Enter/Space select, native to <button>).
function moveFocus(e) {
  const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
  if (!dir) return
  const group = e.currentTarget.closest('[role="group"]')
  if (!group) return
  const items = [...group.querySelectorAll('button.option:not(:disabled)')]
  const next = items[(items.indexOf(e.currentTarget) + dir + items.length) % items.length]
  if (next) { e.preventDefault(); next.focus() }
}

export default function AnswerOption({ selected, onSelect, children, sub, compact = false }) {
  return (
    <button
      type="button"
      className={`option${selected ? ' is-selected' : ''}${compact ? ' option--compact' : ''}`}
      aria-pressed={selected}
      onClick={onSelect}
      onKeyDown={moveFocus}
    >
      <span className="option-main">{children}</span>
      {sub && <span className="option-sub">{sub}</span>}
      <span className="option-check" aria-hidden="true">{selected ? '✓' : ''}</span>
    </button>
  )
}
