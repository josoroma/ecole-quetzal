import type { Metadata } from 'next'

import { MentalView } from '@/components/mental/mental-view'
import { MENTAL_TEXT } from '@/lib/mental/constants'

export const metadata: Metadata = {
  title: MENTAL_TEXT.eyebrow.es,
  description: MENTAL_TEXT.summary.es,
}

const CalculMentalPage = () => <MentalView locale='es' />

export default CalculMentalPage
