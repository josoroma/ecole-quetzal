import type { L10n } from '@/lib/i18n/types'
import type {
  CellTone,
  MissionKind,
  Scenario,
  ScenarioData,
  TickTone,
} from '@/lib/labs/proportion/types'

/** The kinds of challenge, in the order they come. */
export const MISSION_KINDS: MissionKind[] = [
  'slide',
  'find-b',
  'find-b',
  'find-a',
  'find-b',
]

export const VIEW_WIDTH = 360
export const VIEW_HEIGHT = 312
/** Left edge of the table's columns, and the width of one. */
export const TABLE_LEFT = 96
export const COLUMN_WIDTH = 86
export const ROW_HEIGHT = 40
export const ROW_A_TOP = 56
export const ROW_B_TOP = 100
export const HEAD_Y = 14
/** Where the arcs of the table start and end, above and below it. */
export const ARC_TOP_Y = 50
export const ARC_TOP_PEAK = 22
export const ARC_BOTTOM_Y = 146
export const ARC_BOTTOM_PEAK = 184
export const LINE_LEFT = 24
export const LINE_RIGHT = 336
export const LINE_A_Y = 226
export const LINE_B_Y = 274
export const TICK_HALF = 6
/** Two tick labels closer than this would overlap. */
export const TICK_GAP = 36

/** Candidate answers shown to the pupil, the right one among them. */
export const CHOICE_COUNT = 4

export const CELL_STYLES: Record<CellTone, string> = {
  ink: 'fill-foreground text-[18px] font-semibold',
  unit: 'fill-sun text-[18px] font-bold',
  now: 'fill-maths text-[18px] font-bold',
  ask: 'fill-fire text-[20px] font-bold',
}

export const TICK_STYLES: Record<TickTone, string> = {
  zero: 'stroke-foreground/40',
  unit: 'stroke-sun',
  base: 'stroke-water',
  now: 'stroke-maths',
}

export const TICK_TEXT_STYLES: Record<TickTone, string> = {
  zero: 'fill-foreground/60 text-[12px]',
  unit: 'fill-sun text-[12px] font-semibold',
  base: 'fill-water text-[12px] font-semibold',
  now: 'fill-maths text-[13px] font-bold',
}

export const PROPORTION_SETTLED = { opacity: 1 }

