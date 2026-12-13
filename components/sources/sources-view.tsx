import { PageHero } from '@/components/lesson/page-hero'
import { SourceList } from '@/components/sources/source-list'
import { GUIDES_TEXT } from '@/lib/guides/constants'
import type { SourcesViewProps } from '@/lib/guides/types'
import { tx } from '@/lib/i18n/utils'
import { sourcesOfGroup } from '@/lib/sources/utils'

/** Every source of the course, grouped by what it is used for. */
export const SourcesView = ({ locale }: SourcesViewProps) => (
  <div className='mx-auto max-w-4xl pb-16'>
    <PageHero
      eyebrow={tx(GUIDES_TEXT.sourcesEyebrow, locale)}
      title={tx(GUIDES_TEXT.sourcesTitle, locale)}
      summary={tx(GUIDES_TEXT.sourcesSummary, locale)}
    />
    <div className='flex flex-col gap-10'>
      <section>
        <h2 className='mb-3 font-heading text-2xl font-semibold tracking-tight'>
          {tx(GUIDES_TEXT.groupProgrammes, locale)}
        </h2>
        <SourceList sources={sourcesOfGroup('programmes')} locale={locale} />
      </section>
      <section>
        <h2 className='mb-3 font-heading text-2xl font-semibold tracking-tight'>
          {tx(GUIDES_TEXT.groupCadre, locale)}
        </h2>
        <SourceList sources={sourcesOfGroup('cadre')} locale={locale} />
      </section>
      <section>
        <h2 className='mb-3 font-heading text-2xl font-semibold tracking-tight'>
          {tx(GUIDES_TEXT.groupRecherche, locale)}
        </h2>
        <SourceList sources={sourcesOfGroup('recherche')} locale={locale} />
      </section>
      <section>
        <h2 className='mb-3 font-heading text-2xl font-semibold tracking-tight'>
          {tx(GUIDES_TEXT.groupDonnees, locale)}
        </h2>
        <SourceList sources={sourcesOfGroup('donnees')} locale={locale} />
      </section>
    </div>
  </div>
)
