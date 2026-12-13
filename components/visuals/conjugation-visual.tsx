import { tx } from '@/lib/i18n/utils'
import type { ConjugationVisualProps } from '@/lib/visuals/types'

/** One verb in one tense, with the endings picked out in colour. */
export const ConjugationVisual = ({
  visual,
  locale,
}: ConjugationVisualProps) => (
  <div className='w-full max-w-sm rounded-3xl bg-background px-5 py-4 ring-1 ring-foreground/10'>
    <p className='font-mono text-[11px] tracking-widest text-muted-foreground uppercase'>
      {visual.verb} · {tx(visual.tense, locale)}
    </p>
    <ul lang='fr' className='mt-2 flex flex-col gap-1 text-lg'>
      {visual.forms.map((form) => (
        <li key={`${form.pronoun}-${form.stem}${form.ending}`}>
          <span className='text-muted-foreground'>{form.pronoun} </span>
          <span>{form.stem}</span>
          <span className='font-semibold text-francais'>{form.ending}</span>
        </li>
      ))}
    </ul>
  </div>
)
