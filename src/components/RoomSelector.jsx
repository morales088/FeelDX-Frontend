import { PLANS } from '../data/plans'

export default function RoomSelector({ rooms, activeRoom, onPickRoom }) {
  return (
    <div className="rooms-col">
      <div className="rooms-hdr">Room</div>
      {rooms.map(r => (
        <button
          key={r.id}
          className={`room-btn${r.id === activeRoom ? ' sel' : ''}`}
          onClick={() => onPickRoom(r.id)}
        >
          <div className="r-icon">{PLANS[r.id]}</div>
          <div>
            <span className="r-name">{r.label}</span>
            <span className="r-code">{r.code}</span>
          </div>
        </button>
      ))}
    </div>
  )
}
