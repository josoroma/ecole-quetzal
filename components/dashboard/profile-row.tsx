import { ConfirmBox } from '@/components/dashboard/confirm-box'
import { ProfileForm } from '@/components/dashboard/profile-form'
import { Mascot } from '@/components/mascot/mascot'
import { ACTION_CLASS, DASHBOARD_TEXT } from '@/lib/dashboard/constants'
import type { ProfileRowProps } from '@/lib/dashboard/types'
import { tx } from '@/lib/i18n/utils'
import { cn } from '@/lib/utils'

/** One pupil of the device with switch, change and delete. */
export const ProfileRow = ({ row, locale }: ProfileRowProps) => (
  <li
    className={cn(
      'rounded-3xl bg-card px-4 py-3 ring-1 ring-foreground/5 dark:ring-foreground/10',
      row.isActive && 'ring-2 ring-primary',
    )}
  >
    <div className='flex flex-wrap items-center gap-3'>
      <span className='flex size-12 shrink-0 items-end justify-center overflow-hidden rounded-full bg-muted'>
        <Mascot tone={row.avatar} className='w-9 translate-y-2' />
      </span>
      <span className='min-w-0 flex-1'>
        <span className='block truncate font-semibold'>{row.name}</span>
        <span className='block text-sm text-muted-foreground'>
          {row.level}
          {row.isActive && ` · ${tx(DASHBOARD_TEXT.profileActive, locale)}`}
        </span>
      </span>
      <span className='flex flex-wrap gap-2'>
        {!row.isActive && (
          <button
            type='button'
            aria-label={row.switchLabel}
            onClick={row.onSwitch}
            className={ACTION_CLASS}
          >
            {tx(DASHBOARD_TEXT.profileSwitch, locale)}
          </button>
        )}
        <button
          type='button'
          aria-label={row.editLabel}
          onClick={row.onEdit}
          className={ACTION_CLASS}
        >
          {tx(DASHBOARD_TEXT.profileEdit, locale)}
        </button>
        {row.canRemove && (
          <button
            type='button'
            aria-label={row.removeLabel}
            onClick={row.onAskRemove}
            className={ACTION_CLASS}
          >
            {tx(DASHBOARD_TEXT.profileRemove, locale)}
          </button>
        )}
      </span>
    </div>
    {row.form && (
      <div className='mt-3'>
        <ProfileForm form={row.form} locale={locale} />
      </div>
    )}
    {row.removal && (
      <div className='mt-3'>
        <ConfirmBox confirm={row.removal} locale={locale} />
      </div>
    )}
  </li>
)
