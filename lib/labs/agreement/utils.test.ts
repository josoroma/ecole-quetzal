import { describe, expect, it } from 'vitest'

import {
  AGREEMENT_MARGIN,
  AGREEMENT_VIEW_HEIGHT,
  AGREEMENT_VIEW_WIDTH,
  BADGE_HEIGHT,
  BADGE_TOP,
  CARD_CAPTION_Y,
  CARD_HEIGHT,
  CARD_MIN_FONT,
  CARD_TOP,
  CHALLENGE_TARGETS,
  OBSERVE_TARGETS,
} from '@/lib/labs/agreement/constants'
import type { AgreementState, WordForms } from '@/lib/labs/agreement/types'
import {
  agreementArc,
  badgeBox,
  buildAgreement,
  cardLayout,
  closestForm,
  commonPrefixLength,
  initialAgreement,
  missionAt,
  nextMission,
  phraseText,
  pickOptions,
  pickWord,
  wordForms,
  wordSegments,
  wrongFeatures,
} from '@/lib/labs/agreement/utils'
import type { LabSpecOf } from '@/lib/labs/types'

const SPEC: LabSpecOf<'agreement'> = {
  id: 'agreement',
  phrases: [
    {
      ms: ['un', 'chat', 'noir'],
      fs: ['une', 'chatte', 'noire'],
      mp: ['des', 'chats', 'noirs'],
      fp: ['des', 'chattes', 'noires'],
    },
    {
      ms: ['ce', 'chanteur', 'heureux'],
      fs: ['cette', 'chanteuse', 'heureuse'],
      mp: ['ces', 'chanteurs', 'heureux'],
      fp: ['ces', 'chanteuses', 'heureuses'],
    },
  ],
}

const forms = (ms: string, fs: string, mp: string, fp: string): WordForms => ({
  ms,
  fs,
  mp,
  fp,
})

/** Runs the changes a view asks for, as the hook's setState would. */
const play = (
  start: AgreementState,
  act: (view: ReturnType<typeof buildAgreement>) => void,
) => {
  let state = start
  act(
    buildAgreement(SPEC, state, 'fr', (change) => {
      state = change(state)
    }),
  )
  return state
}

describe('agreement marks', () => {
  it('finds where two forms stop being alike', () => {
    expect(commonPrefixLength('petit', 'petite')).toBe(5)
    expect(commonPrefixLength('beau', 'belle')).toBe(2)
    expect(commonPrefixLength('un', 'des')).toBe(0)
    expect(commonPrefixLength('rouge', 'rouge')).toBe(5)
  })

  it('cuts a regular adjective into stem, feminine mark and plural mark', () => {
    const petit = forms('petit', 'petite', 'petits', 'petites')
    expect(wordSegments(petit, 'ms')).toEqual({
      stem: 'petit',
      gender: '',
      number: '',
    })
    expect(wordSegments(petit, 'fs')).toEqual({
      stem: 'petit',
      gender: 'e',
      number: '',
    })
    expect(wordSegments(petit, 'mp')).toEqual({
      stem: 'petit',
      gender: '',
      number: 's',
    })
    expect(wordSegments(petit, 'fp')).toEqual({
      stem: 'petit',
      gender: 'e',
      number: 's',
    })
  })

  it('handles forms that change their stem or do not change at all', () => {
    expect(
      wordSegments(forms('beau', 'belle', 'beaux', 'belles'), 'fp'),
    ).toEqual({ stem: 'be', gender: 'lle', number: 's' })
    expect(
      wordSegments(forms('loyal', 'loyale', 'loyaux', 'loyales'), 'mp'),
    ).toEqual({ stem: 'loya', gender: '', number: 'ux' })
    expect(
      wordSegments(forms('heureux', 'heureuse', 'heureux', 'heureuses'), 'mp'),
    ).toEqual({ stem: 'heureux', gender: '', number: '' })
    expect(wordSegments(forms('un', 'une', 'des', 'des'), 'fp')).toEqual({
      stem: '',
      gender: '',
      number: 'des',
    })
    expect(wordSegments(forms('le', 'la', 'les', 'les'), 'fp')).toEqual({
      stem: 'le',
      gender: '',
      number: 's',
    })
    expect(
      wordSegments(forms('élève', 'élève', 'élèves', 'élèves'), 'fs'),
    ).toEqual({ stem: 'élève', gender: '', number: '' })
  })

  it('writes the group without a space after an elided article', () => {
    expect(phraseText(['des', 'chattes', 'noires'])).toBe('des chattes noires')
    expect(phraseText(['l’', 'ami', 'loyal'])).toBe('l’ami loyal')
    expect(phraseText(['', 'amis', 'loyaux'])).toBe('amis loyaux')
  })
})

