import type { LabStageProps } from '@/lib/controls/types'
import { cn } from '@/lib/utils'

/** The drawing area of a lab: full width, soft background, drawing centred. */
export const LabStage = ({ children, className }: LabStageProps) => (
  <div
    className={cn(
      'relative flex items-center justify-center overflow-hidden border-y bg-background/70 px-3 py-5 sm:px-6',
      className,
    )}
  >
    {children}
  </div>
)
