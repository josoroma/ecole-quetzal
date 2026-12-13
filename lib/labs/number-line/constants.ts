import type { L10n } from '@/lib/i18n/types'

export const VIEW_WIDTH = 360
export const VIEW_HEIGHT = 150
export const LINE_X0 = 40
export const LINE_X1 = 320
export const LINE_Y = 84
export const MAX_ZOOM = 3
/** Ticks drawn at most; a longer line is thinned. */
export const MAX_TICKS = 100
export const ZOOM_LABEL_EVERY = 5

export const NUMBER_LINE_TEXT = {
  place: {
    fr: 'Place {target} sur la droite graduée.',
    es: 'Coloca {target} en la recta numérica.',
  },
  placeDone: {
    fr: 'Bravo : le repère est bien sur {target}.',
    es: 'Muy bien: la marca está justo en {target}.',
  },
  explore: {
    fr: 'Déplace le repère, puis zoome pour trouver un nombre entre deux graduations.',
    es: 'Mueve la marca y haz zoom para encontrar un número entre dos marcas.',
  },
  exploreDone: {
    fr: 'Entre deux graduations, il y a encore des nombres : tu peux zoomer encore.',
    es: 'Entre dos marcas todavía hay números: puedes seguir haciendo zoom.',
  },
  next: { fr: 'Un autre', es: 'Otro' },
  restart: { fr: 'Recommencer', es: 'Empezar de nuevo' },
  marker: { fr: 'Repère', es: 'Marca' },
  zoom: { fr: 'Zoom', es: 'Zoom' },
  statValue: { fr: 'Nombre sous le repère', es: 'Número bajo la marca' },
  statTick: { fr: 'Une graduation vaut', es: 'Una marca vale' },
  statZoom: { fr: 'Zoom', es: 'Zoom' },
  statTarget: { fr: 'À placer', es: 'Por colocar' },
  readStart: {
    fr: 'Une graduation vaut {tick}. Compte les graduations depuis le début de la droite, puis touche ou glisse pour poser le repère.',
    es: 'Una marca vale {tick}. Cuenta las marcas desde el inicio de la recta y toca o desliza para poner la marca.',
  },
  readRight: {
    fr: '{value} est à {count} {unit} de {min} : chaque graduation vaut {tick}.',
    es: '{value} está a {count} {unit} de {min}: cada marca vale {tick}.',
  },
  readLeft: {
    fr: 'Tu as placé {value}. Il faut aller à droite : {count} {unit} de plus, de {tick} chacune.',
    es: 'Pusiste {value}. Hay que ir a la derecha: {count} {unit} más, de {tick} cada una.',
  },
  readRightOf: {
    fr: 'Tu as placé {value}. Il faut aller à gauche : {count} {unit} de moins, de {tick} chacune.',
    es: 'Pusiste {value}. Hay que ir a la izquierda: {count} {unit} menos, de {tick} cada una.',
  },
  readFree: {
    fr: 'Le repère est sur {value}. Une graduation vaut {tick}.',
    es: 'La marca está en {value}. Una marca vale {tick}.',
  },
  readZoom: {
    fr: 'Le zoom coupe l’intervalle en dix : une graduation vaut maintenant {tick}. Il y a toujours un nombre entre deux nombres.',
    es: 'El zoom corta el intervalo en diez: ahora una marca vale {tick}. Siempre hay un número entre dos números.',
  },
  readZoomTarget: {
    fr: 'Une graduation vaut maintenant {tick}. Le nombre à placer est entre deux graduations du zoom précédent.',
    es: 'Ahora una marca vale {tick}. El número por colocar está entre dos marcas del zoom anterior.',
  },
} satisfies Record<string, L10n>

/** Singular and plural of "graduation" / "marca". */
export const GRADUATION_WORDS = {
  fr: ['graduation', 'graduations'],
  es: ['marca', 'marcas'],
} as const
