import { TONE_TEXT } from '@/lib/experiments/scene/constants'
import type { SceneLabelProps } from '@/lib/experiments/scene/types'
import { tx } from '@/lib/i18n/utils'
import { cn } from '@/lib/utils'

/** A short word on the drawing, with a halo so it reads over any part. */
export const SceneLabel = ({ part, locale }: SceneLabelProps) => (
  <text
    x={part.x}
    y={part.y}
    textAnchor={part.anchor ?? 'middle'}
    strokeWidth={3.5}
    strokeLinejoin='round'
    className={cn(
      'stroke-card text-[11px] font-semibold [paint-order:stroke]',
      TONE_TEXT[part.tone ?? 'encre'],
    )}
  >
    {tx(part.text, locale)}
  </text>
)