describe('agreement challenges', () => {
  it('gives every phrase every form over the rounds', () => {
    const seen = Array.from({ length: 8 }, (_unused, index) =>
      missionAt(index, 2, CHALLENGE_TARGETS),
    )
    expect(seen[0]).toEqual({ phrase: 0, target: 'fs' })
    expect(seen[1]).toEqual({ phrase: 1, target: 'mp' })
    for (const phrase of [0, 1])
      expect(
        new Set(
          seen
            .filter((item) => item.phrase === phrase)
            .map((item) => item.target),
        ).size,
      ).toBe(4)
    expect(missionAt(0, 1, OBSERVE_TARGETS).target).toBe('fs')
    expect(missionAt(2, 1, OBSERVE_TARGETS).target).toBe('fp')
  })

  it('names what is wrong with a picked form', () => {
    expect(wrongFeatures('fs', 'fp')).toEqual(['number'])
    expect(wrongFeatures('mp', 'fp')).toEqual(['gender'])
    expect(wrongFeatures('ms', 'fp')).toEqual(['gender', 'number'])
    const heureux = forms('heureux', 'heureuse', 'heureux', 'heureuses')
    expect(closestForm(heureux, 'heureux', 'fp')).toBe('mp')
    expect(closestForm(heureux, 'heureuse', 'fp')).toBe('fs')
    expect(closestForm(heureux, 'joyeux', 'fp')).toBeUndefined()
  })

  it('offers each spelling once, in an order fixed by the challenge', () => {
    const des = wordForms(SPEC.phrases[0], 0)
    const options = pickOptions(des, '0:0')
    expect([...options].sort()).toEqual(['des', 'un', 'une'])
    expect(pickOptions(des, '0:0')).toEqual(options)
  })

  it('moves to the next challenge of the mode in use', () => {
    const picked = pickWord(
      { ...initialAgreement(), mode: 'defi' },
      1,
      'chatte',
    )
    expect(picked.picks).toEqual([null, 'chatte', null])
    expect(nextMission(picked)).toMatchObject({
      challenged: 1,
      observed: 0,
      picks: [null, null, null],
    })
    expect(nextMission({ ...initialAgreement(), form: 'fp' })).toMatchObject({
      observed: 1,
      challenged: 0,
      form: 'ms',
    })
  })
})

describe('agreement geometry', () => {
  it('keeps the three cards inside the view, whatever the words', () => {
    for (const lengths of [
      [2, 4, 4],
      [3, 7, 6],
      [8, 13, 15],
      [12, 25, 30],
    ]) {
      const layout = cardLayout(lengths)
      const last = layout.boxes[2]
      expect(layout.boxes[0].x).toBeGreaterThanOrEqual(AGREEMENT_MARGIN - 0.001)
      expect(last.x + last.width).toBeLessThanOrEqual(
        AGREEMENT_VIEW_WIDTH - AGREEMENT_MARGIN + 0.001,
      )
      expect(layout.boxes[1].x).toBeGreaterThan(
        layout.boxes[0].x + layout.boxes[0].width,
      )
      expect(layout.fontSize).toBeGreaterThanOrEqual(CARD_MIN_FONT)
    }
    expect(cardLayout([3, 7, 6]).boxes[1].textLength).toBeUndefined()
    const tight = cardLayout([12, 25, 30]).boxes[2]
    expect(tight.textLength).toBeLessThan(tight.width)
    expect(CARD_TOP + CARD_HEIGHT).toBeLessThan(CARD_CAPTION_Y)
    expect(CARD_CAPTION_Y).toBeLessThan(AGREEMENT_VIEW_HEIGHT)
    expect(BADGE_TOP + BADGE_HEIGHT).toBeLessThan(CARD_TOP)
  })

  it('keeps the badge in the view and aims the arrows at the cards', () => {
    const layout = cardLayout([3, 7, 6])
    const badge = badgeBox('masculin · singulier', layout.boxes[1].centre)
    expect(badge.x).toBeGreaterThanOrEqual(AGREEMENT_MARGIN)
    expect(badge.x + badge.width).toBeLessThanOrEqual(
      AGREEMENT_VIEW_WIDTH - AGREEMENT_MARGIN,
    )
    const edge = badgeBox('masculin · singulier', 10)
    expect(edge.x).toBe(AGREEMENT_MARGIN)

    const left = agreementArc('determinant', badge, layout.boxes[0].centre)
    expect(left.path.startsWith(`M ${badge.x} `)).toBe(true)
    expect(
      left.head.endsWith(`${layout.boxes[0].centre},${CARD_TOP - 1}`),
    ).toBe(true)
    const right = agreementArc('adjectif', badge, layout.boxes[2].centre)
    expect(right.path.startsWith(`M ${badge.x + badge.width} `)).toBe(true)
    const under = agreementArc('nom', badge, badge.centre + 2)
    expect(under.path).toContain(' V ')
  })
})

