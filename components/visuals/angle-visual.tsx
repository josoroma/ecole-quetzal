import { ANGLE_SIZE } from '@/lib/visuals/constants'
import type { AngleVisualProps } from '@/lib/visuals/types'
import { angleArc, angleArm, polar, rightAngleMark } from '@/lib/visuals/utils'
import { cn } from '@/lib/utils'

/** Two arms from one vertex, with the arc (or the square of a right angle). */
export const AngleVisual = ({
  degrees,
  label,
  className,
}: AngleVisualProps) => {
  const arm = angleArm(degrees)
  const base = angleArm(0)
  const text = polar(ANGLE_SIZE / 2, ANGLE_SIZE / 2, 46, degrees / 2)

  return (
    <svg
      viewBox={`0 0 ${ANGLE_SIZE} ${ANGLE_SIZE}`}
      role='img'
      aria-label={label ?? `${degrees}°`}
      className={cn('h-auto w-full max-w-48', className)}
    >
      {degrees === 90 ? (
        <path
          d={rightAngleMark(16)}
          fill='none'
          strokeWidth={2}
          className='stroke-maths'
        />
      ) : (
        <path
          d={angleArc(degrees, 26)}
          fill='none'
          strokeWidth={2.5}
          className='stroke-maths'
        />
      )}
      <line
        x1={ANGLE_SIZE / 2}
        y1={ANGLE_SIZE / 2}
        x2={base.x}
        y2={base.y}
        strokeWidth={3}
        strokeLinecap='round'
        className='stroke-foreground/80'
      />
      <line
        x1={ANGLE_SIZE / 2}
        y1={ANGLE_SIZE / 2}
        x2={arm.x}
        y2={arm.y}
        strokeWidth={3}
        strokeLinecap='round'
        className='stroke-foreground/80'
      />
      <circle
        cx={ANGLE_SIZE / 2}
        cy={ANGLE_SIZE / 2}
        r={4}
        className='fill-foreground'
      />
      {label && (
        <text
          x={text.x}
          y={text.y}
          textAnchor='middle'
          dominantBaseline='middle'
          className='fill-maths font-mono text-[13px] font-semibold'
        >
          {label}
        </text>
      )}
    </svg>
  )
}
