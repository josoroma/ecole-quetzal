'use client'

import { ExerciseCard } from '@/components/exercises/exercise-card'
import type { InlineCheckProps } from '@/lib/exercises/types'

/** One question in the middle of a lesson, to answer before reading on. */
export const InlineCheck = ({ exercise }: InlineCheckProps) => (
  <div className='max-w-3xl rounded-4xl bg-card px-5 py-5 shadow-sm ring-1 ring-foreground/5 dark:ring-foreground/10'>
    <ExerciseCard exercise={exercise} mode='practice' />
  </div>
)
