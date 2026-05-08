const API_URL = import.meta.env.VITE_API_URL
const API_KEY = import.meta.env.VITE_API_SECRET_KEY

const COST_LEVEL_MAP = { High: 'high', Medium: 'medium', Low: 'low', Mixed: 'high', Unknown: 'low' }

const headers = {
  'Content-Type': 'application/json',
  'x-api-key': API_KEY,
}

export async function getRooms() {
  const res = await fetch(`${API_URL}/api/rooms`, { headers })
  if (!res.ok) throw new Error('Failed to load rooms')
  return res.json()
}

function normalize(data, room, sel, { mats, clabels, costs }) {
  const cats = Object.keys(mats).filter(cat =>
    (data.missing || []).includes(clabels[cat]) ||
    sel[cat] != null
  )

  const allCatIds = Object.entries(mats)
    .filter(([, opts]) => opts.some(o => true))
    .map(([id]) => id)

  const materials = allCatIds
    .filter(cat => sel[cat] && mats[cat])
    .map(cat => {
      const mat = mats[cat].find(m => m.id === sel[cat])
      const cost = costs[`${cat}:${sel[cat]}`] ?? 'medium'
      return { cat, mat, cost }
    })
    .filter(m => m.mat)

  const labelToId = Object.fromEntries(
    Object.entries(clabels).map(([id, label]) => [label, id])
  )
  const knownCatIds = new Set(Object.keys(mats))
  const missing = (data.missing || [])
    .map(label => labelToId[label] ?? label)
    .filter(id => knownCatIds.has(id))

  return {
    room: data.room,
    materials,
    missing,
    overallCost: COST_LEVEL_MAP[data.costLevel] ?? 'medium',
    issues: data.issues || [],
    notes: [],
    recommendations: [...(data.recommendations || []), ...(data.nextActions || [])],
  }
}

export async function generateAnalysis(room, sel, data) {
  const res = await fetch(`${API_URL}/api/summary`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      room,
      selections: Object.fromEntries(
        Object.entries(sel).map(([k, v]) => [k, v ?? null])
      ),
    }),
  })
  if (!res.ok) throw new Error('Analysis failed')
  const apiData = await res.json()
  return normalize(apiData, room, sel, data)
}
