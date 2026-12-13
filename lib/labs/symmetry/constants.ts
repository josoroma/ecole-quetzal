import type { L10n } from '@/lib/i18n/types'
import type { SymmetryAxis, SymmetryTone } from '@/lib/labs/symmetry/types'

/** The grid has 8 × 8 cells; the axis cuts it in two equal halves. */
export const GRID_CELLS = 8
export const CELL_SIZE = 38
export const GRID_MARGIN = 18
export const SYMMETRY_SIZE = { width: 340, height: 340 }
/** Seconds the fold takes. */
export const FOLD_SECONDS = 0.7

/** Full class names, so Tailwind sees them. */
export const SYMMETRY_TONES: SymmetryTone[] = [
  {
    fill: 'fill-maths',
    swatch: 'bg-maths',
    name: { fr: 'violet', es: 'violeta' },
  },
  {
    fill: 'fill-fire',
    swatch: 'bg-fire',
    name: { fr: 'orange', es: 'naranja' },
  },
  {
    fill: 'fill-leaf',
    swatch: 'bg-leaf',
    name: { fr: 'vert', es: 'verde' },
  },
]

/** The turn of the fold: the pupil's cells flip around the axis. */
export const FOLD_ANGLES: Record<SymmetryAxis, number> = {
  vertical: 90,
  horizontal: 0,
  oblique: 45,
}

/**
 * The figures, row by row. `.` is empty; `a`, `b`, `c` are the colours of
 * SYMMETRY_TONES. A figure keeps to its own side of the axis (the cells on
 * the diagonal belong to both sides). Each axis has four, harder each time.
 */
export const SYMMETRY_FIGURES: Record<SymmetryAxis, string[][]> = {
  vertical: [
    [
      '........',
      '...a....',
      '..aa....',
      '.aaa....',
      '..aa....',
      '...a....',
      '........',
      '........',
    ],
    [
      '........',
      'aa......',
      'aab.....',
      '.bbb....',
      '..bb....',
      '...a....',
      '........',
      '........',
    ],
    [
      '...c....',
      '..cc....',
      '.aac....',
      'aabb....',
      '.aab....',
      '..bb....',
      '...b....',
      '........',
    ],
    [
      'a.......',
      'aa.b....',
      '.a.b....',
      '..bb....',
      'cc......',
      'cc.a....',
      '...a....',
      'a.a.....',
    ],
  ],
  horizontal: [
    [
      '........',
      '...aaa..',
      '..aaaa..',
      '........',
      '........',
      '........',
      '........',
      '........',
    ],
    [
      '.ab.....',
      '.abb....',
      '.bbb....',
      '..bba...',
      '........',
      '........',
      '........',
      '........',
    ],
    [
      '....a...',
      '...aa...',
      '..bbc...',
      '.abbcc..',
      '........',
      '........',
      '........',
      '........',
    ],
    [
      'a..c....',
      'aa.cc.b.',
      '.a..cbb.',
      '..bb.b..',
      '........',
      '........',
      '........',
      '........',
    ],
  ],
  oblique: [
    [
      '........',
      '........',
      '........',
      'a.......',
      'a.......',
      'aa......',
      'aaa.....',
      '.aaa....',
    ],
    [
      'a.......',
      'ba......',
      'bbb.....',
      '...a....',
      'a..aa...',
      '........',
      '..b.....',
      '...b....',
    ],
    [
      '........',
      '........',
      '..a.....',
      '.aab....',
      'aabbc...',
      'abbcc...',
      '.cc.c...',
      '..a..a..',
    ],
    [
      '........',
      'c.......',
      'cc......',
      '..a.....',
      'b..a....',
      '.b..c...',
      'bb.c.c..',
      '..cc..a.',
    ],
  ],
}

export const SYMMETRY_MISSIONS: L10n[] = [
  {
    fr: 'Complète la figure : colorie, de l’autre côté de l’axe, les cases qui se reflètent comme dans un miroir.',
    es: 'Completa la figura: colorea, al otro lado del eje, las casillas que se reflejan como en un espejo.',
  },
  {
    fr: 'Deux couleurs cette fois : le reflet d’une case a la même couleur qu’elle.',
    es: 'Ahora hay dos colores: el reflejo de una casilla tiene su mismo color.',
  },
  {
    fr: 'Cette figure touche l’axe. Complète-la : son reflet doit se coller à elle.',
    es: 'Esta figura toca el eje. Complétala: su reflejo debe quedar pegado a ella.',
  },
  {
    fr: 'Une figure en plusieurs morceaux, trois couleurs : prends ton temps, puis plie pour vérifier.',
    es: 'Una figura en varios trozos, con tres colores: tómate tu tiempo y luego dobla para comprobar.',
  },
]

