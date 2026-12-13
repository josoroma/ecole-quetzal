import { tx } from '@/lib/i18n/utils'
import type { WritingExamplesProps } from '@/lib/writing/types'

/** Two sentences that show the tone, in French, glossed in /es. */
export const WritingExamples = ({ examples, locale }: WritingExamplesProps) => (
  <ul className='flex flex-col gap-3'>
    {examples.map((example) => (
      <li
        key={example.fr}
        className='border-l-4 border-francais/40 pl-4 text-[1.02rem] leading-7'
      >
        <span lang='fr' className='block italic'>
          {tx(example.fr, 'fr')}
        </span>
        {locale === 'es' && (
          <span className='mt-0.5 block text-sm text-muted-foreground'>
            {example.es}
          </span>
        )}
      </li>
    ))}
  </ul>
)
