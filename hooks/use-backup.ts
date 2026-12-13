import { useAtom } from 'jotai'
import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { BACKUP_IDLE, BACKUP_MAX_BYTES } from '@/lib/dashboard/constants'
import type { BackupState, FileEvent } from '@/lib/dashboard/types'
import {
  backupFileName,
  buildBackup,
  parseBackup,
  serializeVault,
} from '@/lib/dashboard/utils'
import { vaultAtom } from '@/lib/progress/atoms'
import { EMPTY_PROGRESS } from '@/lib/progress/constants'
import { readToday } from '@/lib/progress/utils'

/** Download, restore and reset of the data kept on this device. */
export const useBackup = () => {
  const locale = useLocale()
  const [vault, setVault] = useAtom(vaultAtom)
  const [state, setState] = useState<BackupState>(BACKUP_IDLE)

  const onDownload = () => {
    const file = backupFileName(readToday())
    const blob = new Blob([serializeVault(vault)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = file
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
    setState({ step: 'downloaded', file, incoming: null })
  }

  const onFile = (event: FileEvent) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    const invalid = () => setState({ ...BACKUP_IDLE, step: 'invalid' })
    if (file.size > BACKUP_MAX_BYTES) {
      invalid()
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      const incoming =
        typeof reader.result === 'string' ? parseBackup(reader.result) : null
      if (incoming) setState({ step: 'restore', file: file.name, incoming })
      else invalid()
    }
    reader.onerror = invalid
    reader.readAsText(file)
  }

  const onRestore = () => {
    if (state.incoming) setVault(state.incoming)
    setState({ ...BACKUP_IDLE, step: 'restored' })
  }

  const onReset = () => {
    setVault((current) => ({
      ...current,
      data: { ...current.data, [current.activeId]: EMPTY_PROGRESS },
    }))
    setState({ ...BACKUP_IDLE, step: 'resetDone' })
  }

  return {
    locale,
    backup: buildBackup(vault, state, locale, {
      onDownload,
      onFile,
      onRestore,
      onAskReset: () => setState({ ...BACKUP_IDLE, step: 'reset' }),
      onReset,
      onCancel: () => setState(BACKUP_IDLE),
    }),
  }
}
