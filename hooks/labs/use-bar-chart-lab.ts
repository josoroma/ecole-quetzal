import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { buildBarChart, initialBarChart } from '@/lib/labs/bar-chart/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** The bar chart: build it from the table, then answer questions about it. */
export const useBarChartLab = (spec: LabSpecOf<'bar-chart'>) => {
  const locale = useLocale()
  const [state, setState] = useState(() => initialBarChart(spec))

  return buildBarChart(spec, state, locale, setState)
}
