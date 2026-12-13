import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import {
  buildEnergyChain,
  initialEnergyChain,
} from '@/lib/labs/energy-chain/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** The energy chain: a source, a converter, the energy used at the end. */
export const useEnergyChainLab = (spec: LabSpecOf<'energy-chain'>) => {
  const locale = useLocale()
  const [state, setState] = useState(initialEnergyChain)

  return buildEnergyChain(spec, state, locale, setState)
}
