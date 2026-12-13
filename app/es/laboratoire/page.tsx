import type { Metadata } from 'next'

import { LaboratoryView } from '@/components/laboratory/laboratory-view'
import { LABORATORY_TEXT } from '@/lib/laboratory/constants'

export const metadata: Metadata = {
  title: LABORATORY_TEXT.eyebrow.es,
  description: LABORATORY_TEXT.summary.es,
}

const LaboratoryPage = () => <LaboratoryView locale='es' />

export default LaboratoryPage
