import { Mascot } from '@/components/mascot/mascot'
import { UI } from '@/lib/i18n/constants'
import type { LocaleProps } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'

/** Stands in for a lab that is not built yet. */
export const LabPending = ({ locale }: LocaleProps) => (
  <div className='flex items-center gap-4 border-t px-5 py-6 text-muted-foreground'>
    <Mascot className='w-12' />
    <p>{tx(UI.comingSoon, locale)}</p>
  </div>
)
