import type { Metadata } from 'next'

import { LaboratoryView } from '@/components/laboratory/laboratory-view'
import { LABORATORY_TEXT } from '@/lib/laboratory/constants'

export const metadata: Metadata = {
  title: LABORATORY_TEXT.eyebrow.fr,
  description: LABORATORY_TEXT.summary.fr,
}

const LaboratoryPage = () => <LaboratoryView locale='fr' />

export default LaboratoryPage
