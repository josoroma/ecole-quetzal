import { z } from 'zod'

import { GrammarTagSchema, TenseSchema } from '@/lib/grammar/schema'
import { TxtSchema } from '@/lib/i18n/schema'
import { MentalSkillSchema } from '@/lib/mental/schema'

/**
 * The catalogue of interactive labs. A lesson places one with
 * `{ kind: 'lab', lab: { id: 'fraction-bars', mode: 'comparer' } }`; the
 * component for that id reads the rest of the object as its settings.
 */

// Mathématiques
export const PlaceValueLabSchema = z.strictObject({
  id: z.literal('place-value'),
  /** Adds the tenths, hundredths and thousandths columns. */
  decimals: z.boolean().optional(),
  start: z.number().nonnegative().optional(),
})

export const NumberLineLabSchema = z.strictObject({
  id: z.literal('number-line'),
  min: z.number(),
  max: z.number(),
  step: z.number().positive(),
  labelEvery: z.number().int().positive().optional(),
  /** Numbers to place one after the other. Without targets the line is free to explore. */
  targets: z.array(z.number()).max(6).optional(),
})

export const FractionBarsLabSchema = z.strictObject({
  id: z.literal('fraction-bars'),
  mode: z.enum(['construire', 'comparer', 'equivalentes', 'additionner']),
})

export const DecimalGridLabSchema = z.strictObject({
  id: z.literal('decimal-grid'),
  mode: z.enum(['decimal', 'pourcentage']),
})

export const ColumnOperationLabSchema = z.strictObject({
  id: z.literal('column-operation'),
  operation: z.enum(['addition', 'soustraction', 'multiplication']),
  a: z.number().nonnegative(),
  b: z.number().nonnegative(),
})

export const DivisionLabSchema = z.strictObject({
  id: z.literal('division'),
  dividend: z.number().positive(),
  divisor: z.number().int().positive(),
  /** Decimal places to carry the quotient to. 0 stops at the remainder. */
  decimals: z.number().int().min(0).max(3).optional(),
})

export const ProportionLabSchema = z.strictObject({
  id: z.literal('proportion'),
  scenario: z.enum(['recette', 'prix', 'vitesse', 'echelle', 'pourcentage']),
})

export const UnitConverterLabSchema = z.strictObject({
  id: z.literal('unit-converter'),
  quantity: z.enum(['longueur', 'masse', 'contenance', 'aire']),
})

export const ClockLabSchema = z.strictObject({
  id: z.literal('clock'),
  mode: z.enum(['lire', 'duree']),
  /** Language the time is written out in. French by default. */
  language: z.enum(['fr', 'en']).optional(),
})

export const AreaGridLabSchema = z.strictObject({
  id: z.literal('area-grid'),
  mode: z.enum(['rectangle', 'triangle', 'compose']),
})

export const AngleExplorerLabSchema = z.strictObject({
  id: z.literal('angle-explorer'),
  mode: z.enum(['explorer', 'estimer']),
})

export const ShapeExplorerLabSchema = z.strictObject({
  id: z.literal('shape-explorer'),
  family: z.enum(['triangles', 'quadrilateres', 'cercle']),
})

export const SymmetryLabSchema = z.strictObject({
  id: z.literal('symmetry'),
  axis: z.enum(['vertical', 'horizontal', 'oblique']),
})

export const VolumeCubesLabSchema = z.strictObject({
  id: z.literal('volume-cubes'),
})

export const BarChartLabSchema = z.strictObject({
  id: z.literal('bar-chart'),
  title: TxtSchema,
  unit: TxtSchema,
  data: z
    .array(
      z.strictObject({ label: TxtSchema, value: z.number().nonnegative() }),
    )
    .min(2)
    .max(8),
})

export const MentalMathLabSchema = z.strictObject({
  id: z.literal('mental-math'),
  skill: MentalSkillSchema,
})

// Français
export const TaggerLabSchema = z.strictObject({
  id: z.literal('tagger'),
  mode: z.enum(['classes', 'fonctions']),
  /** The labels offered. Tokens without a tag are not to be labelled. */
  tags: z.array(GrammarTagSchema).min(2).max(6),
  sentences: z
    .array(
      z.strictObject({
        tokens: z
          .array(
            z.strictObject({
              text: z.string().min(1),
              tag: GrammarTagSchema.optional(),
            }),
          )
          .min(2)
          .max(14),
      }),
    )
    .min(1)
    .max(6),
})

export const ConjugatorLabSchema = z.strictObject({
  id: z.literal('conjugator'),
  /** Infinitives the conjugation engine knows (see lib/labs/conjugator). */
  verbs: z.array(z.string().min(2)).min(1).max(8),
  tenses: z.array(TenseSchema).min(1).max(8),
})

export const WordBuilderLabSchema = z.strictObject({
  id: z.literal('word-builder'),
  prefixes: z.array(z.string().min(1)).max(6),
  suffixes: z.array(z.string().min(1)).max(6),
  bases: z
    .array(
      z.strictObject({
        base: z.string().min(1),
        /** Real words that can be built on this base. '' means no prefix or no suffix. */
        words: z
          .array(
            z.strictObject({
              prefix: z.string(),
              suffix: z.string(),
              word: z.string().min(1),
              meaning: TxtSchema,
            }),
          )
          .min(1)
          .max(8),
      }),
    )
    .min(1)
    .max(5),
})

const NounPhraseSchema = z.tuple([z.string(), z.string(), z.string()])

