import type { ConfirmBoxProps } from '@/lib/dashboard/types'
import { DASHBOARD_TEXT } from '@/lib/dashboard/constants'
import { tx } from '@/lib/i18n/utils'

/** A question asked before something is changed for good. */
export const ConfirmBox = ({ confirm, locale }: ConfirmBoxProps) => (
  <div
    role='alertdialog'
    aria-label={confirm.question}
    className='rounded-3xl border border-warn/40 bg-warn/10 px-5 py-4'
  >
    <p className='leading-7'>{confirm.question}</p>
    <div className='mt-3 flex flex-wrap gap-2'>
      <button
        type='button'
        onClick={confirm.onConfirm}
        className='min-h-10 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/80'
      >
        {confirm.confirmLabel}
      </button>
      <button
        type='button'
        onClick={confirm.onCancel}
        className='min-h-10 rounded-full border px-5 text-sm font-medium hover:bg-muted'
      >
        {tx(DASHBOARD_TEXT.cancel, locale)}
      </button>
    </div>
  </div>
)
