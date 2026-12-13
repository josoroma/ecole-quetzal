import { SUBJECT_STYLES } from '@/lib/course/constants'
import type { FigureFrameProps } from '@/lib/content/types'
import { cn } from '@/lib/utils'

/** The card around every lab, drawing, table and set of questions. */
export const FigureFrame = ({
  title,
  kind,
  caption,
  subject,
  children,
  className,
}: FigureFrameProps) => (
  <figure
    className={cn(
      'overflow-hidden rounded-4xl bg-card text-card-foreground shadow-md ring-1 ring-foreground/5 dark:ring-foreground/10',
      className,
    )}
  >
    <header className='px-5 pt-4 pb-3'>
      <p
        className={cn(
          'font-mono text-[11px] tracking-widest uppercase',
          subject ? SUBJECT_STYLES[subject].text : 'text-signal',
        )}
      >
        {kind}
      </p>
      <p className='mt-1 font-heading text-lg font-semibold tracking-tight text-balance'>
        {title}
      </p>
    </header>
    {children}
    {caption && (
      <figcaption className='border-t px-5 py-3.5 text-sm leading-6 text-muted-foreground'>
        {caption}
      </figcaption>
    )}
  </figure>
)
