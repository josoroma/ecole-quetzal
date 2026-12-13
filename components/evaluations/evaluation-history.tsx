import type { EvaluationHistoryProps } from '@/lib/evaluations/types'

/** The earlier marks of an evaluation, most recent first, each with its day. */
export const EvaluationHistory = ({
  title,
  attempts,
}: EvaluationHistoryProps) => (
  <div>
    <p className='font-mono text-[11px] tracking-widest text-muted-foreground uppercase'>
      {title}
    </p>
    <ol className='mt-2 flex flex-wrap gap-2'>
      {attempts.map((attempt) => (
        <li
          key={attempt.key}
          className='rounded-2xl bg-muted px-3 py-1.5 text-sm leading-5'
        >
          <span className='font-mono font-semibold tabular-nums'>
            {attempt.grade}
          </span>{' '}
          <span className='text-muted-foreground'>{attempt.date}</span>
        </li>
      ))}
    </ol>
  </div>
)
