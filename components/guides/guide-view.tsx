import Link from 'next/link'

import { BlockView } from '@/components/lesson/block-view'
import { Callout } from '@/components/lesson/callout'
import { KeyPoints } from '@/components/lesson/key-points'
import { LessonSection } from '@/components/lesson/lesson-section'
import { PageHero } from '@/components/lesson/page-hero'
import { SourceList } from '@/components/sources/source-list'
import { formatDate } from '@/lib/format/utils'
import { GUIDES_TEXT } from '@/lib/guides/constants'
import type { GuideViewProps } from '@/lib/guides/types'
import { localizePath, tx } from '@/lib/i18n/utils'

/** One guide for adults, drawn from its data. */
export const GuideView = ({ guide, sources, locale }: GuideViewProps) => (
  <article className='mx-auto max-w-4xl pb-16'>
    <PageHero
      eyebrow={tx(GUIDES_TEXT.eyebrow, locale)}
      title={tx(guide.title, locale)}
      summary={tx(guide.summary, locale)}
    >
      <p className='mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground'>
        <span>
          {guide.minutes} {tx(GUIDES_TEXT.minutes, locale)}
        </span>
        <span>
          {tx(GUIDES_TEXT.reviewed, locale)}{' '}
          {formatDate(guide.reviewed, locale)}
        </span>
        <Link
          href={localizePath('/parents', locale)}
          className='text-signal underline underline-offset-4'
        >
          {tx(GUIDES_TEXT.back, locale)}
        </Link>
      </p>
    </PageHero>
    {guide.sections.map((section) => (
      <LessonSection
        key={section.id}
        id={section.id}
        title={tx(section.title, locale)}
      >
        {section.blocks.map((block, index) => (
          <BlockView
            key={`${section.id}-${index}`}
            block={block}
            subject='methodologie'
            locale={locale}
          />
        ))}
      </LessonSection>
    ))}
    <LessonSection id='cette-semaine' title={tx(GUIDES_TEXT.actions, locale)}>
      <KeyPoints
        title={tx(GUIDES_TEXT.actions, locale)}
        items={guide.actions.map((action) => tx(action, locale))}
      />
      <Callout tone='exemple' title={tx(GUIDES_TEXT.reviewed, locale)}>
        <p>{tx(GUIDES_TEXT.notAdvice, locale)}</p>
      </Callout>
    </LessonSection>
    {sources.length > 0 && (
      <section className='border-t py-10'>
        <h2 className='mb-3 font-mono text-xs tracking-widest text-muted-foreground uppercase'>
          {tx(GUIDES_TEXT.sources, locale)}
        </h2>
        <SourceList sources={sources} locale={locale} />
      </section>
    )}
  </article>
)
