export const ROOMS = [
  { id: 'kitchen', label: 'Kitchen', code: 'KT-01' },
  { id: 'bathroom', label: 'Bathroom', code: 'BT-01' },
  { id: 'living', label: 'Living room', code: 'LR-01' },
  { id: 'bedroom', label: 'Bedroom', code: 'BD-01' },
  { id: 'laundry', label: 'Laundry', code: 'LY-01' },
]

export const CATS = {
  kitchen: ['flooring', 'wall_finish', 'benchtop', 'cabinetry', 'lighting'],
  bathroom: ['flooring', 'wall_finish', 'benchtop', 'cabinetry', 'lighting'],
  living: ['flooring', 'wall_finish', 'sofa', 'table', 'lighting'],
  bedroom: ['flooring', 'wall_finish', 'bed', 'lighting'],
  laundry: ['flooring', 'wall_finish', 'cabinetry', 'lighting'],
}

export const CLABELS = {
  flooring: 'Flooring',
  wall_finish: 'Wall finish',
  benchtop: 'Benchtop',
  cabinetry: 'Cabinetry',
  sofa: 'Sofa',
  table: 'Table',
  bed: 'Bed frame',
  lighting: 'Lighting',
}

export const MATS = {
  flooring: [
    { id: 'timber', label: 'Timber', code: 'FL-001', color: '#C8905A' },
    { id: 'marble', label: 'Marble', code: 'FL-002', color: '#DCDAD4' },
    { id: 'vinyl', label: 'Vinyl', code: 'FL-003', color: '#7A8C88' },
    { id: 'concrete', label: 'Concrete', code: 'FL-004', color: '#908C86' },
  ],
  wall_finish: [
    { id: 'white', label: 'White paint', code: 'WF-001', color: '#ECEAE6' },
    { id: 'dark', label: 'Dark paint', code: 'WF-002', color: '#2A2826' },
    { id: 'timber', label: 'Timber panel', code: 'WF-003', color: '#B48258' },
    { id: 'tile', label: 'Tile', code: 'WF-004', color: '#B8C4C8' },
  ],
  benchtop: [
    { id: 'marble', label: 'Marble', code: 'BT-001', color: '#D4D0C8' },
    { id: 'laminate', label: 'Laminate', code: 'BT-002', color: '#C4B496' },
    { id: 'stone', label: 'Stone', code: 'BT-003', color: '#908580' },
    { id: 'timber', label: 'Timber', code: 'BT-004', color: '#BC8A56' },
  ],
  cabinetry: [
    { id: 'white_gloss', label: 'White gloss', code: 'CB-001', color: '#EEECEA' },
    { id: 'timber_veneer', label: 'Timber veneer', code: 'CB-002', color: '#C09268' },
    { id: 'dark_matte', label: 'Dark matte', code: 'CB-003', color: '#2E2A28' },
  ],
  sofa: [
    { id: 'linen', label: 'Linen', code: 'SF-001', color: '#D8D0C0' },
    { id: 'leather', label: 'Leather', code: 'SF-002', color: '#8A6040' },
    { id: 'velvet', label: 'Velvet', code: 'SF-003', color: '#7A7890' },
  ],
  table: [
    { id: 'timber', label: 'Timber', code: 'TB-001', color: '#B88050' },
    { id: 'glass', label: 'Glass', code: 'TB-002', color: '#C8D4D8' },
    { id: 'marble', label: 'Marble', code: 'TB-003', color: '#D8D4CC' },
  ],
  bed: [
    { id: 'upholstered', label: 'Upholstered', code: 'BD-001', color: '#C8C0B0' },
    { id: 'timber_frame', label: 'Timber frame', code: 'BD-002', color: '#B07A48' },
    { id: 'metal_frame', label: 'Metal frame', code: 'BD-003', color: '#909090' },
  ],
  lighting: [
    { id: 'pendant', label: 'Pendant', code: 'LT-001', color: '#D0C49A' },
    { id: 'recessed', label: 'Recessed', code: 'LT-002', color: '#D8D6D0' },
    { id: 'track', label: 'Track', code: 'LT-003', color: '#A4A09C' },
    { id: 'floor_lamp', label: 'Floor lamp', code: 'LT-004', color: '#C8B882' },
  ],
}
