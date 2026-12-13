'use client'

import { CartesLabHost } from '@/components/labs/cartes-lab-host'
import { FrancaisLabHost } from '@/components/labs/francais-lab-host'
import { HistoireLabHost } from '@/components/labs/histoire-lab-host'
import { LanguesLabHost } from '@/components/labs/langues-lab-host'
import { MathsAreaLabHost } from '@/components/labs/maths-area-lab-host'
import { MathsCalcLabHost } from '@/components/labs/maths-calc-lab-host'
import { MathsGeometryLabHost } from '@/components/labs/maths-geometry-lab-host'
import { MathsMeasureLabHost } from '@/components/labs/maths-measure-lab-host'
import { MathsMentalLabHost } from '@/components/labs/maths-mental-lab-host'
import { MathsNumberLabHost } from '@/components/labs/maths-number-lab-host'
import { MethodeLabHost } from '@/components/labs/methode-lab-host'
import { SciencesBodyLabHost } from '@/components/labs/sciences-body-lab-host'
import { SciencesLifeLabHost } from '@/components/labs/sciences-life-lab-host'
import { SciencesMatterLabHost } from '@/components/labs/sciences-matter-lab-host'
import { SciencesPhysicsLabHost } from '@/components/labs/sciences-physics-lab-host'
import { SciencesTechLabHost } from '@/components/labs/sciences-tech-lab-host'
import { LabPending } from '@/components/labs/lab-pending'
import { useLocale } from '@/hooks/use-locale'
import type { LabHostProps } from '@/lib/labs/types'
import { isLabReady } from '@/lib/labs/utils'

/** Draws the lab a lesson asks for, whatever its subject. */
export const LabHost = ({ spec }: LabHostProps) => {
  const locale = useLocale()

  return (
    <>
      <MathsNumberLabHost spec={spec} />
      <MathsMentalLabHost spec={spec} />
      <MathsCalcLabHost spec={spec} />
      <MathsMeasureLabHost spec={spec} />
      <MathsGeometryLabHost spec={spec} />
      <MathsAreaLabHost spec={spec} />
      <FrancaisLabHost spec={spec} />
      <LanguesLabHost spec={spec} />
      <MethodeLabHost spec={spec} />
      <HistoireLabHost spec={spec} />
      <CartesLabHost spec={spec} />
      <SciencesMatterLabHost spec={spec} />
      <SciencesTechLabHost spec={spec} />
      <SciencesPhysicsLabHost spec={spec} />
      <SciencesLifeLabHost spec={spec} />
      <SciencesBodyLabHost spec={spec} />
      {!isLabReady(spec.id) && <LabPending locale={locale} />}
    </>
  )
}
