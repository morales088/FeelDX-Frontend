export default function SelectionCard({ mat, selected, onClick }) {
  return (
    <div className={`sw${selected ? ' sel' : ''}`} onClick={onClick}>
      <span className="chip" style={{ background: mat.color }} />
      <div className="sw-info">
        <span className="sw-name">{mat.label}</span>
        <span className="sw-code">{mat.code}</span>
      </div>
    </div>
  )
}
