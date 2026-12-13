'use client'

import { ConfirmBox } from '@/components/dashboard/confirm-box'
import { NoticeBox } from '@/components/dashboard/notice-box'
import { SectionTitle } from '@/components/dashboard/section-title'
import { useBackup } from '@/hooks/use-backup'
import { DASHBOARD_TEXT } from '@/lib/dashboard/constants'
import { tx } from '@/lib/i18n/utils'

/** Download, restore and start again. */
export const BackupSection = () => {
  const { locale, backup } = useBackup()

  return (
    <section aria-labelledby='sauvegarde' className='mt-14 print:hidden'>
      <SectionTitle
        id='sauvegarde'
        title={tx(DASHBOARD_TEXT.backupTitle, locale)}
      />
      <p className='mb-4 max-w-[70ch] leading-7'>
        {tx(DASHBOARD_TEXT.backupWhy, locale)}
      </p>
      <div className='space-y-4'>
        {backup.notice && <NoticeBox notice={backup.notice} />}
        {backup.restore && (
          <ConfirmBox confirm={backup.restore} locale={locale} />
        )}
        <div className='flex flex-wrap items-center gap-3'>
          <button
            type='button'
            onClick={backup.onDownload}
            className='min-h-11 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground hover:bg-primary/80'
          >
            {tx(DASHBOARD_TEXT.backupDownload, locale)}
          </button>
          <label className='inline-flex min-h-11 cursor-pointer items-center rounded-full border px-6 text-sm font-medium focus-within:ring-3 focus-within:ring-ring/30 hover:bg-muted'>
            {tx(DASHBOARD_TEXT.backupRestore, locale)}
            <input
              type='file'
              accept='application/json,.json'
              onChange={backup.onFile}
              className='sr-only'
            />
          </label>
        </div>
        <p className='max-w-[70ch] text-sm leading-6 text-muted-foreground'>
          {tx(DASHBOARD_TEXT.backupRestoreHelp, locale)}
        </p>
        <div className='rounded-3xl border px-5 py-4'>
          <h3 className='font-heading text-lg font-semibold'>
            {backup.resetTitle}
          </h3>
          <p className='mt-1 mb-3 max-w-[70ch] text-sm leading-6 text-muted-foreground'>
            {backup.resetHelp}
          </p>
          {backup.reset ? (
            <ConfirmBox confirm={backup.reset} locale={locale} />
          ) : (
            <button
              type='button'
              onClick={backup.onAskReset}
              className='min-h-10 rounded-full border px-5 text-sm font-medium hover:bg-muted'
            >
              {tx(DASHBOARD_TEXT.reset, locale)}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