export const SYMMETRY_DONE: Record<SymmetryAxis, L10n> = {
  vertical: {
    fr: 'Juste ! Chaque case a sa jumelle de l’autre côté de l’axe, à la même hauteur et à la même distance de l’axe.',
    es: '¡Bien! Cada casilla tiene su gemela al otro lado del eje, a la misma altura y a la misma distancia del eje.',
  },
  horizontal: {
    fr: 'Juste ! Chaque case a sa jumelle de l’autre côté de l’axe, dans la même colonne et à la même distance de l’axe.',
    es: '¡Bien! Cada casilla tiene su gemela al otro lado del eje, en la misma columna y a la misma distancia del eje.',
  },
  oblique: {
    fr: 'Juste ! Même avec un axe penché, chaque case a sa jumelle à la même distance de l’axe, de l’autre côté.',
    es: '¡Bien! Aunque el eje esté inclinado, cada casilla tiene su gemela a la misma distancia del eje, al otro lado.',
  },
}

export const SYMMETRY_TEXT = {
  next: { fr: 'Une autre figure', es: 'Otra figura' },
  skip: { fr: 'Changer', es: 'Cambiar' },
  fold: { fr: 'Plier', es: 'Doblar' },
  unfold: { fr: 'Déplier', es: 'Desdoblar' },
  clear: { fr: 'Effacer', es: 'Borrar' },
  brush: { fr: 'Couleur du crayon', es: 'Color del lápiz' },
  copy: { fr: 'Case à colorier', es: 'Casilla para colorear' },
  painted: { fr: 'Case coloriée en {tone}', es: 'Casilla de color {tone}' },
  cell: {
    fr: 'Ligne {row}, colonne {col}',
    es: 'Fila {row}, columna {col}',
  },
  toCopy: { fr: 'Cases à copier', es: 'Casillas por copiar' },
  placed: { fr: 'Bien placées', es: 'Bien puestas' },
  toFix: { fr: 'À corriger', es: 'Por corregir' },
  hintMissing: {
    fr: 'Il manque {count} case(s) : cherche les cases coloriées dont le reflet est encore vide.',
    es: 'Faltan {count} casilla(s): busca las casillas coloreadas cuyo reflejo sigue vacío.',
  },
  hintExtra: {
    fr: '{count} case(s) coloriée(s) n’ont pas de jumelle de l’autre côté de l’axe.',
    es: '{count} casilla(s) coloreada(s) no tienen gemela al otro lado del eje.',
  },
  hintTone: {
    fr: '{count} case(s) ont la bonne place mais pas la bonne couleur.',
    es: '{count} casilla(s) están bien puestas pero no tienen el color correcto.',
  },
  hintFolded: {
    fr: 'Les cases qui ne se superposent pas sont entourées. Déplie et corrige-les.',
    es: 'Las casillas que no coinciden están rodeadas. Desdobla y corrígelas.',
  },
  readStart: {
    fr: 'L’axe de symétrie est la ligne en pointillés. Deux cases symétriques sont à la même distance de l’axe, de chaque côté, sur une ligne perpendiculaire à l’axe.',
    es: 'El eje de simetría es la línea de puntos. Dos casillas simétricas están a la misma distancia del eje, una a cada lado, sobre una línea perpendicular al eje.',
  },
  readFolded: {
    fr: 'Le papier est plié le long de l’axe : ton dessin vient se poser sur la figure. Les cases qui se superposent sont bien placées.',
    es: 'El papel está doblado por el eje: tu dibujo se posa sobre la figura. Las casillas que coinciden están bien puestas.',
  },
  readFoldedDone: {
    fr: 'En pliant le long de l’axe, les deux moitiés se superposent exactement : la figure est symétrique.',
    es: 'Al doblar por el eje, las dos mitades coinciden exactamente: la figura es simétrica.',
  },
  axis: { fr: 'Axe de symétrie', es: 'Eje de simetría' },
} satisfies Record<string, L10n>