export const SCENARIOS: Record<Scenario, ScenarioData> = {
  recette: {
    base: { a: 4, b: 20000 },
    unit: 5000,
    min: 1,
    max: 12,
    step: 1,
    rowA: { fr: 'Personnes', es: 'Personas' },
    rowB: { fr: 'Farine (g)', es: 'Harina (g)' },
    unitA: {
      one: { fr: 'personne', es: 'persona' },
      many: { fr: 'personnes', es: 'personas' },
    },
    unitB: {
      one: { fr: 'g de farine', es: 'g de harina' },
      many: { fr: 'g de farine', es: 'g de harina' },
    },
    ask: [6, 3, 10, 7, 9],
    slide: {
      fr: 'Règle le nombre de personnes pour avoir {b}.',
      es: 'Ajusta el número de personas para tener {b}.',
    },
    findB: {
      fr: 'Pour {a}, quelle masse de farine faut-il ?',
      es: 'Para {a}, ¿cuánta harina hace falta?',
    },
    findA: {
      fr: 'Avec {b}, pour combien de personnes est la recette ?',
      es: 'Con {b}, ¿para cuántas personas sirve la receta?',
    },
    note: {
      fr: 'Une recette garde son goût si tout est multiplié par le même nombre : 4 personnes ou 8, la farine suit.',
      es: 'Una receta conserva su sabor si todo se multiplica por el mismo número: para 4 personas o para 8, la harina sigue.',
    },
  },
  prix: {
    base: { a: 3, b: 450 },
    unit: 150,
    min: 1,
    max: 12,
    step: 1,
    rowA: { fr: 'Cahiers', es: 'Cuadernos' },
    rowB: { fr: 'Prix (€)', es: 'Precio (€)' },
    unitA: {
      one: { fr: 'cahier', es: 'cuaderno' },
      many: { fr: 'cahiers', es: 'cuadernos' },
    },
    unitB: { one: { fr: '€', es: '€' }, many: { fr: '€', es: '€' } },
    ask: [5, 8, 10, 6, 12],
    slide: {
      fr: 'Règle le nombre de cahiers pour payer {b}.',
      es: 'Ajusta el número de cuadernos para pagar {b}.',
    },
    findB: { fr: 'Combien coûtent {a} ?', es: '¿Cuánto cuestan {a}?' },
    findA: {
      fr: 'Avec {b}, combien de cahiers peux-tu acheter ?',
      es: 'Con {b}, ¿cuántos cuadernos puedes comprar?',
    },
    note: {
      fr: 'Deux fois plus de cahiers coûtent deux fois plus cher : le prix d’un cahier ne change pas.',
      es: 'El doble de cuadernos cuesta el doble: el precio de un cuaderno no cambia.',
    },
  },
  vitesse: {
    base: { a: 60, b: 1500 },
    unit: 25,
    min: 5,
    max: 120,
    step: 5,
    rowA: { fr: 'Durée (min)', es: 'Duración (min)' },
    rowB: { fr: 'Distance (km)', es: 'Distancia (km)' },
    unitA: { one: { fr: 'min', es: 'min' }, many: { fr: 'min', es: 'min' } },
    unitB: { one: { fr: 'km', es: 'km' }, many: { fr: 'km', es: 'km' } },
    ask: [20, 45, 90, 30, 100],
    slide: {
      fr: 'Règle la durée pour parcourir {b}.',
      es: 'Ajusta la duración para recorrer {b}.',
    },
    findB: {
      fr: 'À vitesse constante, quelle distance en {a} ?',
      es: 'A velocidad constante, ¿qué distancia se recorre en {a}?',
    },
    findA: {
      fr: 'Combien de temps faut-il pour parcourir {b} ?',
      es: '¿Cuánto tiempo hace falta para recorrer {b}?',
    },
    note: {
      fr: 'À 15 km/h, on parcourt 15 km en 60 minutes : en 30 minutes, deux fois moins de temps, deux fois moins de distance.',
      es: 'A 15 km/h se recorren 15 km en 60 minutos: en 30 minutos, la mitad del tiempo, la mitad de la distancia.',
    },
  },
  echelle: {
    base: { a: 2, b: 1000 },
    unit: 500,
    min: 1,
    max: 12,
    step: 1,
    rowA: { fr: 'Carte (cm)', es: 'Mapa (cm)' },
    rowB: { fr: 'Réel (km)', es: 'Real (km)' },
    unitA: {
      one: { fr: 'cm sur la carte', es: 'cm en el mapa' },
      many: { fr: 'cm sur la carte', es: 'cm en el mapa' },
    },
    unitB: {
      one: { fr: 'km en vrai', es: 'km en la realidad' },
      many: { fr: 'km en vrai', es: 'km en la realidad' },
    },
    ask: [7, 3, 10, 4, 11],
    slide: {
      fr: 'Règle la longueur sur la carte pour représenter {b}.',
      es: 'Ajusta la longitud en el mapa para representar {b}.',
    },
    findB: {
      fr: '{a} : quelle distance réelle cela représente-t-il ?',
      es: '{a}: ¿qué distancia real representa?',
    },
    findA: {
      fr: '{b} : combien de centimètres sur la carte ?',
      es: '{b}: ¿cuántos centímetros en el mapa?',
    },
    note: {
      fr: 'Sur cette carte, 1 cm représente 5 km. Une longueur deux fois plus grande sur la carte représente une distance deux fois plus grande en vrai.',
      es: 'En este mapa, 1 cm representa 5 km. Una longitud el doble de grande en el mapa representa una distancia el doble de grande en la realidad.',
    },
  },
  pourcentage: {
    base: { a: 100, b: 2500 },
    unit: 25,
    min: 10,
    max: 200,
    step: 10,
    rowA: { fr: 'Prix (€)', es: 'Precio (€)' },
    rowB: { fr: 'Réduction (€)', es: 'Descuento (€)' },
    unitA: { one: { fr: '€', es: '€' }, many: { fr: '€', es: '€' } },
    unitB: {
      one: { fr: '€ de réduction', es: '€ de descuento' },
      many: { fr: '€ de réduction', es: '€ de descuento' },
    },
    ask: [40, 80, 160, 60, 120],
    slide: {
      fr: 'Règle le prix pour que la réduction de 25 % soit de {b}.',
      es: 'Ajusta el precio para que el descuento del 25 % sea de {b}.',
    },
    findB: {
      fr: 'Quelle est la réduction de 25 % sur {a} ?',
      es: '¿Cuál es el descuento del 25 % sobre {a}?',
    },
    findA: {
      fr: 'Une réduction de 25 % fait {b}. Quel est le prix de départ ?',
      es: 'Un descuento del 25 % es de {b}. ¿Cuál es el precio inicial?',
    },
    note: {
      fr: '25 % veut dire 25 pour 100 : sur 100 €, la réduction est de 25 €. Sur 200 €, elle est de 50 €.',
      es: '25 % quiere decir 25 por cada 100: sobre 100 €, el descuento es de 25 €. Sobre 200 €, es de 50 €.',
    },
  },
}

