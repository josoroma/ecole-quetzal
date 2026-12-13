import { Mascot } from '@/components/mascot/mascot'
import {
  CHOICE_CLASS,
  DASHBOARD_TEXT,
  NAME_MAX,
} from '@/lib/dashboard/constants'
import type { ProfileFormProps } from '@/lib/dashboard/types'
import { say } from '@/lib/dashboard/utils'
import { tx } from '@/lib/i18n/utils'
import { cn } from '@/lib/utils'

/** Name, quetzal colour and level: for a new pupil or a change. */
export const ProfileForm = ({ form, locale }: ProfileFormProps) => (
  <form
    onSubmit={form.onSubmit}
    className='space-y-4 rounded-3xl border bg-muted/40 px-5 py-4'
  >
    <p className='font-semibold'>{form.title}</p>
    <label className='block'>
      <span className='text-sm font-medium'>
        {tx(DASHBOARD_TEXT.formName, locale)}
      </span>
      <input
        type='text'
        value={form.name}
        maxLength={NAME_MAX}
        onChange={form.onName}
        autoComplete='off'
        className='mt-1 block min-h-11 w-full max-w-sm rounded-2xl border bg-background px-4 text-base'
      />
      <span className='mt-1 block text-xs text-muted-foreground'>
        {say(DASHBOARD_TEXT.formNameHelp, locale, { max: NAME_MAX })}
      </span>
    </label>
    <fieldset>
      <legend className='text-sm font-medium'>
        {tx(DASHBOARD_TEXT.formAvatar, locale)}
      </legend>
      <div className='mt-1 flex flex-wrap gap-2'>
        {form.avatars.map((avatar) => (
          <button
            key={avatar.id}
            type='button'
            aria-pressed={avatar.isPicked}
            aria-label={avatar.label}
            onClick={avatar.onPick}
            className={cn(
              'flex size-12 items-end justify-center overflow-hidden rounded-full border-2 bg-background',
              avatar.isPicked ? 'border-foreground' : 'border-transparent',
            )}
          >
            <Mascot tone={avatar.id} className='w-9 translate-y-2' />
          </button>
        ))}
      </div>
    </fieldset>
    <fieldset>
      <legend className='text-sm font-medium'>
        {tx(DASHBOARD_TEXT.formLevel, locale)}
      </legend>
      <div className='mt-1 flex flex-wrap gap-2'>
        {form.levels.map((level) => (
          <button
            key={level.id}
            type='button'
            aria-pressed={level.isPicked}
            onClick={level.onPick}
            className={cn(
              CHOICE_CLASS,
              level.isPicked
                ? 'border-foreground bg-foreground text-background'
                : 'bg-background hover:bg-muted',
            )}
          >
            {level.label}
          </button>
        ))}
      </div>
    </fieldset>
    <div className='flex flex-wrap gap-2'>
      <button
        type='submit'
        disabled={!form.canSave}
        className='min-h-10 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/80 disabled:opacity-50'
      >
        {form.saveLabel}
      </button>
      <button
        type='button'
        onClick={form.onCancel}
        className='min-h-10 rounded-full border px-5 text-sm font-medium hover:bg-muted'
      >
        {tx(DASHBOARD_TEXT.cancel, locale)}
      </button>
    </div>
  </form>
)
