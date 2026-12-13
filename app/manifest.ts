import type { MetadataRoute } from 'next'

import { COURSE_DESCRIPTION, COURSE_TITLE } from '@/lib/course/constants'
import { withBasePath } from '@/lib/site/utils'

export const dynamic = 'force-static'

/** Lets a family add the course to a phone's home screen. */
const manifest = (): MetadataRoute.Manifest => ({
  name: `${COURSE_TITLE} · CM2 et 6e`,
  short_name: COURSE_TITLE,
  description: COURSE_DESCRIPTION.fr,
  lang: 'fr',
  start_url: withBasePath('/'),
  scope: withBasePath('/'),
  display: 'standalone',
  background_color: 'white',
  theme_color: 'seagreen',
  icons: [
    { src: withBasePath('/icon.svg'), sizes: 'any', type: 'image/svg+xml' },
  ],
})

export default manifest
