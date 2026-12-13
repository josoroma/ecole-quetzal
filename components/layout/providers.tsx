'use client'

import { MotionConfig } from 'motion/react'
import { ThemeProvider } from 'next-themes'

import { OfflineCache } from '@/components/layout/offline-cache'
import type { ChildrenProps } from '@/lib/course/types'

export const Providers = ({ children }: ChildrenProps) => (
  <ThemeProvider
    attribute='class'
    defaultTheme='light'
    enableSystem={false}
    disableTransitionOnChange
  >
    <MotionConfig reducedMotion='user'>{children}</MotionConfig>
    <OfflineCache />
  </ThemeProvider>
)
