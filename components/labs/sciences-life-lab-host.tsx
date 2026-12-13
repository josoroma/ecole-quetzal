import { ClassificationLab } from '@/components/labs/classification-lab'
import { FoodWebLab } from '@/components/labs/food-web-lab'
import { PlantGrowthLab } from '@/components/labs/plant-growth-lab'
import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "sciences-life" group. Each lab is one line here. */
export const SciencesLifeLabHost = ({ spec }: LabHostProps) => (
  <>
    {spec.id === 'classification' && <ClassificationLab spec={spec} />}
    {spec.id === 'food-web' && <FoodWebLab spec={spec} />}
    {spec.id === 'plant-growth' && <PlantGrowthLab spec={spec} />}
  </>
)
