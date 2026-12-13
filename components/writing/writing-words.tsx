import { tx } from '@/lib/i18n/utils'
import type { WritingWordsProps } from '@/lib/writing/types'

/** The box of words: French to reuse, with the Spanish meaning in /es. */
export const WritingWords = ({ groups, locale }: WritingWordsProps) => (
  <div className='grid gap-5 sm:grid-cols-3'>
    {groups.map((group) => (
      <div key={tx(group.label, 'fr')}>
        <h3 className='text-sm font-semibold'>{tx(group.label, locale)}</h3>
        <ul className='mt-2 flex flex-wrap gap-1.5'>
          {group.words.map((word) => (
            <li
              key={word.fr}
              className='rounded-xl bg-francais/8 px-2.5 py-1.5 text-[0.95rem] leading-5'
            >
              <span lang='fr'>{tx(word.fr, 'fr')}</span>
              {locale === 'es' && (
                <span className='block text-xs text-muted-foreground'>
                  {word.es}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
)
