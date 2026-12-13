import type {
  ChoiceOption,
  LabMissionProps,
  StatItem,
} from '@/lib/controls/types'
import type { MentalRoundView } from '@/lib/mental/types'

export type MentalMathView = {
  /** The round itself: the board, the pad and the result. */
  round: MentalRoundView
  mission: LabMissionProps
  modes: {
    label: string
    options: ChoiceOption[]
    value: string
    onChange: (next: string[]) => void
  }
  stats: StatItem[]
  reading: string
}
