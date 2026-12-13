import { describe, expect, it } from 'vitest'

import type { Tense } from '@/lib/grammar/schema'
import {
  DERIVED_VERBS,
  IRREGULAR_VERBS,
  SECOND_GROUP_VERBS,
} from '@/lib/labs/conjugator/constants'
import type {
  ConjugatorSpeech,
  ConjugatorState,
} from '@/lib/labs/conjugator/types'
import {
  activeRow,
  agree,
  buildConjugator,
  conjugate,
  initialConjugator,
  nextChallenge,
  phrase,
  pickTile,
  practiceTiles,
  tileKey,
  verbModel,
} from '@/lib/labs/conjugator/utils'

const ALL_TENSES: Tense[] = [
  'present',
  'imparfait',
  'futur',
  'passe-compose',
  'passe-simple',
  'plus-que-parfait',
  'conditionnel',
  'imperatif',
]

/** The table as a pupil reads it: "j'aime", "il/elle aime"… */
const table = (verb: string, tense: Tense) => {
  const result = conjugate(verb, tense)
  return result.kind === 'forms' ? result.forms.map((form) => form.text) : []
}

const SILENT: ConjugatorSpeech = {
  isSupported: false,
  speaking: null,
  onSpeak: () => {},
}

const view = (
  state: Partial<ConjugatorState>,
  verbs = ['finir'],
  tenses: Tense[] = ['present'],
) =>
  buildConjugator(
    { id: 'conjugator', verbs, tenses },
    { ...initialConjugator(), ...state },
    'fr',
    () => {},
    SILENT,
  )

