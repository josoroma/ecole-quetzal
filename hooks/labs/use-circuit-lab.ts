import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { buildCircuit, initialCircuit } from '@/lib/labs/circuit/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** A battery, bulbs and wires: closed loops, conductors, series and parallel. */
export const useCircuitLab = (spec: LabSpecOf<'circuit'>) => {
  const locale = useLocale()
  const [state, setState] = useState(initialCircuit)

  return buildCircuit(spec, state, locale, setState)
}
