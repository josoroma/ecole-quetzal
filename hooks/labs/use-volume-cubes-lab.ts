import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import type { LabSpecOf } from '@/lib/labs/types'
import {
  buildVolumeCubes,
  initialVolumeCubes,
} from '@/lib/labs/volume-cubes/utils'

/** The block of unit cubes: three sides to set, layers to lift apart, a volume to reach. */
export const useVolumeCubesLab = (spec: LabSpecOf<'volume-cubes'>) => {
  const locale = useLocale()
  const [state, setState] = useState(initialVolumeCubes)

  return buildVolumeCubes(spec, state, locale, setState)
}