describe('first group', () => {
  it('conjugates a regular verb in every simple tense', () => {
    expect(table('chanter', 'present')).toEqual([
      'je chante',
      'tu chantes',
      'il/elle chante',
      'nous chantons',
      'vous chantez',
      'ils/elles chantent',
    ])
    expect(table('chanter', 'imparfait')).toEqual([
      'je chantais',
      'tu chantais',
      'il/elle chantait',
      'nous chantions',
      'vous chantiez',
      'ils/elles chantaient',
    ])
    expect(table('chanter', 'futur')).toEqual([
      'je chanterai',
      'tu chanteras',
      'il/elle chantera',
      'nous chanterons',
      'vous chanterez',
      'ils/elles chanteront',
    ])
    expect(table('chanter', 'conditionnel')).toEqual([
      'je chanterais',
      'tu chanterais',
      'il/elle chanterait',
      'nous chanterions',
      'vous chanteriez',
      'ils/elles chanteraient',
    ])
    expect(table('chanter', 'passe-simple')).toEqual([
      'je chantai',
      'tu chantas',
      'il/elle chanta',
      'nous chantâmes',
      'vous chantâtes',
      'ils/elles chantèrent',
    ])
    expect(table('chanter', 'imperatif')).toEqual([
      'chante',
      'chantons',
      'chantez',
    ])
  })

  it('elides "je" before a vowel or a mute h', () => {
    expect(phrase('aimer', 'present', 'je')).toBe("j'aime")
    expect(phrase('écouter', 'imparfait', 'je')).toBe("j'écoutais")
    expect(phrase('habiter', 'present', 'je')).toBe("j'habite")
    expect(phrase('oublier', 'futur', 'je')).toBe("j'oublierai")
    expect(phrase('aimer', 'present', 'tu')).toBe('tu aimes')
    expect(phrase('jouer', 'present', 'je')).toBe('je joue')
  })

  it('keeps the soft g and c: -ger and -cer', () => {
    expect(table('manger', 'present')).toEqual([
      'je mange',
      'tu manges',
      'il/elle mange',
      'nous mangeons',
      'vous mangez',
      'ils/elles mangent',
    ])
    expect(table('manger', 'imparfait')).toEqual([
      'je mangeais',
      'tu mangeais',
      'il/elle mangeait',
      'nous mangions',
      'vous mangiez',
      'ils/elles mangeaient',
    ])
    expect(table('manger', 'passe-simple')).toEqual([
      'je mangeai',
      'tu mangeas',
      'il/elle mangea',
      'nous mangeâmes',
      'vous mangeâtes',
      'ils/elles mangèrent',
    ])
    expect(table('commencer', 'present')).toEqual([
      'je commence',
      'tu commences',
      'il/elle commence',
      'nous commençons',
      'vous commencez',
      'ils/elles commencent',
    ])
    expect(table('commencer', 'imparfait')).toEqual([
      'je commençais',
      'tu commençais',
      'il/elle commençait',
      'nous commencions',
      'vous commenciez',
      'ils/elles commençaient',
    ])
    expect(table('commencer', 'passe-simple')).toEqual([
      'je commençai',
      'tu commenças',
      'il/elle commença',
      'nous commençâmes',
      'vous commençâtes',
      'ils/elles commencèrent',
    ])
    expect(table('manger', 'imperatif')).toEqual([
      'mange',
      'mangeons',
      'mangez',
    ])
    expect(phrase('commencer', 'imperatif', 'nous')).toBe('commençons')
    expect(phrase('manger', 'futur', 'nous')).toBe('nous mangerons')
  })

  it('doubles the consonant or takes è: -eler and -eter', () => {
    expect(table('appeler', 'present')).toEqual([
      "j'appelle",
      'tu appelles',
      'il/elle appelle',
      'nous appelons',
      'vous appelez',
      'ils/elles appellent',
    ])
    expect(phrase('appeler', 'present', 'il')).toBe('il appelle')
    expect(phrase('appeler', 'present', 'nous')).toBe('nous appelons')
    expect(phrase('appeler', 'futur', 'je')).toBe("j'appellerai")
    expect(phrase('appeler', 'imparfait', 'je')).toBe("j'appelais")
    expect(table('jeter', 'present')).toEqual([
      'je jette',
      'tu jettes',
      'il/elle jette',
      'nous jetons',
      'vous jetez',
      'ils/elles jettent',
    ])
    expect(phrase('jeter', 'conditionnel', 'nous')).toBe('nous jetterions')
    expect(table('acheter', 'present')).toEqual([
      "j'achète",
      'tu achètes',
      'il/elle achète',
      'nous achetons',
      'vous achetez',
      'ils/elles achètent',
    ])
    expect(phrase('acheter', 'present', 'il')).toBe('il achète')
    expect(phrase('acheter', 'futur', 'tu')).toBe('tu achèteras')
    expect(phrase('geler', 'present', 'il')).toBe('il gèle')
    expect(phrase('acheter', 'passe-compose', 'je')).toBe("j'ai acheté")
  })

  it('changes y into i before a mute e: -yer', () => {
    expect(table('essayer', 'present')).toEqual([
      "j'essaie",
      'tu essaies',
      'il/elle essaie',
      'nous essayons',
      'vous essayez',
      'ils/elles essaient',
    ])
    expect(phrase('essayer', 'futur', 'je')).toBe("j'essaierai")
    expect(phrase('essayer', 'imparfait', 'nous')).toBe('nous essayions')
    expect(phrase('payer', 'present', 'je')).toBe('je paie')
    expect(phrase('nettoyer', 'present', 'ils')).toBe('ils nettoient')
    expect(phrase('nettoyer', 'futur', 'je')).toBe('je nettoierai')
    expect(phrase('essuyer', 'present', 'tu')).toBe('tu essuies')
    expect(phrase('envoyer', 'present', 'je')).toBe("j'envoie")
    expect(phrase('envoyer', 'futur', 'je')).toBe("j'enverrai")
    expect(phrase('envoyer', 'conditionnel', 'ils')).toBe('ils enverraient')
  })

  it('turns é and the mute e into è before a mute ending', () => {
    expect(table('céder', 'present')).toEqual([
      'je cède',
      'tu cèdes',
      'il/elle cède',
      'nous cédons',
      'vous cédez',
      'ils/elles cèdent',
    ])
    expect(phrase('céder', 'futur', 'je')).toBe('je céderai')
    expect(phrase('espérer', 'present', 'je')).toBe("j'espère")
    expect(phrase('répéter', 'present', 'ils')).toBe('ils répètent')
    expect(phrase('préférer', 'present', 'tu')).toBe('tu préfères')
    expect(phrase('protéger', 'present', 'je')).toBe('je protège')
    expect(phrase('protéger', 'present', 'nous')).toBe('nous protégeons')
    expect(phrase('céder', 'imperatif', 'tu')).toBe('cède')
    expect(table('lever', 'present')).toEqual([
      'je lève',
      'tu lèves',
      'il/elle lève',
      'nous levons',
      'vous levez',
      'ils/elles lèvent',
    ])
    expect(phrase('lever', 'futur', 'il')).toBe('il lèvera')
    expect(phrase('promener', 'present', 'je')).toBe('je promène')
    expect(phrase('peser', 'present', 'elle')).toBe('elle pèse')
    expect(phrase('créer', 'present', 'je')).toBe('je crée')
    expect(phrase('étudier', 'imparfait', 'nous')).toBe('nous étudiions')
  })
})

