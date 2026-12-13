import type { ExperimentNoteProps } from '@/lib/experiments/types'

/** A note the pupil writes; it is kept on the device as they type. */
export const ExperimentNote = ({ note }: ExperimentNoteProps) => (
  <div className='flex flex-col gap-1.5'>
    <label htmlFor={note.id} className='text-sm font-semibold'>
      {note.label}
    </label>
    <textarea
      id={note.id}
      value={note.value}
      placeholder={note.placeholder}
      maxLength={note.maxLength}
      readOnly={note.isReadOnly}
      rows={4}
      onChange={note.onChange}
      onBlur={note.onBlur}
      className='min-h-28 w-full resize-y rounded-2xl border border-input bg-background px-4 py-3 text-base leading-7 outline-none placeholder:text-muted-foreground/70 read-only:bg-muted/40 read-only:text-foreground/80 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30'
    />
    <p className='text-xs text-muted-foreground'>{note.savedText}</p>
  </div>
)
