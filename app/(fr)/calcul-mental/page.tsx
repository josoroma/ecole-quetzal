import type { Metadata } from 'next'

import { MentalView } from '@/components/mental/mental-view'
import { MENTAL_TEXT } from '@/lib/mental/constants'

export const metadata: Metadata = {
  title: MENTAL_TEXT.eyebrow.fr,
  description: MENTAL_TEXT.summary.fr,
}

const CalculMentalPage = () => <MentalView locale='fr' />

export default CalculMentalPage
