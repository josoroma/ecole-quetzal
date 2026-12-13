import { LEVELS } from '@/lib/course/constants'
import { tx } from '@/lib/i18n/utils'
import type { WritingSheetProps } from '@/lib/writing/types'
import { lengthLabel } from '@/lib/writing/utils'
import { WRITING_GENRES, WRITING_TEXT } from '@/lib/writing/workshop/constants'

/** The printed page: the instruction, the text and the grid. Hidden on screen. */
export const WritingSheet = ({
  subject,
  locale,
  text,
  grid,
  strength,
  priority,
  sheet,
}: WritingSheetProps) => (
  <article className='hidden text-black print:block'>
    <header className='border-b border-black/30 pb-3'>
      <p className='font-mono text-[10px] tracking-widest uppercase'>
        {LEVELS[subject.level].label} ·{' '}
        {tx(WRITING_GENRES[subject.genre], locale)}
      </p>
      <h1 className='mt-1 font-heading text-2xl font-semibold'>
        {tx(subject.title, locale)}
      </h1>
      <dl className='mt-3 flex gap-10 text-sm'>
        <div className='flex gap-2'>
          <dt className='font-semibold'>
            {tx(WRITING_TEXT.sheetPupil, locale)}
          </dt>
          <dd>{sheet.pupil}</dd>
        </div>
        <div className='flex gap-2'>
          <dt className='font-semibold'>
            {tx(WRITING_TEXT.sheetDate, locale)}
          </dt>
          <dd>{sheet.date}</dd>
        </div>
      </dl>
    </header>
    <section className='mt-4 break-inside-avoid'>
      <h2 className='text-sm font-semibold uppercase'>
        {tx(WRITING_TEXT.instruction, locale)}
      </h2>
      <p className='mt-1 text-sm leading-6'>
        {tx(subject.instruction, locale)}
      </p>
      <p className='mt-1 text-xs'>{lengthLabel(subject.length, locale)}</p>
    </section>
    <section className='mt-5'>
      <h2 className='text-sm font-semibold uppercase'>
        {tx(WRITING_TEXT.sheetText, locale)}
      </h2>
      <p lang='fr' className='mt-2 text-[11pt] leading-7 whitespace-pre-wrap'>
        {text.trim() === '' ? tx(WRITING_TEXT.sheetEmpty, locale) : text}
      </p>
    </section>
    <section className='mt-6 break-inside-avoid'>
      <h2 className='text-sm font-semibold uppercase'>
        {tx(WRITING_TEXT.gridTitle, locale)}
      </h2>
      <table className='mt-2 w-full border-collapse text-xs'>
        <thead>
          <tr>
            <th className='border border-black/40 px-2 py-1 text-left'>
              {tx(WRITING_TEXT.sheetCriterion, locale)}
            </th>
            <th className='border border-black/40 px-2 py-1'>
              {tx(WRITING_TEXT.sheetPupilColumn, locale)}
            </th>
            {sheet.levels.map((level) => (
              <th
                key={level.level}
                className='border border-black/40 px-2 py-1'
              >
                {level.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {grid.map((row) => (
            <tr key={row.id}>
              <td className='border border-black/40 px-2 py-1.5'>
                {row.label}
              </td>
              <td className='border border-black/40 px-2 py-1.5 text-center'>
                {row.isChecked ? '✓' : ''}
              </td>
              {row.choices.map((choice) => (
                <td
                  key={choice.level}
                  className='border border-black/40 px-2 py-1.5 text-center'
                >
                  {choice.isPicked ? '●' : '○'}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
    <section className='mt-5 grid break-inside-avoid grid-cols-2 gap-6 text-sm'>
      <div>
        <h2 className='font-semibold'>{strength.title}</h2>
        <p className='mt-1 leading-6'>
          {strength.isFound ? strength.text : ''}
        </p>
        <div className='mt-6 border-b border-dotted border-black/50' />
        <div className='mt-6 border-b border-dotted border-black/50' />
      </div>
      <div>
        <h2 className='font-semibold'>{priority.title}</h2>
        <p className='mt-1 leading-6'>
          {priority.isFound ? priority.text : ''}
        </p>
        <div className='mt-6 border-b border-dotted border-black/50' />
        <div className='mt-6 border-b border-dotted border-black/50' />
      </div>
    </section>
    <p className='mt-6 text-[9pt]'>{tx(WRITING_TEXT.sheetFooter, locale)}</p>
  </article>
)
