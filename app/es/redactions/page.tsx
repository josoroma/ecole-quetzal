import type { Metadata } from 'next'

import { WritingHub } from '@/components/writing/writing-hub'
import { WRITING_SUBJECTS } from '@/lib/writing/constants'
import { writingRefs } from '@/lib/writing/utils'
import { WRITING_TEXT } from '@/lib/writing/workshop/constants'

export const metadata: Metadata = {
  title: WRITING_TEXT.eyebrow.es,
  description: WRITING_TEXT.summary.es,
}

const WritingPage = () => (
  <WritingHub subjects={writingRefs(WRITING_SUBJECTS)} locale='es' />
)

export default WritingPage
