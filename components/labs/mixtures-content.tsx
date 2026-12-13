import type { MixturesContentProps } from '@/lib/labs/mixtures/types'

/** The layers and grains inside one container. */
export const MixturesContent = ({ content }: MixturesContentProps) => (
  <>
    {content.bands.map((band) => (
      <rect
        key={band.key}
        x={band.x}
        y={band.y}
        width={band.width}
        height={band.height}
        className={`${band.tone} transition-all duration-500`}
      />
    ))}
    {content.grains.map((grain) => (
      <circle
        key={grain.key}
        cx={grain.x}
        cy={grain.y}
        r={grain.r}
        strokeWidth={0.6}
        className={grain.tone}
      />
    ))}
  </>
)