export const AgreementLabSchema = z.strictObject({
  id: z.literal('agreement'),
  /** Each form is [déterminant, nom, adjectif]: masculine/feminine, singular/plural. */
  phrases: z
    .array(
      z.strictObject({
        ms: NounPhraseSchema,
        fs: NounPhraseSchema,
        mp: NounPhraseSchema,
        fp: NounPhraseSchema,
      }),
    )
    .min(1)
    .max(6),
})

// Histoire, géographie, EMC
export const TimelineLabSchema = z.strictObject({
  id: z.literal('timeline'),
  mode: z.enum(['explorer', 'placer']),
  start: z.number().int(),
  end: z.number().int(),
  events: z
    .array(
      z.strictObject({
        year: z.number().int(),
        /** Last year of a period; leave out for a single date. */
        end: z.number().int().optional(),
        label: TxtSchema,
        detail: TxtSchema.optional(),
      }),
    )
    .min(3)
    .max(12),
})

export const FranceMapLabSchema = z.strictObject({
  id: z.literal('france-map'),
  layer: z.enum(['villes', 'fleuves', 'reliefs', 'voisins']),
  mode: z.enum(['explorer', 'trouver']),
})

export const WorldMapLabSchema = z.strictObject({
  id: z.literal('world-map'),
  mode: z.enum(['explorer', 'trouver']),
})

export const EuropeUnionLabSchema = z.strictObject({
  id: z.literal('europe-union'),
})

export const RepublicLabSchema = z.strictObject({
  id: z.literal('republic'),
  view: z.enum(['symboles', 'institutions']),
})

// Sciences et technologie
export const StatesOfMatterLabSchema = z.strictObject({
  id: z.literal('states-of-matter'),
})

export const WaterCycleLabSchema = z.strictObject({
  id: z.literal('water-cycle'),
})

export const MixturesLabSchema = z.strictObject({
  id: z.literal('mixtures'),
})

export const CircuitLabSchema = z.strictObject({
  id: z.literal('circuit'),
  mode: z.enum(['simple', 'conducteurs', 'serie-derivation']),
})

export const SolarSystemLabSchema = z.strictObject({
  id: z.literal('solar-system'),
})

export const EarthSunLabSchema = z.strictObject({
  id: z.literal('earth-sun'),
  view: z.enum(['jour-nuit', 'saisons']),
})

export const EnergyChainLabSchema = z.strictObject({
  id: z.literal('energy-chain'),
})

export const ClassificationLabSchema = z.strictObject({
  id: z.literal('classification'),
})

export const FoodWebLabSchema = z.strictObject({
  id: z.literal('food-web'),
})

export const BodyLabSchema = z.strictObject({
  id: z.literal('body'),
  system: z.enum(['digestion', 'respiration', 'circulation']),
})

export const PlantGrowthLabSchema = z.strictObject({
  id: z.literal('plant-growth'),
})

export const GearsLabSchema = z.strictObject({
  id: z.literal('gears'),
})

export const RobotLabSchema = z.strictObject({
  id: z.literal('robot'),
  level: z.number().int().min(1).max(4),
})

// Langues
export const VocabCardsLabSchema = z.strictObject({
  id: z.literal('vocab-cards'),
  language: z.enum(['en', 'fr']),
  cards: z
    .array(
      z.strictObject({
        word: z.string().min(1),
        translation: TxtSchema,
        /** One emoji used as the picture. */
        picture: z.string().min(1).max(8),
      }),
    )
    .min(4)
    .max(16),
})

export const DialogueLabSchema = z.strictObject({
  id: z.literal('dialogue'),
  language: z.enum(['en', 'fr']),
  lines: z
    .array(
      z.strictObject({
        speaker: z.string().min(1),
        text: z.string().min(1),
        translation: TxtSchema,
      }),
    )
    .min(2)
    .max(12),
})

// Méthodologie
export const TimetableLabSchema = z.strictObject({
  id: z.literal('timetable'),
})

export const MemoryCurveLabSchema = z.strictObject({
  id: z.literal('memory-curve'),
})

export const LabSpecSchema = z.discriminatedUnion('id', [
  PlaceValueLabSchema,
  NumberLineLabSchema,
  FractionBarsLabSchema,
  DecimalGridLabSchema,
  ColumnOperationLabSchema,
  DivisionLabSchema,
  ProportionLabSchema,
  UnitConverterLabSchema,
  ClockLabSchema,
  AreaGridLabSchema,
  AngleExplorerLabSchema,
  ShapeExplorerLabSchema,
  SymmetryLabSchema,
  VolumeCubesLabSchema,
  BarChartLabSchema,
  MentalMathLabSchema,
  TaggerLabSchema,
  ConjugatorLabSchema,
  WordBuilderLabSchema,
  AgreementLabSchema,
  TimelineLabSchema,
  FranceMapLabSchema,
  WorldMapLabSchema,
  EuropeUnionLabSchema,
  RepublicLabSchema,
  StatesOfMatterLabSchema,
  WaterCycleLabSchema,
  MixturesLabSchema,
  CircuitLabSchema,
  SolarSystemLabSchema,
  EarthSunLabSchema,
  EnergyChainLabSchema,
  ClassificationLabSchema,
  FoodWebLabSchema,
  BodyLabSchema,
  PlantGrowthLabSchema,
  GearsLabSchema,
  RobotLabSchema,
  VocabCardsLabSchema,
  DialogueLabSchema,
  TimetableLabSchema,
  MemoryCurveLabSchema,
])

export type LabSpec = z.infer<typeof LabSpecSchema>
