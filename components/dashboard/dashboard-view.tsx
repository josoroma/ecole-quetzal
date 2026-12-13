import { DashboardBoard } from '@/components/dashboard/dashboard-board'
import { ProfilesSection } from '@/components/dashboard/profiles-section'
import { BackupSection } from '@/components/dashboard/backup-section'
import { PageHero } from '@/components/lesson/page-hero'
import { DASHBOARD_ANCHORS, DASHBOARD_TEXT } from '@/lib/dashboard/constants'
import type { DashboardViewProps } from '@/lib/dashboard/types'
import { tx } from '@/lib/i18n/utils'

/** The progress page: the pupil, the adult, the profiles, the backup. */
export const DashboardView = ({ lessons, locale }: DashboardViewProps) => (
  <div className='mx-auto max-w-4xl pb-16'>
    <PageHero
      eyebrow={tx(DASHBOARD_TEXT.eyebrow, locale)}
      title={tx(DASHBOARD_TEXT.title, locale)}
      summary={tx(DASHBOARD_TEXT.summary, locale)}
    >
      <nav aria-label={tx(DASHBOARD_TEXT.anchors, locale)} className='mt-5'>
        <ul className='flex flex-wrap gap-2 print:hidden'>
          {DASHBOARD_ANCHORS.map((anchor) => (
            <li key={anchor.id}>
              <a
                href={`#${anchor.id}`}
                className='inline-flex min-h-10 items-center rounded-full border px-4 text-sm font-medium hover:bg-muted'
              >
                {tx(anchor.label, locale)}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </PageHero>
    <DashboardBoard lessons={lessons} />
    <div className='print:hidden'>
      <ProfilesSection />
    </div>
    <BackupSection />
  </div>
)