describe('agreement view', () => {
  it('starts in the masculine singular and asks for a form', () => {
    const view = buildAgreement(SPEC, initialAgreement(), 'fr', () => {})
    expect(view.cards.map((card) => card.segments.stem)).toEqual([
      'un',
      'chat',
      'noir',
    ])
    expect(view.badge.text).toBe('masculin · singulier')
    expect(view.mission.isDone).toBe(false)
    expect(view.mission.text).toContain('féminin singulier')
    expect(view.switches).toHaveLength(2)
    expect(view.rows).toHaveLength(0)
    expect(view.stats[1].value).toBe('0 / 3')
  })

  it('changes the group with the two switches and colours what changed', () => {
    const feminine = play(initialAgreement(), (view) =>
      view.switches[0].options[1].onPick(),
    )
    expect(feminine.form).toBe('fs')
    expect(buildAgreement(SPEC, feminine, 'fr', () => {}).mission.isDone).toBe(
      true,
    )
    const plural = play(feminine, (view) =>
      view.switches[1].options[1].onPick(),
    )
    expect(plural.form).toBe('fp')
    const view = buildAgreement(SPEC, plural, 'es', () => {})
    expect(view.cards[1].segments).toEqual({
      stem: 'chat',
      gender: 'te',
      number: 's',
    })
    expect(view.badge.text).toBe('femenino · plural')
    expect(view.cards[1].caption).toBe('sustantivo')
    expect(view.stats[1].value).toBe('3 / 3')
    expect(view.stageLabel).toContain('des chattes noires')
  })

  it('notes the words that keep the masculine singular spelling', () => {
    const view = buildAgreement(
      SPEC,
      { ...initialAgreement(), observed: 1, form: 'mp' },
      'fr',
      () => {},
    )
    expect(view.cards[2].segments.number).toBe('')
    expect(view.reading).toContain('heureux')
    expect(view.stats[1].value).toBe('2 / 3')
  })

  it('offers the forms of each word and waits for three picks', () => {
    const start: AgreementState = { ...initialAgreement(), mode: 'defi' }
    const view = buildAgreement(SPEC, start, 'fr', () => {})
    expect(view.switches).toHaveLength(0)
    expect(view.rows.map((row) => row.options.length)).toEqual([3, 4, 4])
    expect(view.cards.every((card) => card.state === 'empty')).toBe(true)
    expect(view.mission.text).toContain('féminin singulier')
    const one = play(start, (current) => current.rows[0].options[0].onPick())
    expect(one.picks.filter((pick) => pick !== null)).toHaveLength(1)
    const partial = buildAgreement(SPEC, one, 'fr', () => {})
    expect(partial.mission.isDone).toBe(false)
    expect(
      partial.rows[0].options.filter((option) => option.state === 'checked'),
    ).toHaveLength(1)
  })

  it('says which mark is missing when a pick does not agree', () => {
    const view = buildAgreement(
      SPEC,
      {
        ...initialAgreement(),
        mode: 'defi',
        picks: ['une', 'chatte', 'noires'],
      },
      'fr',
      () => {},
    )
    expect(view.mission.isDone).toBe(false)
    expect(view.cards.map((card) => card.state)).toEqual([
      'right',
      'right',
      'wrong',
    ])
    expect(view.mission.text).toContain('noires')
    expect(view.mission.text).toContain('singulier')
    expect(view.mission.text).not.toContain('féminin')
  })

  it('ends the challenge when the three words agree', () => {
    const state: AgreementState = {
      ...initialAgreement(),
      mode: 'defi',
      picks: ['une', 'chatte', 'noire'],
    }
    const view = buildAgreement(SPEC, state, 'fr', () => {})
    expect(view.mission.isDone).toBe(true)
    expect(view.mission.doneText).toContain('une chatte noire')
    expect(view.cards[2].segments).toEqual({
      stem: 'noir',
      gender: 'e',
      number: '',
    })
    expect(view.rows[0].options.every((option) => option.isLocked)).toBe(true)
    const next = play(state, (current) => current.mission.onNext())
    expect(next).toMatchObject({ challenged: 1, picks: [null, null, null] })
    expect(buildAgreement(SPEC, next, 'fr', () => {}).mission.text).toContain(
      'masculin pluriel',
    )
  })

  it('keeps a wrong set of picks out of the observation mode', () => {
    const view = buildAgreement(
      SPEC,
      { ...initialAgreement(), picks: ['des', 'chat', 'noire'] },
      'fr',
      () => {},
    )
    expect(view.mission.text).toContain('boutons')
  })
})