describe('second group', () => {
  it('conjugates finir', () => {
    expect(table('finir', 'present')).toEqual([
      'je finis',
      'tu finis',
      'il/elle finit',
      'nous finissons',
      'vous finissez',
      'ils/elles finissent',
    ])
    expect(table('finir', 'imparfait')).toEqual([
      'je finissais',
      'tu finissais',
      'il/elle finissait',
      'nous finissions',
      'vous finissiez',
      'ils/elles finissaient',
    ])
    expect(table('finir', 'futur')).toEqual([
      'je finirai',
      'tu finiras',
      'il/elle finira',
      'nous finirons',
      'vous finirez',
      'ils/elles finiront',
    ])
    expect(table('finir', 'passe-simple')).toEqual([
      'je finis',
      'tu finis',
      'il/elle finit',
      'nous finîmes',
      'vous finîtes',
      'ils/elles finirent',
    ])
    expect(table('finir', 'imperatif')).toEqual([
      'finis',
      'finissons',
      'finissez',
    ])
    expect(phrase('finir', 'present', 'ils')).toBe('ils finissent')
    expect(phrase('finir', 'imparfait', 'nous')).toBe('nous finissions')
    expect(phrase('finir', 'conditionnel', 'vous')).toBe('vous finiriez')
    expect(phrase('finir', 'passe-compose', 'elle')).toBe('elle a fini')
    expect(phrase('choisir', 'present', 'nous')).toBe('nous choisissons')
    expect(phrase('obéir', 'present', 'je')).toBe("j'obéis")
  })

  it('cuts the long endings after the stem', () => {
    const result = conjugate('grandir', 'present')
    expect(result.kind === 'forms' && result.forms[3].parts).toEqual([
      { text: 'grand', role: 'stem' },
      { text: 'issons', role: 'ending' },
    ])
    expect(result.kind === 'forms' && result.group).toBe(2)
  })
})

