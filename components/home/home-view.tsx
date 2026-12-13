import { HomeResume } from '@/components/home/home-resume'
import { LevelCards } from '@/components/home/level-cards'
import { ToolGrid } from '@/components/home/tool-grid'
import { Reveal } from '@/components/lesson/reveal'
import type { HomeViewProps } from '@/lib/content/types'
import {
  COURSE_DESCRIPTION,
  COURSE_TAGLINE,
  COURSE_TITLE,
} from '@/lib/course/constants'
import { UI } from '@/lib/i18n/constants'
import { tx } from '@/lib/i18n/utils'

/** The home page of an edition. */
export const HomeView = ({ lessons, locale }: HomeViewProps) => (
  <div className='mx-auto flex max-w-6xl flex-col gap-12 pb-16'>
    <header className='pt-10 sm:pt-14'>
      <Reveal trigger='load'>
        <p className='font-mono text-xs tracking-widest text-signal uppercase'>
          {COURSE_TITLE}
        </p>
        <h1 className='mt-3 max-w-[18ch] font-heading text-5xl font-semibold tracking-tight text-balance sm:text-6xl'>
          {tx(COURSE_TAGLINE, locale)}
        </h1>
        <p className='mt-5 max-w-[62ch] text-lg leading-8 text-pretty text-muted-foreground'>
          {tx(COURSE_DESCRIPTION, locale)}
        </p>
      </Reveal>
    </header>
    <HomeResume lessons={lessons} />
    <section aria-labelledby='niveaux'>
      <h2
        id='niveaux'
        className='mb-4 font-heading text-2xl font-semibold tracking-tight'
      >
        {tx(UI.chooseLevel, locale)}
      </h2>
      <LevelCards lessons={lessons} locale={locale} />
    </section>
    <ToolGrid locale={locale} />
  </div>
)
