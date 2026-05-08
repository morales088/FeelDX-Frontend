const RANK = { low: 0, medium: 1, high: 2 }

const DARK_FLOORING = new Set(['vinyl', 'concrete'])
const DARK_WALLS = new Set(['dark'])
const MARBLE_CATS = ['flooring', 'benchtop', 'table']
const TIMBER_IDS = new Set(['timber', 'timber_veneer', 'timber_frame'])

export function generateSummary(room, sel, { cats, mats, clabels, costs }) {
  const roomCats = cats[room] || []
  const filled = roomCats.filter(c => sel[c])
  const missing = roomCats.filter(c => !sel[c])

  const materials = filled.map(cat => {
    const mat = (mats[cat] || []).find(m => m.id === sel[cat])
    const cost = costs[`${cat}:${sel[cat]}`] ?? 'medium'
    return { cat, mat, cost }
  }).filter(m => m.mat)

  let overallCost = 'low'
  if (materials.length > 0) {
    const scores = materials.map(m => RANK[m.cost])
    const avg = scores.reduce((a, b) => a + b, 0) / scores.length
    const highCount = scores.filter(s => s === 2).length
    if (highCount >= 2 || avg >= 1.5) overallCost = 'high'
    else if (highCount >= 1 || avg >= 0.8) overallCost = 'medium'
  }

  const issues = []
  const notes = []

  if (DARK_FLOORING.has(sel.flooring) && DARK_WALLS.has(sel.wall_finish)) {
    issues.push('Dark flooring and dark walls will make the room feel smaller and dimmer — consider more lighting or a lighter accent element.')
  }

  const marbleSurfaces = MARBLE_CATS.filter(c => sel[c] === 'marble')
  if (marbleSurfaces.length >= 2) {
    const labels = marbleSurfaces.map(c => (clabels[c] || c).toLowerCase()).join(' and ')
    issues.push(`Marble on ${labels} — multiple marble surfaces increase cost significantly and can feel overwhelming.`)
  }

  if (materials.some(m => m.cost === 'high' && m.mat?.id === 'marble')) {
    notes.push('Marble is a premium material — factor in ongoing sealing and maintenance costs.')
  }

  if (sel.lighting === 'recessed') {
    notes.push('Recessed lighting requires ceiling work — budget for installation beyond the fitting cost.')
  }

  const timberCount = roomCats.filter(c => TIMBER_IDS.has(sel[c])).length
  if (timberCount >= 2) {
    notes.push('Multiple timber elements create a warm, cohesive palette.')
  }

  if (materials.filter(m => m.cost === 'high').length >= 3) {
    notes.push('Three or more premium selections — ensure the full project budget supports this specification.')
  }

  const recommendations = []

  if (missing.includes('lighting')) {
    recommendations.push('Add a lighting selection — it is essential and significantly affects mood and functionality.')
  }

  if (missing.length > 0 && missing.length <= 3) {
    const labels = missing.map(c => (clabels[c] || c).toLowerCase()).join(', ')
    recommendations.push(`Complete remaining selections: ${labels}.`)
  }

  if (overallCost === 'high') {
    recommendations.push('Substitute one high-cost material (e.g. engineered stone instead of marble) to reduce the overall budget.')
  }

  if (DARK_FLOORING.has(sel.flooring) && !sel.lighting) {
    recommendations.push('Dark flooring with no lighting selected — choose a lighting type to prevent the space feeling closed in.')
  }

  if (missing.length === 0 && issues.length === 0) {
    recommendations.push('All selections are complete with no conflicts — ready to share with your designer or builder.')
  } else if (missing.length === 0 && issues.length > 0) {
    recommendations.push('Resolve the compatibility notes above before finalising the specification.')
  }

  return { room, materials, missing, overallCost, issues, notes, recommendations }
}