describe('irregular verbs', () => {
  it('conjugates être', () => {
    expect(table('être', 'present')).toEqual([
      'je suis',
      'tu es',
      'il/elle est',
      'nous sommes',
      'vous êtes',
      'ils/elles sont',
    ])
    expect(table('être', 'imparfait')).toEqual([
      "j'étais",
      'tu étais',
      'il/elle était',
      'nous étions',
      'vous étiez',
      'ils/elles étaient',
    ])
    expect(table('être', 'futur')).toEqual([
      'je serai',
      'tu seras',
      'il/elle sera',
      'nous serons',
      'vous serez',
      'ils/elles seront',
    ])
    expect(table('être', 'passe-simple')).toEqual([
      'je fus',
      'tu fus',
      'il/elle fut',
      'nous fûmes',
      'vous fûtes',
      'ils/elles furent',
    ])
    expect(table('être', 'passe-compose')).toEqual([
      "j'ai été",
      'tu as été',
      'il/elle a été',
      'nous avons été',
      'vous avez été',
      'ils/elles ont été',
    ])
    expect(table('être', 'imperatif')).toEqual(['sois', 'soyons', 'soyez'])
    expect(phrase('être', 'passe-simple', 'il')).toBe('il fut')
    expect(phrase('être', 'conditionnel', 'je')).toBe('je serais')
  })

  it('conjugates avoir', () => {
    expect(table('avoir', 'present')).toEqual([
      "j'ai",
      'tu as',
      'il/elle a',
      'nous avons',
      'vous avez',
      'ils/elles ont',
    ])
    expect(table('avoir', 'imparfait')).toEqual([
      "j'avais",
      'tu avais',
      'il/elle avait',
      'nous avions',
      'vous aviez',
      'ils/elles avaient',
    ])
    expect(table('avoir', 'passe-simple')).toEqual([
      "j'eus",
      'tu eus',
      'il/elle eut',
      'nous eûmes',
      'vous eûtes',
      'ils/elles eurent',
    ])
    expect(table('avoir', 'imperatif')).toEqual(['aie', 'ayons', 'ayez'])
    expect(phrase('avoir', 'present', 'je')).toBe("j'ai")
    expect(phrase('avoir', 'passe-simple', 'ils')).toBe('ils eurent')
    expect(phrase('avoir', 'futur', 'je')).toBe("j'aurai")
    expect(phrase('avoir', 'plus-que-parfait', 'nous')).toBe('nous avions eu')
  })

  it('conjugates aller, with être and the agreement in brackets', () => {
    expect(table('aller', 'present')).toEqual([
      'je vais',
      'tu vas',
      'il/elle va',
      'nous allons',
      'vous allez',
      'ils/elles vont',
    ])
    expect(table('aller', 'passe-simple')).toEqual([
      "j'allai",
      'tu allas',
      'il/elle alla',
      'nous allâmes',
      'vous allâtes',
      'ils/elles allèrent',
    ])
    expect(table('aller', 'passe-compose')).toEqual([
      'je suis allé(e)',
      'tu es allé(e)',
      'il/elle est allé(e)',
      'nous sommes allé(e)s',
      'vous êtes allé(e)s',
      'ils/elles sont allé(e)s',
    ])
    expect(table('aller', 'plus-que-parfait')).toEqual([
      "j'étais allé(e)",
      'tu étais allé(e)',
      'il/elle était allé(e)',
      'nous étions allé(e)s',
      'vous étiez allé(e)s',
      'ils/elles étaient allé(e)s',
    ])
    expect(table('aller', 'imperatif')).toEqual(['va', 'allons', 'allez'])
    expect(phrase('aller', 'present', 'ils')).toBe('ils vont')
    expect(phrase('aller', 'futur', 'je')).toBe("j'irai")
    expect(phrase('aller', 'passe-simple', 'nous')).toBe('nous allâmes')
    expect(phrase('aller', 'passe-compose', 'elle')).toBe('elle est allée')
    expect(phrase('aller', 'passe-compose', 'ils')).toBe('ils sont allés')
    expect(phrase('aller', 'passe-compose', 'elles')).toBe('elles sont allées')
    expect(phrase('aller', 'passe-compose', 'il')).toBe('il est allé')
    expect(phrase('aller', 'conditionnel', 'nous')).toBe('nous irions')
  })

  it('conjugates faire and dire, with their forms in -tes', () => {
    expect(table('faire', 'present')).toEqual([
      'je fais',
      'tu fais',
      'il/elle fait',
      'nous faisons',
      'vous faites',
      'ils/elles font',
    ])
    expect(table('dire', 'present')).toEqual([
      'je dis',
      'tu dis',
      'il/elle dit',
      'nous disons',
      'vous dites',
      'ils/elles disent',
    ])
    expect(phrase('dire', 'present', 'tu')).toBe('tu dis')
    expect(phrase('dire', 'present', 'vous')).toBe('vous dites')
    expect(phrase('faire', 'present', 'vous')).toBe('vous faites')
    expect(phrase('faire', 'passe-simple', 'ils')).toBe('ils firent')
    expect(phrase('faire', 'futur', 'je')).toBe('je ferai')
    expect(phrase('faire', 'imparfait', 'nous')).toBe('nous faisions')
    expect(phrase('faire', 'imperatif', 'vous')).toBe('faites')
    expect(phrase('dire', 'imperatif', 'vous')).toBe('dites')
    expect(phrase('dire', 'passe-simple', 'nous')).toBe('nous dîmes')
    expect(phrase('dire', 'passe-compose', 'je')).toBe("j'ai dit")
    expect(phrase('faire', 'plus-que-parfait', 'elle')).toBe('elle avait fait')
  })

  it('conjugates pouvoir, vouloir, devoir and savoir', () => {
    expect(table('pouvoir', 'present')).toEqual([
      'je peux',
      'tu peux',
      'il/elle peut',
      'nous pouvons',
      'vous pouvez',
      'ils/elles peuvent',
    ])
    expect(table('vouloir', 'present')).toEqual([
      'je veux',
      'tu veux',
      'il/elle veut',
      'nous voulons',
      'vous voulez',
      'ils/elles veulent',
    ])
    expect(table('devoir', 'present')).toEqual([
      'je dois',
      'tu dois',
      'il/elle doit',
      'nous devons',
      'vous devez',
      'ils/elles doivent',
    ])
    expect(table('savoir', 'present')).toEqual([
      'je sais',
      'tu sais',
      'il/elle sait',
      'nous savons',
      'vous savez',
      'ils/elles savent',
    ])
    expect(phrase('pouvoir', 'futur', 'je')).toBe('je pourrai')
    expect(phrase('savoir', 'futur', 'je')).toBe('je saurai')
    expect(phrase('devoir', 'futur', 'il')).toBe('il devra')
    expect(phrase('vouloir', 'conditionnel', 'je')).toBe('je voudrais')
    expect(phrase('pouvoir', 'passe-simple', 'il')).toBe('il put')
    expect(phrase('devoir', 'passe-simple', 'nous')).toBe('nous dûmes')
    expect(phrase('savoir', 'passe-simple', 'ils')).toBe('ils surent')
    expect(phrase('vouloir', 'passe-simple', 'je')).toBe('je voulus')
    expect(phrase('devoir', 'passe-compose', 'je')).toBe("j'ai dû")
    expect(phrase('pouvoir', 'passe-compose', 'tu')).toBe('tu as pu')
    expect(table('savoir', 'imperatif')).toEqual(['sache', 'sachons', 'sachez'])
  })

  it('conjugates venir, prendre, voir, mettre and partir', () => {
    expect(table('venir', 'present')).toEqual([
      'je viens',
      'tu viens',
      'il/elle vient',
      'nous venons',
      'vous venez',
      'ils/elles viennent',
    ])
    expect(table('venir', 'passe-simple')).toEqual([
      'je vins',
      'tu vins',
      'il/elle vint',
      'nous vînmes',
      'vous vîntes',
      'ils/elles vinrent',
    ])
    expect(table('prendre', 'present')).toEqual([
      'je prends',
      'tu prends',
      'il/elle prend',
      'nous prenons',
      'vous prenez',
      'ils/elles prennent',
    ])
    expect(table('prendre', 'passe-simple')).toEqual([
      'je pris',
      'tu pris',
      'il/elle prit',
      'nous prîmes',
      'vous prîtes',
      'ils/elles prirent',
    ])
    expect(table('voir', 'present')).toEqual([
      'je vois',
      'tu vois',
      'il/elle voit',
      'nous voyons',
      'vous voyez',
      'ils/elles voient',
    ])
    expect(table('mettre', 'present')).toEqual([
      'je mets',
      'tu mets',
      'il/elle met',
      'nous mettons',
      'vous mettez',
      'ils/elles mettent',
    ])
    expect(table('partir', 'present')).toEqual([
      'je pars',
      'tu pars',
      'il/elle part',
      'nous partons',
      'vous partez',
      'ils/elles partent',
    ])
    expect(phrase('prendre', 'passe-simple', 'je')).toBe('je pris')
    expect(phrase('prendre', 'passe-simple', 'ils')).toBe('ils prirent')
    expect(phrase('venir', 'passe-simple', 'je')).toBe('je vins')
    expect(phrase('voir', 'passe-simple', 'il')).toBe('il vit')
    expect(phrase('voir', 'futur', 'je')).toBe('je verrai')
    expect(phrase('venir', 'futur', 'je')).toBe('je viendrai')
    expect(phrase('voir', 'imparfait', 'nous')).toBe('nous voyions')
    expect(phrase('prendre', 'plus-que-parfait', 'je')).toBe("j'avais pris")
    expect(phrase('partir', 'plus-que-parfait', 'elle')).toBe(
      'elle était partie',
    )
    expect(phrase('partir', 'passe-compose', 'elles')).toBe(
      'elles sont parties',
    )
    expect(phrase('venir', 'passe-compose', 'nous')).toBe(
      'nous sommes venu(e)s',
    )
    expect(phrase('mettre', 'passe-compose', 'elle')).toBe('elle a mis')
    expect(phrase('mettre', 'passe-simple', 'ils')).toBe('ils mirent')
    expect(phrase('partir', 'futur', 'tu')).toBe('tu partiras')
    expect(phrase('prendre', 'imperatif', 'tu')).toBe('prends')
    expect(phrase('venir', 'imperatif', 'tu')).toBe('viens')
  })

  it('derives the verbs of the same family', () => {
    expect(phrase('apprendre', 'present', 'je')).toBe("j'apprends")
    expect(phrase('comprendre', 'passe-compose', 'tu')).toBe('tu as compris')
    expect(phrase('revenir', 'passe-compose', 'elle')).toBe('elle est revenue')
    expect(phrase('tenir', 'present', 'ils')).toBe('ils tiennent')
    expect(phrase('tenir', 'passe-compose', 'je')).toBe("j'ai tenu")
    expect(phrase('obtenir', 'futur', 'je')).toBe("j'obtiendrai")
    expect(phrase('sortir', 'present', 'je')).toBe('je sors')
    expect(phrase('sortir', 'passe-compose', 'ils')).toBe('ils sont sortis')
    expect(phrase('sentir', 'imparfait', 'il')).toBe('il sentait')
    expect(phrase('refaire', 'present', 'vous')).toBe('vous refaites')
    expect(phrase('promettre', 'passe-simple', 'il')).toBe('il promit')
    expect(phrase('revoir', 'futur', 'nous')).toBe('nous reverrons')
  })
})

