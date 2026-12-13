'use client'

import { ChoiceField } from '@/components/controls/choice-field'
import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { DialogueBubble } from '@/components/labs/dialogue-bubble'
import { DialogueTray } from '@/components/labs/dialogue-tray'
import { ListenButton } from '@/components/lesson/listen-button'
import { Button } from '@/components/ui/button'
import { useDialogueLab } from '@/hooks/labs/use-dialogue-lab'
import type { LabProps } from '@/lib/labs/types'

/** A conversation as speech bubbles: listen, play a role, put the lines back in order. */
export const DialogueLab = ({ spec }: LabProps<'dialogue'>) => {
  const lab = useDialogueLab(spec)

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
          label={lab.modes.label}
          options={lab.modes.options}
          value={lab.modes.value}
          onChange={lab.modes.onChange}
        />
        <div className='flex flex-wrap items-center gap-2'>
          {lab.roles && (
            <ChoiceField
              label={lab.roles.label}
              options={lab.roles.options}
              value={lab.roles.value}
              onChange={lab.roles.onChange}
            />
          )}
          {lab.playAll && (
            <ListenButton
              label={lab.playAll.label}
              stopLabel={lab.playAll.stopLabel}
              isSpeaking={lab.playAll.isSpeaking}
              onClick={lab.playAll.onClick}
            />
          )}
          {lab.translateAll && (
            <Button
              variant={lab.translateAll.isOn ? 'default' : 'outline'}
              size='sm'
              aria-pressed={lab.translateAll.isOn}
              onClick={lab.translateAll.onClick}
            >
              {lab.translateAll.label}
            </Button>
          )}
          {lab.slow && (
            <Button
              variant={lab.slow.isOn ? 'default' : 'outline'}
              size='sm'
              aria-pressed={lab.slow.isOn}
              onClick={lab.slow.onToggle}
            >
              {lab.slow.label}
            </Button>
          )}
        </div>
      </div>
      <LabStage className='flex-col gap-4'>
        {lab.bubbles.length > 0 && (
          <ul className='flex w-full max-w-lg flex-col gap-3'>
            {lab.bubbles.map((bubble) => (
              <DialogueBubble
                key={bubble.key}
                bubble={bubble}
                language={lab.language}
              />
            ))}
          </ul>
        )}
        {lab.advance && (
          <Button onClick={lab.advance.onClick}>{lab.advance.label}</Button>
        )}
        {lab.tray.length > 0 && (
          <DialogueTray
            items={lab.tray}
            label={lab.trayLabel}
            language={lab.language}
          />
        )}
      </LabStage>
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