export const PROPORTION_TEXT = {
  headBase: { fr: 'Départ', es: 'Inicio' },
  headUnit: { fr: 'Pour 1', es: 'Para 1' },
  headNow: { fr: 'Maintenant', es: 'Ahora' },
  slider: { fr: 'Ta valeur', es: 'Tu valor' },
  choices: { fr: 'Réponses possibles', es: 'Respuestas posibles' },
  slideStart: {
    fr: 'Bouge le curseur : les deux lignes changent ensemble.',
    es: 'Mueve el control: las dos filas cambian juntas.',
  },
  doneSlide: {
    fr: 'Juste : {a} donne {b}. Les deux lignes sont multipliées par le même nombre.',
    es: 'Correcto: {a} da {b}. Las dos filas se multiplican por el mismo número.',
  },
  doneFind: {
    fr: 'Juste : {a} correspond à {b}. Pour 1, c’est {unit} ; on multiplie ensuite par {count}.',
    es: 'Correcto: {a} corresponde a {b}. Para 1 es {unit}; luego se multiplica por {count}.',
  },
  slideMore: {
    fr: 'Tu as {b} : il en faut plus. Augmente la valeur du haut.',
    es: 'Tienes {b}: hace falta más. Aumenta el valor de arriba.',
  },
  slideLess: {
    fr: 'Tu as {b} : c’est trop. Diminue la valeur du haut.',
    es: 'Tienes {b}: es demasiado. Disminuye el valor de arriba.',
  },
  hintAdd: {
    fr: 'Tu as ajouté la même différence aux deux lignes. En proportionnalité, on multiplie les deux lignes par un même nombre.',
    es: 'Sumaste la misma diferencia en las dos filas. En proporcionalidad se multiplican las dos filas por el mismo número.',
  },
  hintUnitB: {
    fr: 'Cherche la valeur pour 1 : {unit}. Puis multiplie par {count}.',
    es: 'Busca el valor para 1: {unit}. Luego multiplica por {count}.',
  },
  hintUnitA: {
    fr: 'Pour 1, c’est {unit}. Combien de fois cette valeur entre-t-elle dans {b} ?',
    es: 'Para 1 es {unit}. ¿Cuántas veces cabe ese valor en {b}?',
  },
  next: { fr: 'Une autre', es: 'Otro' },
  skip: { fr: 'Changer', es: 'Cambiar' },
  statA: { fr: 'Ligne du haut', es: 'Fila de arriba' },
  statB: { fr: 'Ligne du bas', es: 'Fila de abajo' },
  statUnit: { fr: 'Pour 1', es: 'Para 1' },
  statFactor: { fr: 'On multiplie par', es: 'Se multiplica por' },
  reading: {
    fr: 'Dans un tableau de proportionnalité, on passe d’une ligne à l’autre en multipliant par un même nombre. Le passage par l’unité cherche d’abord la valeur pour 1, puis on la multiplie. Sur les deux droites graduées, les nombres restent alignés.',
    es: 'En una tabla de proporcionalidad se pasa de una fila a otra multiplicando por el mismo número. El paso por la unidad busca primero el valor para 1 y luego lo multiplica. En las dos rectas numéricas, los números quedan alineados.',
  },
} satisfies Record<string, L10n>
