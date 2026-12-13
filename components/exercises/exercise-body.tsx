import { ChoiceBody } from '@/components/exercises/choice-body'
import { ClassifyBody } from '@/components/exercises/classify-body'
import { ClozeBody } from '@/components/exercises/cloze-body'
import { InputBody } from '@/components/exercises/input-body'
import { MatchBody } from '@/components/exercises/match-body'
import { OrderBody } from '@/components/exercises/order-body'
import type { ExerciseBodyProps } from '@/lib/exercises/types'
import { UI } from '@/lib/i18n/constants'
import { tx } from '@/lib/i18n/utils'

/** Draws the answering area that fits the kind of question. */
export const ExerciseBody = ({ view, locale }: ExerciseBodyProps) => (
  <>
    {view.kind === 'choice' && (
      <div className='flex flex-col gap-2'>
        {view.isMulti && (
          <p className='text-sm text-muted-foreground'>
            {tx(UI.selectAll, locale)}
          </p>
        )}
        <ChoiceBody view={view} />
      </div>
    )}
    {view.kind === 'input' && (
      <InputBody view={view} label={tx(UI.typeAnswer, locale)} />
    )}
    {view.kind === 'order' && (
      <OrderBody
        view={view}
        help={tx(view.layout === 'ligne' ? UI.lineHelp : UI.orderHelp, locale)}
      />
    )}
    {view.kind === 'match' && (
      <MatchBody view={view} help={tx(UI.matchHelp, locale)} />
    )}
    {view.kind === 'classify' && (
      <ClassifyBody view={view} help={tx(UI.classifyHelp, locale)} />
    )}
    {view.kind === 'cloze' && <ClozeBody view={view} />}
  </>
)
