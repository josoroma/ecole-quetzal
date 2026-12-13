import { CARTES_GALLERY } from '@/lib/labs/gallery/cartes/constants'
import { FRANCAIS_GALLERY } from '@/lib/labs/gallery/francais/constants'
import { HISTOIRE_GALLERY } from '@/lib/labs/gallery/histoire/constants'
import { LANGUES_GALLERY } from '@/lib/labs/gallery/langues/constants'
import { MATHS_AREA_GALLERY } from '@/lib/labs/gallery/maths-area/constants'
import { MATHS_CALC_GALLERY } from '@/lib/labs/gallery/maths-calc/constants'
import { MATHS_GEOMETRY_GALLERY } from '@/lib/labs/gallery/maths-geometry/constants'
import { MATHS_MEASURE_GALLERY } from '@/lib/labs/gallery/maths-measure/constants'
import { MATHS_MENTAL_GALLERY } from '@/lib/labs/gallery/maths-mental/constants'
import { MATHS_NUMBER_GALLERY } from '@/lib/labs/gallery/maths-number/constants'
import { METHODE_GALLERY } from '@/lib/labs/gallery/methode/constants'
import { SCIENCES_BODY_GALLERY } from '@/lib/labs/gallery/sciences-body/constants'
import { SCIENCES_LIFE_GALLERY } from '@/lib/labs/gallery/sciences-life/constants'
import { SCIENCES_MATTER_GALLERY } from '@/lib/labs/gallery/sciences-matter/constants'
import { SCIENCES_PHYSICS_GALLERY } from '@/lib/labs/gallery/sciences-physics/constants'
import { SCIENCES_TECH_GALLERY } from '@/lib/labs/gallery/sciences-tech/constants'
import type { LabGalleryItem } from '@/lib/labs/types'

/** Every lab card of the laboratory page, group after group. */
export const LAB_GALLERY: LabGalleryItem[] = [
  ...MATHS_NUMBER_GALLERY,
  ...MATHS_MENTAL_GALLERY,
  ...MATHS_CALC_GALLERY,
  ...MATHS_MEASURE_GALLERY,
  ...MATHS_GEOMETRY_GALLERY,
  ...MATHS_AREA_GALLERY,
  ...FRANCAIS_GALLERY,
  ...LANGUES_GALLERY,
  ...METHODE_GALLERY,
  ...HISTOIRE_GALLERY,
  ...CARTES_GALLERY,
  ...SCIENCES_MATTER_GALLERY,
  ...SCIENCES_TECH_GALLERY,
  ...SCIENCES_PHYSICS_GALLERY,
  ...SCIENCES_LIFE_GALLERY,
  ...SCIENCES_BODY_GALLERY,
]
