import { SIXIEME_ANGLAIS } from '@/lib/content/6e/anglais/constants'
import { SIXIEME_FRANCAIS } from '@/lib/content/6e/francais/constants'
import { SIXIEME_HISTOIRE_GEO } from '@/lib/content/6e/histoire-geo/constants'
import { SIXIEME_MATHEMATIQUES } from '@/lib/content/6e/mathematiques/constants'
import { SIXIEME_METHODOLOGIE } from '@/lib/content/6e/methodologie/constants'
import { SIXIEME_SCIENCES } from '@/lib/content/6e/sciences/constants'
import { CM2_ANGLAIS } from '@/lib/content/cm2/anglais/constants'
import { CM2_FRANCAIS } from '@/lib/content/cm2/francais/constants'
import { CM2_HISTOIRE_GEO } from '@/lib/content/cm2/histoire-geo/constants'
import { CM2_MATHEMATIQUES } from '@/lib/content/cm2/mathematiques/constants'
import { CM2_METHODOLOGIE } from '@/lib/content/cm2/methodologie/constants'
import { CM2_SCIENCES } from '@/lib/content/cm2/sciences/constants'
import type { SubjectCourse } from '@/lib/content/schema'

/**
 * Every subject of every level, in the order the menus show them. Server-side
 * only: pages read it and hand the pieces they need to client components.
 */
export const COURSES: SubjectCourse[] = [
  CM2_MATHEMATIQUES,
  CM2_FRANCAIS,
  CM2_HISTOIRE_GEO,
  CM2_SCIENCES,
  CM2_ANGLAIS,
  CM2_METHODOLOGIE,
  SIXIEME_MATHEMATIQUES,
  SIXIEME_FRANCAIS,
  SIXIEME_HISTOIRE_GEO,
  SIXIEME_SCIENCES,
  SIXIEME_ANGLAIS,
  SIXIEME_METHODOLOGIE,
]
