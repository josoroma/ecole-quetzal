import type { WritingPanelProps } from '@/lib/writing/types'

/** One card of the workshop: a small label, a title, a hint, the content. */
export const WritingPanel = ({
  kind,
  title,
  hint,
  children,
}: WritingPanelProps) => (
  <section className='rounded-3xl bg-card px-5 py-5 ring-1 ring-foreground/5 sm:px-6 dark:ring-foreground/10'>
    <p className='font-mono text-[11px] tracking-widest text-francais uppercase'>
      {kind}
    </p>
    <h2 className='mt-1 font-heading text-xl font-semibold text-balance'>
      {title}
    </h2>
    {hint && (
      <p className='mt-1 max-w-[62ch] text-[0.95rem] leading-6 text-muted-foreground'>
        {hint}
      </p>
    )}
    <div className='mt-4'>{children}</div>
  </section>
)