describe('what the engine refuses', () => {
  it('returns no form for a verb it does not cover', () => {
    const refused = [
      'dormir',
      'courir',
      'ouvrir',
      'peindre',
      'boire',
      'hurler',
      'harceler',
      'grasseyer',
      'se laver',
      'xyz',
      '',
      'er',
      'constructor',
    ]
    refused.forEach((verb) => {
      expect(verbModel(verb)).toBeNull()
      expect(conjugate(verb, 'present').kind).toBe('unknown')
      expect(phrase(verb, 'present', 'je')).toBeNull()
    })
  })

  it('says that pouvoir has no imperative', () => {
    expect(conjugate('pouvoir', 'imperatif').kind).toBe('missing')
    expect(phrase('pouvoir', 'imperatif', 'tu')).toBeNull()
    expect(phrase('manger', 'imperatif', 'il')).toBeNull()
  })

  it('accepts capitals and spaces around a known verb', () => {
    expect(table(' Finir ', 'present')[0]).toBe('je finis')
  })
})

describe('the tables as a whole', () => {
  const known = [
    ...Object.keys(IRREGULAR_VERBS),
    ...Object.keys(DERIVED_VERBS),
    ...SECOND_GROUP_VERBS,
    'chanter',
    'manger',
    'commencer',
    'appeler',
    'acheter',
    'essayer',
    'céder',
    'lever',
    'arriver',
  ]

  it('gives six forms per tense and three in the imperative', () => {
    known.forEach((verb) => {
      ALL_TENSES.forEach((tense) => {
        const result = conjugate(verb, tense)
        if (result.kind !== 'forms') {
          expect(`${verb} ${tense}`).toBe('pouvoir imperatif')
          return
        }
        expect(result.forms).toHaveLength(tense === 'imperatif' ? 3 : 6)
        result.forms.forEach((form) => {
          expect(form.text).not.toMatch(/undefined|\|/)
          expect(form.spoken).not.toMatch(/undefined|\||\/|\(/)
          expect(form.parts.map((part) => part.text).join('')).not.toBe('')
          expect(form.gap).not.toBe('')
        })
      })
    })
  })

  it('writes the parts so that they rebuild the form', () => {
    const present = conjugate('prendre', 'present')
    const compound = conjugate('arriver', 'passe-compose')
    expect(
      present.kind === 'forms' &&
        present.forms.map((form) => form.parts.map((part) => part.text)),
    ).toEqual([
      ['pren', 'ds'],
      ['pren', 'ds'],
      ['pren', 'd'],
      ['pren', 'ons'],
      ['pren', 'ez'],
      ['prenn', 'ent'],
    ])
    expect(compound.kind === 'forms' && compound.forms[3].parts).toEqual([
      { text: 'sommes', role: 'auxiliary' },
      { text: 'arrivé(e)s', role: 'participle' },
    ])
    expect(compound.kind === 'forms' && compound.forms[3].spoken).toBe(
      'nous sommes arrivés',
    )
  })

  it('agrees a participle used with être', () => {
    expect(agree('allé', 'f')).toBe('allée')
    expect(agree('parti', 'fp')).toBe('parties')
    expect(agree('venu', 'x')).toBe('venu(e)')
    expect(agree('venu', 'xp')).toBe('venu(e)s')
    expect(agree('pris', 'mp')).toBe('pris')
  })
})

describe('practice', () => {
  const finir = conjugate('finir', 'present')
  const forms = finir.kind === 'forms' ? finir.forms : []

  it('offers every answer once, then adds wrong labels', () => {
    if (finir.kind !== 'forms') throw new Error('finir must be known')
    const first = practiceTiles(finir, 0)
    expect([...first].sort()).toEqual(
      ['e:is', 'e:issent', 'e:issez', 'e:issons', 'e:it'].sort(),
    )
    const later = practiceTiles(finir, 1)
    expect(later).toHaveLength(7)
    expect(new Set(later).size).toBe(7)
  })

  it('offers the other tense of the auxiliary as wrong labels', () => {
    const compound = conjugate('manger', 'passe-compose')
    if (compound.kind !== 'forms') throw new Error('manger must be known')
    const labels = practiceTiles(compound, 2)
    expect(labels).toContain('w:ai')
    expect(labels).toContain('w:avais')
    expect(labels).toHaveLength(9)
  })

  it('completes a row with the right label and keeps a miss', () => {
    const start = { ...initialConjugator(), mode: 'practice' as const }
    const right = pickTile(start, forms, tileKey('is', false))
    expect(right.done).toEqual([0])
    expect(right.miss).toBeNull()
    const wrong = pickTile(right, forms, tileKey('it', false))
    expect(wrong.done).toEqual([0])
    expect(wrong.miss).toEqual({ row: 1, tile: 'e:it' })
    expect(activeRow(wrong, forms.length)).toBe(1)
    expect(activeRow({ ...wrong, active: 4 }, forms.length)).toBe(4)
    expect(activeRow({ ...wrong, active: 0 }, forms.length)).toBe(1)
  })

  it('moves to the next verb, then to the next tense', () => {
    const start = initialConjugator()
    expect(nextChallenge(start, 2, 2, true)).toMatchObject({
      verb: 1,
      tense: 0,
      solved: 1,
    })
    expect(nextChallenge({ ...start, verb: 1 }, 2, 2, false)).toMatchObject({
      verb: 0,
      tense: 1,
      solved: 0,
    })
  })

  it('builds the view: blanks, a hint after a miss, the end', () => {
    const fresh = view({ mode: 'practice' })
    expect(fresh.rows).toHaveLength(6)
    expect(fresh.rows[0].state).toBe('active')
    expect(fresh.rows[0].segments.map((segment) => segment.kind)).toEqual([
      'stem',
      'blank',
    ])
    expect(fresh.tiles).toHaveLength(5)
    expect(fresh.mission.isDone).toBe(false)

    const missed = view({
      mode: 'practice',
      miss: { row: 0, tile: 'e:it' },
    })
    expect(missed.rows[0].state).toBe('wrong')
    expect(missed.rows[0].segments[1]).toMatchObject({
      kind: 'missed',
      text: 'it',
    })
    expect(missed.mission.text).toContain('je')
    expect(missed.mission.text).toContain('-ons')

    const done = view({ mode: 'practice', done: [0, 1, 2, 3, 4, 5] })
    expect(done.mission.isDone).toBe(true)
    expect(done.tiles).toHaveLength(0)
    expect(done.rows.every((row) => row.state === 'right')).toBe(true)
  })

  it('shows a message instead of a table for an unknown verb', () => {
    const unknown = view({}, ['dormir'])
    expect(unknown.rows).toHaveLength(0)
    expect(unknown.message).toContain('dormir')
    expect(unknown.stats).toHaveLength(0)
    const missing = view({}, ['pouvoir'], ['imperatif'])
    expect(missing.message).toContain('pouvoir')
  })

  it('shows the table with a legend and no voice button without speech', () => {
    const observed = view({}, ['aller'], ['passe-compose'])
    expect(observed.title).toBe('aller · passé composé')
    expect(observed.rows[0].pronoun).toBe('je')
    expect(observed.rows[0].listen).toBeNull()
    expect(observed.listenAll).toBeNull()
    expect(observed.legend.map((item) => item.role)).toEqual([
      'auxiliary',
      'participle',
    ])
    expect(observed.reading).toContain('allé, allée, allés, allées')
    expect(view({}, ['aimer']).rows[0]).toMatchObject({
      pronoun: 'j’',
      isElided: true,
    })
  })
})
