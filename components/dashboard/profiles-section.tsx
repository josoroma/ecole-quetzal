'use client'

import { ProfileForm } from '@/components/dashboard/profile-form'
import { ProfileRow } from '@/components/dashboard/profile-row'
import { SectionTitle } from '@/components/dashboard/section-title'
import { useProfiles } from '@/hooks/use-profiles'
import { DASHBOARD_TEXT } from '@/lib/dashboard/constants'
import { tx } from '@/lib/i18n/utils'

/** The pupils kept on this device. */
export const ProfilesSection = () => {
  const { locale, profiles } = useProfiles()

  return (
    <section aria-labelledby='eleves' className='mt-14'>
      <SectionTitle
        id='eleves'
        title={tx(DASHBOARD_TEXT.profilesTitle, locale)}
      />
      <p className='mb-4 max-w-[70ch] leading-7'>{profiles.intro}</p>
      <ul className='space-y-3'>
        {profiles.rows.map((row) => (
          <ProfileRow key={row.id} row={row} locale={locale} />
        ))}
      </ul>
      {profiles.addForm ? (
        <div className='mt-4'>
          <ProfileForm form={profiles.addForm} locale={locale} />
        </div>
      ) : (
        profiles.canAdd && (
          <button
            type='button'
            onClick={profiles.onAdd}
            className='mt-4 min-h-11 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground hover:bg-primary/80'
          >
            {tx(DASHBOARD_TEXT.profileAdd, locale)}
          </button>
        )
      )}
      {profiles.notes.map((note) => (
        <p key={note} className='mt-3 text-sm text-muted-foreground'>
          {note}
        </p>
      ))}
    </section>
  )
}
