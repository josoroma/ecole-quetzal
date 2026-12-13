'use client'

import { StopIcon, VolumeHighIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { Button } from '@/components/ui/button'
import type { ListenButtonProps } from '@/lib/speech/types'

/** Reads a text aloud, or stops if it is the one being read. */
export const ListenButton = ({
  label,
  stopLabel,
  isSpeaking,
  onClick,
}: ListenButtonProps) => (
  <Button
    variant='outline'
    size='sm'
    aria-pressed={isSpeaking}
    onClick={onClick}
  >
    <HugeiconsIcon
      icon={isSpeaking ? StopIcon : VolumeHighIcon}
      strokeWidth={2}
      data-icon='inline-start'
    />
    {isSpeaking ? stopLabel : label}
  </Button>
)
