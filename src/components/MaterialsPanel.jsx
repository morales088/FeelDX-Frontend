import SelectionCard from './SelectionCard'

export default function MaterialsPanel({ activeRoom, cats, mats, clabels, sel, onPickMat }) {
  const roomCats = cats[activeRoom] || []
  return (
    <div className="mats-col">
      {roomCats.map(cat => (
        <div key={cat} className="cat-sec">
          <div className="cat-ttl">{(clabels[cat] || cat).toUpperCase()}</div>
          <div className="sw-row">
            {(mats[cat] || []).map(m => (
              <SelectionCard
                key={m.id}
                mat={m}
                selected={sel[cat] === m.id}
                onClick={() => onPickMat(cat, m.id)}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
