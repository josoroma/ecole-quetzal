import { motion } from 'motion/react'

import type { AngleExplorerProtractorProps } from '@/lib/labs/angle-explorer/types'

/** The half-disc scale laid on the angle: a tick every 5°, a number every 30°. */
export const AngleExplorerProtractor = ({
  protractor,
}: AngleExplorerProtractorProps) => (
  <motion.g
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className='pointer-events-none'
  >
    <path
      d={protractor.outline}
      strokeWidth={1.5}
      className='fill-card/80 stroke-foreground/35'
    />
    {protractor.ticks.map((tick) => (
      <line
        key={tick.key}
        x1={tick.x1}
        y1={tick.y1}
        x2={tick.x2}
        y2={tick.y2}
        strokeWidth={tick.isMajor ? 1.5 : 1}
        className={
          tick.isMajor ? 'stroke-foreground/70' : 'stroke-foreground/40'
        }
      />
    ))}
    {protractor.labels.map((label) => (
      <text
        key={label.key}
        x={label.x}
        y={label.y}
        textAnchor='middle'
        dominantBaseline='central'
        className='fill-muted-foreground font-mono text-[10px]'
      >
        {label.text}
      </text>
    ))}
  </motion.g>
)
