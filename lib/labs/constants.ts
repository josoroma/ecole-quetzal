import type { LabId } from '@/lib/labs/types'

/**
 * Which host component draws which lab. One group is one host file
 * (components/labs/<group>-lab-host.tsx) and one gallery list
 * (lib/labs/gallery/<group>/constants.ts).
 */
export const LAB_GROUPS = {
  'maths-number': [
    'place-value',
    'number-line',
    'fraction-bars',
    'decimal-grid',
  ],
  'maths-mental': ['mental-math'],
  'maths-calc': ['column-operation', 'division', 'proportion'],
  'maths-measure': ['unit-converter', 'clock', 'bar-chart'],
  'maths-geometry': ['angle-explorer', 'shape-explorer', 'symmetry'],
  'maths-area': ['area-grid', 'volume-cubes'],
  francais: ['tagger', 'word-builder', 'agreement'],
  langues: ['vocab-cards', 'dialogue', 'conjugator'],
  methode: ['timetable', 'memory-curve'],
  histoire: ['timeline', 'republic', 'europe-union'],
  cartes: ['france-map', 'world-map'],
  'sciences-matter': ['states-of-matter', 'water-cycle', 'mixtures'],
  'sciences-tech': ['energy-chain', 'gears', 'robot'],
  'sciences-physics': ['circuit', 'solar-system', 'earth-sun'],
  'sciences-life': ['classification', 'food-web', 'plant-growth'],
  'sciences-body': ['body'],
} as const satisfies Record<string, readonly LabId[]>
