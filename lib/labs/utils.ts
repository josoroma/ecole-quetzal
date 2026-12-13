import { LAB_GALLERY } from '@/lib/labs/gallery/constants'
import type { LabId } from '@/lib/labs/types'

/** A lab is built once its group's gallery lists it. Until then lessons show a "coming soon" card. */
export const isLabReady = (id: LabId) =>
  LAB_GALLERY.some((item) => item.spec.id === id)
