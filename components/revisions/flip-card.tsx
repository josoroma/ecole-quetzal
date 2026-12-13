'use client'

import { motion } from 'motion/react'
import Link from 'next/link'

import { RichInline } from '@/components/lesson/rich-inline'
import { CARD_FACE, CARD_TURN } from '@/lib/revisions/constants'
import type { FlipCardProps } from '@/lib/revisions/types'
import { SPRING_SOFT } from '@/lib/motion/constants'

/** A flashcard that turns over like paper when it is touched. */
export const FlipCard = ({
  card,
  isFlipped,
  labels,
  cardRef,
  onFlip,
}: FlipCardProps) => (
  <div className='flex flex-col gap-3'>
    <div className='flex items-center justify-between gap-3 text-sm text-muted-foreground'>
      <span className='font-mono tracking-wide tabular-nums'>
        {card.counter}
      </span>
      <span>
        {card.subjectLabel} · {card.box}
      </span>
    </div>
    <button
      ref={cardRef}
      type='button'
      onClick={onFlip}
      aria-label={`${isFlipped ? labels.answer : labels.question}. ${isFlipped ? labels.flipBack : labels.flipHint}`}
      className='block w-full rounded-4xl text-left perspective-distant focus-visible:ring-4 focus-visible:ring-ring/50 focus-visible:outline-none'
    >
      <motion.span
        animate={isFlipped ? CARD_TURN.back : CARD_TURN.front}
        transition={SPRING_SOFT}
        className='grid transform-3d'
      >
        <span aria-hidden={isFlipped} className={CARD_FACE}>
          <span className='font-mono text-xs tracking-widest text-muted-foreground uppercase'>
            {labels.question}
          </span>
          <span className='my-auto font-heading text-2xl leading-snug font-semibold text-balance'>
            <RichInline text={card.front} />
          </span>
          <span className='text-sm text-muted-foreground'>
            {labels.flipHint}
          </span>
        </span>
        <span aria-hidden={!isFlipped} className={`${CARD_FACE} rotate-y-180`}>
          <span className='font-mono text-xs tracking-widest text-signal uppercase'>
            {labels.answer}
          </span>
          <span className='my-auto text-xl leading-8 text-balance'>
            <RichInline text={card.back} />
          </span>
          <span className='text-sm text-muted-foreground'>
            {labels.flipBack}
          </span>
        </span>
      </motion.span>
    </button>
    <p className='text-sm'>
      <span className='text-muted-foreground'>{labels.lesson} </span>
      <Link href={card.lessonHref} className='font-medium underline'>
        {card.lessonTitle}
      </Link>
    </p>
  </div>
)
