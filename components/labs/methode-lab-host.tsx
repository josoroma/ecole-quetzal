import { MemoryCurveLab } from '@/components/labs/memory-curve-lab'
import { TimetableLab } from '@/components/labs/timetable-lab'
import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "methode" group. Each lab is one line here. */
export const MethodeLabHost = ({ spec }: LabHostProps) => (
  <>
    {spec.id === 'timetable' && <TimetableLab spec={spec} />}
    {spec.id === 'memory-curve' && <MemoryCurveLab spec={spec} />}
  </>
)
