import { atom } from 'jotai'
import { atomWithStorage } from 'jotai/utils'

import { EMPTY_VAULT, STORAGE_KEY } from '@/lib/progress/constants'
import type { Progress, Vault } from '@/lib/progress/schema'
import {
  activeProfile,
  activeProgress,
  withProgress,
} from '@/lib/progress/utils'

/** Every pupil on this device and what each has done. Lives in localStorage. */
export const vaultAtom = atomWithStorage<Vault>(STORAGE_KEY, EMPTY_VAULT)

export const profileAtom = atom((get) => activeProfile(get(vaultAtom)))

/** The active pupil's progress. Write with a function of the current value. */
export const progressAtom = atom(
  (get) => activeProgress(get(vaultAtom)),
  (_get, set, update: (current: Progress) => Progress) =>
    set(vaultAtom, (vault) => withProgress(vault, update)),
)
