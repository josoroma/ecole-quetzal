import type { ClassificationAnimalProps } from '@/lib/labs/classification/types'

/** One animal of the collection, drawn from its list of shapes in a box of 48 by 40. */
export const ClassificationAnimal = ({ shapes }: ClassificationAnimalProps) => (
  <>
    {shapes.map((shape) =>
      'd' in shape ? (
        <path
          key={shape.key}
          d={shape.d}
          strokeLinecap='round'
          strokeLinejoin='round'
          className={shape.tone}
        />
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
  </>
)
