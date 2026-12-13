'use client'

import { ChoiceField } from '@/components/controls/choice-field'
import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { SolarSystemOrbits } from '@/components/labs/solar-system-orbits'
import { SolarSystemSizes } from '@/components/labs/solar-system-sizes'
import { useSolarSystemLab } from '@/hooks/labs/use-solar-system-lab'
import type { LabProps } from '@/lib/labs/types'
import { ITEM_STYLES } from '@/lib/lesson/constants'
import { cn } from '@/lib/utils'

/** The Sun and its eight planets: orbits that turn, sizes to scale, a challenge. */
export const SolarSystemLab = ({ spec }: LabProps<'solar-system'>) => {
  const lab = useSolarSystemLab(spec)

  return (
    <>
      <LabMission
        text={lab.mission.text}
        doneText={lab.mission.doneText}
        isDone={lab.mission.isDone}
        nextLabel={lab.mission.nextLabel}
        onNext={lab.mission.onNext}
      />
      <LabStage>
        {lab.view === 'orbites' ? (
          <SolarSystemOrbits orbits={lab.orbits} />
        ) : (
          <SolarSystemSizes sizes={lab.sizes} />
        )}
      </LabStage>
      <div className='flex flex-wrap justify-center gap-3 px-5 pt-4'>
        <ChoiceField
          label={lab.views.label}
          options={lab.views.options}
          value={lab.views.value}
          onChange={lab.views.onChange}
        />
        {lab.speeds && (
          <ChoiceField
            label={lab.speeds.label}
            options={lab.speeds.options}
            value={lab.speeds.value}
            onChange={lab.speeds.onChange}
          />
        )}
      </div>
      <div
        role='group'
        aria-label={lab.chipsLabel}
        className='flex flex-wrap justify-center gap-2 px-5 pt-4'
      >
        {lab.chips.map((chip) => (
          <button
            key={chip.id}
            type='button'
            onClick={chip.onPick}
            className={cn(
              'min-h-10 rounded-full px-3.5 text-sm ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95',
              ITEM_STYLES[chip.state],
            )}
          >
            {chip.badge && (
              <span className='mr-1.5 font-mono text-xs'>{chip.badge}</span>
            )}
            {chip.label}
          </button>
        ))}
      </div>
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
