import type { PlantGrowthShapesProps } from '@/lib/labs/plant-growth/types'

/** The seed and plant of one pot, drawn from simple shapes. */
export const PlantGrowthShapes = ({ shapes }: PlantGrowthShapesProps) => (
  <g className='pointer-events-none'>
    {shapes.map((shape) =>
      'd' in shape ? (
        <path key={shape.key} d={shape.d} className={shape.tone} />
      ) : (
        <ellipse
          key={shape.key}
          cx={shape.cx}
          cy={shape.cy}
          rx={shape.rx}
          ry={shape.ry}
          className={shape.tone}
        />
      ),
    )}
  </g>
)
