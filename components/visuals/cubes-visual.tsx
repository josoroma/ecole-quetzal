import { CUBE_FACE_STYLES } from '@/lib/visuals/constants'
import type { CubesVisualProps } from '@/lib/visuals/types'
import { cubeFaces, cubeViewBox } from '@/lib/visuals/utils'
import { cn } from '@/lib/utils'

/** A block of unit cubes seen from above and from the front. */
export const CubesVisual = ({
  length,
  width,
  height,
  className,
}: CubesVisualProps) => (
  <svg
    viewBox={cubeViewBox(length, width, height)}
    role='img'
    aria-label={`${length} × ${width} × ${height}`}
    className={cn('h-auto w-full max-w-64', className)}
  >
    {cubeFaces(length, width, height).map((face) => (
      <polygon
        key={face.key}
        points={face.points}
        strokeWidth={1}
        strokeLinejoin='round'
        className={cn('stroke-background', CUBE_FACE_STYLES[face.face])}
      />
    ))}
  </svg>
)
