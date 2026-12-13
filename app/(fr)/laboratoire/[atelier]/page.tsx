import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { LabPageView } from '@/components/laboratory/lab-page-view'
import { tx } from '@/lib/i18n/utils'
import type { LaboratoryParams } from '@/lib/laboratory/types'
import {
  findLabEntry,
  labNeighbours,
  laboratoryParams,
} from '@/lib/laboratory/utils'

export const dynamicParams = false

export const generateStaticParams = () => laboratoryParams()

export const generateMetadata = async ({
  params,
}: LaboratoryParams): Promise<Metadata> => {
  const { atelier } = await params
  const entry = findLabEntry(atelier)
  if (!entry) return {}
  return {
    title: tx(entry.title, 'fr'),
    description: tx(entry.summary, 'fr'),
  }
}

const LabPage = async ({ params }: LaboratoryParams) => {
  const { atelier } = await params
  const entry = findLabEntry(atelier)
  if (!entry) notFound()
  const neighbours = labNeighbours(entry)

  return (
    <LabPageView
      entry={entry}
      previous={neighbours.previous}
      next={neighbours.next}
      locale='fr'
    />
  )
}

export default LabPage
