import { useState, useEffect } from 'react'
import RoomSelector from './components/RoomSelector'
import MaterialsPanel from './components/MaterialsPanel'
import AISummaryPanel from './components/AISummaryPanel'
import { getRooms, generateAnalysis } from './services/api'
import { generateSummary } from './utils/aiSummary'
import './styles/app.css'

function deriveData(roomsFromApi) {
  const rooms = roomsFromApi.map(r => ({ id: r.id, label: r.label, code: r.code }))
  const cats = {}
  const mats = {}
  const clabels = {}
  const costs = {}
  roomsFromApi.forEach(room => {
    cats[room.id] = room.categories.map(c => c.id)
    room.categories.forEach(cat => {
      clabels[cat.id] = cat.label
      mats[cat.id] = cat.options
      cat.options.forEach(opt => {
        costs[`${cat.id}:${opt.id}`] = opt.cost
      })
    })
  })
  return { rooms, cats, mats, clabels, costs }
}

function App() {
  const [apiData, setApiData] = useState(null)
  const [loadError, setLoadError] = useState(false)
  const [activeRoom, setActiveRoom] = useState('kitchen')
  const [sel, setSel] = useState({})
  const [summary, setSummary] = useState(null)
  const [analysing, setAnalysing] = useState(false)
  const [analyseError, setAnalyseError] = useState(null)

  useEffect(() => {
    getRooms()
      .then(data => setApiData(deriveData(data)))
      .catch(() => setLoadError(true))
  }, [])

  const { rooms, cats, mats, clabels, costs } = apiData || {
    rooms: [], cats: {}, mats: {}, clabels: {}, costs: {},
  }

  function pickRoom(id) {
    setActiveRoom(id)
    setSel({})
    setSummary(null)
  }

  function pickMat(cat, id) {
    setSel(prev => ({ ...prev, [cat]: prev[cat] === id ? null : id }))
    setSummary(null)
  }

  async function handleGenerate() {
    setAnalysing(true)
    setSummary(null)
    setAnalyseError(null)
    const data = { cats, mats, clabels, costs }
    try {
      setSummary(await generateAnalysis(activeRoom, sel, data))
    } catch (err) {
      setAnalyseError(err.message || 'Backend unavailable — showing local analysis')
      setSummary(generateSummary(activeRoom, sel, data))
    } finally {
      setAnalysing(false)
    }
  }

  if (loadError) {
    return (
      <div className="arch">
        <div className="title-block">
          <span className="proj-name">FEELDX — ROOM SPECIFICATION ASSISTANT</span>
        </div>
        <div className="rule" />
        <div style={{ padding: '32px 20px', color: 'var(--mt)', fontSize: 11 }}>
          UNABLE TO CONNECT — ensure the backend is running on port 3000
        </div>
      </div>
    )
  }

  if (!apiData) {
    return (
      <div className="arch">
        <div className="title-block">
          <span className="proj-name">FEELDX — ROOM SPECIFICATION ASSISTANT</span>
        </div>
        <div className="rule" />
        <div style={{ padding: '32px 20px', color: 'var(--mt)', fontSize: 11, letterSpacing: '.12em' }}>
          LOADING...
        </div>
      </div>
    )
  }

  return (
    <div className="arch">
      <div className="title-block">
        <span className="proj-name">FEELDX — ROOM SPECIFICATION ASSISTANT</span>
        <span className="proj-ref">REF: FDX-2026-001</span>
      </div>
      <div className="rule" />

      <div className="layout">
        <RoomSelector rooms={rooms} activeRoom={activeRoom} onPickRoom={pickRoom} />
        <MaterialsPanel
          activeRoom={activeRoom}
          cats={cats}
          mats={mats}
          clabels={clabels}
          sel={sel}
          onPickMat={pickMat}
        />
      </div>

      <div className="rule" />
      <AISummaryPanel
        activeRoom={activeRoom}
        cats={cats}
        mats={mats}
        clabels={clabels}
        sel={sel}
        summary={summary}
        loading={analysing}
        error={analyseError}
        onGenerate={handleGenerate}
      />
    </div>
  )
}

export default App
