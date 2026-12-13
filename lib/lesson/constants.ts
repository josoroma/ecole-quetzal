import {
  Alert02Icon,
  BulbIcon,
  Compass01Icon,
  Globe02Icon,
  Idea01Icon,
  PencilEdit02Icon,
} from '@hugeicons/core-free-icons'
import type { IconSvgElement } from '@hugeicons/react'

import type { CalloutTone } from '@/lib/content/types'
import type { ItemState } from '@/lib/exercises/types'
import type { L10n } from '@/lib/i18n/types'

export const CALLOUT_STYLES: Record<
  CalloutTone,
  { box: string; label: string; icon: IconSvgElement }
> = {
  idee: {
    box: 'border-signal/25 bg-signal/5',
    label: 'text-signal',
    icon: Idea01Icon,
  },
  attention: {
    box: 'border-bad/30 bg-bad/5',
    label: 'text-bad',
    icon: Alert02Icon,
  },
  astuce: {
    box: 'border-warn/35 bg-warn/8',
    label: 'text-warn',
    icon: BulbIcon,
  },
  methode: {
    box: 'border-methodo/30 bg-methodo/5',
    label: 'text-methodo',
    icon: Compass01Icon,
  },
  exemple: {
    box: 'border-border bg-card',
    label: 'text-muted-foreground',
    icon: PencilEdit02Icon,
  },
  culture: {
    box: 'border-anglais/25 bg-anglais/5',
    label: 'text-anglais',
    icon: Globe02Icon,
  },
}

/** How an option, a chip or a gap looks in each state. */
export const ITEM_STYLES: Record<ItemState, string> = {
  idle: 'bg-background ring-foreground/12 hover:ring-foreground/30',
  checked: 'bg-signal/10 ring-signal text-foreground',
  right: 'bg-good/12 ring-good text-foreground',
  wrong: 'bg-bad/10 ring-bad text-foreground',
  missed: 'bg-good/5 ring-good/50 text-foreground',
}

/** Background of the numbered badge shared by the two halves of a pair. */
export const PAIR_STYLES: string[] = [
  'bg-muted text-muted-foreground',
  'bg-maths text-background',
  'bg-francais text-background',
  'bg-histoire text-background',
  'bg-sciences text-background',
  'bg-anglais text-background',
  'bg-methodo text-background',
]

export const RUN_STEP_STYLES: Record<
  'todo' | 'current' | 'right' | 'wrong',
  string
> = {
  todo: 'bg-muted',
  current: 'bg-signal',
  right: 'bg-good',
  wrong: 'bg-bad',
}

/** The sentence under the mark at the end of a run, from weakest to strongest. */
export const RUN_MESSAGES: { from: number; text: L10n }[] = [
  {
    from: 0,
    text: {
      fr: 'Cette leçon n’est pas encore en place. Relis-la, puis recommence : c’est en se trompant qu’on apprend.',
      es: 'Esta lección todavía no está asentada. Vuelve a leerla y empieza de nuevo: equivocándose se aprende.',
    },
  },
  {
    from: 0.5,
    text: {
      fr: 'Tu es en chemin. Regarde les explications des questions manquées, puis réessaie.',
      es: 'Vas por buen camino. Mira las explicaciones de las preguntas falladas y vuelve a intentarlo.',
    },
  },
  {
    from: 0.6,
    text: {
      fr: 'L’essentiel est compris. Encore un essai pour viser les trois étoiles ?',
      es: 'Lo esencial está comprendido. ¿Otro intento para llegar a las tres estrellas?',
    },
  },
  {
    from: 0.85,
    text: {
      fr: 'Tu maîtrises cette leçon. Elle reviendra dans tes révisions pour rester en mémoire.',
      es: 'Dominas esta lección. Volverá en tus repasos para que se quede en la memoria.',
    },
  },
]
