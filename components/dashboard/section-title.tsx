import type { SectionTitleProps } from '@/lib/dashboard/types'

export const SectionTitle = ({ id, eyebrow, title }: SectionTitleProps) => (
  <div className='mb-5'>
    {eyebrow && (
      <p className='font-mono text-xs tracking-widest text-signal uppercase'>
        {eyebrow}
      </p>
    )}
    <h2
      id={id}
      className='mt-1 scroll-mt-24 font-heading text-2xl font-semibold tracking-tight text-balance sm:text-3xl'
    >
      {title}
    </h2>
  </div>
)
