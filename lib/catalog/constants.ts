import { CM2_MATHEMATIQUES } from '@/lib/content/cm2/mathematiques/constants'
import type { SubjectCourse } from '@/lib/content/schema'

/**
 * Every subject of every level, in the order the menus show them. Server-side
 * only: pages read it and hand the pieces they need to client components.
 */
export const COURSES: SubjectCourse[] = [CM2_MATHEMATIQUES]
