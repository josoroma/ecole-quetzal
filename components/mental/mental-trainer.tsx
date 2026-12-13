'use client'

import { ChoiceField } from '@/components/controls/choice-field'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { MentalGame } from '@/components/mental/mental-game'
import { MentalSkillCard } from '@/components/mental/mental-skill-card'
import { useMentalScroll } from '@/hooks/use-mental-scroll'
import { useMentalTrainer } from '@/hooks/use-mental-trainer'

/** The mental-maths trainer: choose with or without the clock, choose a skill, play. */
export const MentalTrainer = () => {
  const trainer = useMentalTrainer()
  const topRef = useMentalScroll(trainer.skill !== null, 'start')

  return (
    <div ref={topRef} className='scroll-mt-24'>
      {trainer.skill === null ? (
        <div className='flex flex-col gap-6'>
          <div className='flex flex-col items-start gap-3 rounded-3xl bg-card px-5 py-4 ring-1 ring-foreground/5 dark:ring-foreground/10'>
            <ChoiceField
              label={trainer.modeLabel}
              options={trainer.modeOptions}
              value={trainer.mode}
              onChange={trainer.onMode}
            />
            <p className='max-w-[62ch] text-[0.98rem] leading-7 text-pretty text-foreground/90'>
              {trainer.modeHint}
            </p>
          </div>
          <h2 className='font-heading text-2xl font-semibold tracking-tight'>
            {trainer.pickTitle}
          </h2>
          <ul className='grid gap-3 sm:grid-cols-2'>
            {trainer.cards.map((card) => (
              <li key={card.skill}>
                <MentalSkillCard card={card} />
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <FigureFrame
          kind={trainer.frameKind}
          title={trainer.frameTitle}
          subject='mathematiques'
        >
          <MentalGame
            key={trainer.gameKey}
            skill={trainer.skill}
            mode={trainer.mode}
            backLabel={trainer.backLabel}
            switchLabel={trainer.switchLabel}
            onBack={trainer.onBack}
            onSwitchMode={trainer.onSwitchMode}
          />
        </FigureFrame>
      )}
    </div>
  )
}
