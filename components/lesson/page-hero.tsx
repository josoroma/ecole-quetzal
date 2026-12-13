import { Reveal } from '@/components/lesson/reveal'
import type { PageHeroProps } from '@/lib/content/types'

/** The header of every page that is not a lesson. */
export const PageHero = ({
  eyebrow,
  title,
  summary,
  children,
}: PageHeroProps) => (
  <header className='pt-10 pb-8 sm:pt-14'>
    <Reveal trigger='load'>
      <p className='font-mono text-xs tracking-widest text-signal uppercase'>
        {eyebrow}
      </p>
      <h1 className='mt-3 font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl'>
        {title}
      </h1>
      <p className='mt-4 max-w-[62ch] text-lg leading-8 text-pretty text-muted-foreground'>
        {summary}
      </p>
      {children}
    </Reveal>
  </header>
)
