'use client'

import { ChoiceField } from '@/components/controls/choice-field'
import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { AgreementGroup } from '@/components/labs/agreement-group'
import { useAgreementLab } from '@/hooks/labs/use-agreement-lab'
import {
  SWITCH_DOT_STYLES,
  SWITCH_OFF_STYLE,
  SWITCH_ON_STYLES,
} from '@/lib/labs/agreement/constants'
import type { LabProps } from '@/lib/labs/types'
import { ITEM_STYLES } from '@/lib/lesson/constants'
import { cn } from '@/lib/utils'

/** A noun group whose determiner and adjective follow the noun's gender and number. */
export const AgreementLab = ({ spec }: LabProps<'agreement'>) => {
  const lab = useAgreementLab(spec)

  return (
    <>
      <div className='flex px-5 pb-3'>
        <ChoiceField
          label={lab.modes.label}
          options={lab.modes.options}
          value={lab.modes.value}
          onChange={lab.modes.onChange}
        />
      </div>
      <LabMission
        text={lab.mission.text}
        doneText={lab.mission.doneText}
        isDone={lab.mission.isDone}
        nextLabel={lab.mission.nextLabel}
        onNext={lab.mission.onNext}
      />
      <LabStage>
        <AgreementGroup
          viewBox={lab.viewBox}
          stageLabel={lab.stageLabel}
          cards={lab.cards}
          arcs={lab.arcs}
          badge={lab.badge}
          stemX={lab.stemX}
        />
      </LabStage>
      {lab.switches.length > 0 && (
        <div className='grid gap-x-8 gap-y-3 px-5 pt-4 sm:grid-cols-2'>
          {lab.switches.map((item) => (
            <div
              key={item.key}
              className='flex items-center justify-between gap-3'
            >
              <span className='flex items-center gap-2 text-sm text-muted-foreground'>
                <span
                  aria-hidden
                  className={cn(
                    'size-2.5 shrink-0 rounded-full',
                    SWITCH_DOT_STYLES[item.key],
                  )}
                />
                {item.label}
              </span>
              <span role='group' aria-label={item.label} className='flex gap-2'>
                {item.options.map((option) => (
                  <button
                    key={option.value}
                    type='button'
                    aria-pressed={option.isOn}
                    onClick={option.onPick}
                    className={cn(
                      'min-h-11 rounded-2xl px-3.5 text-sm font-medium transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95',
                      option.isOn
                        ? SWITCH_ON_STYLES[item.key]
                        : SWITCH_OFF_STYLE,
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </span>
            </div>
          ))}
        </div>
      )}
      {lab.rows.length > 0 && (
        <div className='flex flex-col gap-3 px-5 pt-4'>
          {lab.rows.map((row) => (
            <div
              key={row.key}
              role='group'
              aria-label={row.label}
              className='flex flex-wrap items-center gap-2'
            >
              <span className='w-full text-xs text-muted-foreground sm:w-24'>
                {row.label}
              </span>
              {row.options.map((option) => (
                <button
                  key={option.key}
                  type='button'
                  lang='fr'
                  disabled={option.isLocked}
                  aria-pressed={option.isPicked}
                  onClick={option.onPick}
                  className={cn(
                    'min-h-11 min-w-11 rounded-2xl px-3.5 font-heading text-lg font-semibold ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring enabled:active:scale-95',
                    ITEM_STYLES[option.state],
                  )}
                >
                  {option.text}
                </button>
              ))}
            </div>
          ))}
        </div>
      )}
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
