'use client'

import { ChoiceField } from '@/components/controls/choice-field'
import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { SelectField } from '@/components/controls/select-field'
import { StatRow } from '@/components/controls/stat-row'
import { ConjugatorRow } from '@/components/labs/conjugator-row'
import { ListenButton } from '@/components/lesson/listen-button'
import { Mascot } from '@/components/mascot/mascot'
import { useConjugatorLab } from '@/hooks/labs/use-conjugator-lab'
import { LEGEND_STYLES } from '@/lib/labs/conjugator/constants'
import type { LabProps } from '@/lib/labs/types'
import { ITEM_STYLES } from '@/lib/lesson/constants'
import { cn } from '@/lib/utils'

/** A verb in a tense, cut into stem and ending: look, listen, then fill the gaps. */
export const ConjugatorLab = ({ spec }: LabProps<'conjugator'>) => {
  const lab = useConjugatorLab(spec)

  return (
    <>
      <LabMission
        text={lab.mission.text}
        doneText={lab.mission.doneText}
        isDone={lab.mission.isDone}
        nextLabel={lab.mission.nextLabel}
        onNext={lab.mission.onNext}
      />
      <div className='flex flex-col gap-3 px-5 py-4'>
        <ChoiceField
          label={lab.verbs.label}
          options={lab.verbs.options}
          value={lab.verbs.value}
          onChange={lab.verbs.onChange}
        />
        <div className='flex flex-wrap items-center gap-3'>
          <div className='min-w-0 flex-1 basis-52 sm:flex-none sm:basis-auto'>
            <SelectField
              label={lab.tenses.label}
              options={lab.tenses.options}
              value={lab.tenses.value}
              onChange={lab.tenses.onChange}
            />
          </div>
          <ChoiceField
            label={lab.modes.label}
            options={lab.modes.options}
            value={lab.modes.value}
            onChange={lab.modes.onChange}
          />
        </div>
      </div>
      <LabStage className='flex-col gap-4'>
        <div className='flex w-full max-w-md flex-wrap items-center justify-between gap-2'>
          <p
            lang='fr'
            className='font-mono text-[11px] tracking-widest text-muted-foreground uppercase'
          >
            {lab.title}
          </p>
          {lab.listenAll && (
            <ListenButton
              label={lab.listenAll.label}
              stopLabel={lab.listenAll.stopLabel}
              isSpeaking={lab.listenAll.isSpeaking}
              onClick={lab.listenAll.onClick}
            />
          )}
        </div>
        {lab.message && (
          <div className='flex w-full max-w-md items-center gap-4 py-4'>
            <Mascot mood='oups' className='w-14 shrink-0' />
            <p className='leading-6 text-pretty'>{lab.message}</p>
          </div>
        )}
        {lab.rows.length > 0 && (
          <ul className='flex w-full max-w-md flex-col gap-1.5'>
            {lab.rows.map((row) => (
              <ConjugatorRow key={row.key} row={row} />
            ))}
          </ul>
        )}
        {lab.legend.length > 0 && (
          <ul className='flex w-full max-w-md flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground'>
            {lab.legend.map((item) => (
              <li key={item.role} className='flex items-center gap-1.5'>
                <span
                  className={cn(
                    'size-2.5 rounded-full',
                    LEGEND_STYLES[item.role],
                  )}
                />
                {item.label}
              </li>
            ))}
          </ul>
        )}
      </LabStage>
      {lab.tiles.length > 0 && (
        <div
          role='group'
          aria-label={lab.tilesLabel}
          className='flex flex-wrap justify-center gap-2 px-5 pt-4'
        >
          {lab.tiles.map((tile) => (
            <button
              key={tile.key}
              type='button'
              lang='fr'
              onClick={tile.onPick}
              className={cn(
                'min-h-11 min-w-14 rounded-2xl px-3.5 font-mono text-lg ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95',
                ITEM_STYLES[tile.state],
              )}
            >
              {tile.label}
            </button>
          ))}
        </div>
      )}
      {lab.stats.length > 0 && <StatRow stats={lab.stats} />}
      <Reading>{lab.reading}</Reading>
    </>
  )
}
