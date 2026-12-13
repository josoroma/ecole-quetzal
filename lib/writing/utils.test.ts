import { describe, expect, it, vi } from 'vitest'

import { EMPTY_PROGRESS } from '@/lib/progress/constants'
import type { Progress } from '@/lib/progress/schema'
import { WRITING_SUBJECTS } from '@/lib/writing/constants'
import { WritingSubjectSchema } from '@/lib/writing/schema'
import type { Criterion } from '@/lib/writing/schema'
import {
  buildRemarks,
  buildWorkshop,
  buildWritingList,
  countWords,
  draftStatus,
  emptyDraft,
  findWriting,
  lengthLabel,
  lengthState,
  observeText,
  paragraphsOf,
  repeatedWords,
  reviewHighlights,
  saveText,
  setLevel,
  splitSentences,
  toggleCheck,
  wordsLabel,
  writingParams,
  writingRefs,
} from '@/lib/writing/utils'
import { MAX_TEXT_LENGTH } from '@/lib/writing/workshop/constants'

const DAY = '2026-12-13'
const RANGE = { min: 100, max: 150 }

const progressWith = (writings: Progress['writings']): Progress => ({
  ...EMPTY_PROGRESS,
  writings,
})

describe('the subjects', () => {
  it('all match the schema', () => {
    for (const subject of WRITING_SUBJECTS)
      expect(
        WritingSubjectSchema.safeParse(subject).success,
        subject.slug,
      ).toBe(true)
  })

  it('have unique slugs and unique criterion ids', () => {
    const slugs = WRITING_SUBJECTS.map((subject) => subject.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const subject of WRITING_SUBJECTS) {
      const ids = subject.criteria.map((criterion) => criterion.id)
      expect(new Set(ids).size, subject.slug).toBe(ids.length)
      expect(subject.length.min, subject.slug).toBeLessThan(subject.length.max)
    }
  })

  it('cover at least ten subjects across both levels', () => {
    expect(WRITING_SUBJECTS.length).toBeGreaterThanOrEqual(10)
    expect(WRITING_SUBJECTS.some((subject) => subject.level === 'cm2')).toBe(
      true,
    )
    expect(WRITING_SUBJECTS.some((subject) => subject.level === '6e')).toBe(
      true,
    )
  })

  it('give one route per subject', () => {
    expect(writingParams(WRITING_SUBJECTS)).toHaveLength(
      WRITING_SUBJECTS.length,
    )
    expect(findWriting(WRITING_SUBJECTS, 'nothing-here')).toBeNull()
    const [first] = WRITING_SUBJECTS
    expect(findWriting(WRITING_SUBJECTS, first.slug)).toBe(first)
  })
})

describe('counting words', () => {
  it('counts elided words apart and compound words as one', () => {
    expect(countWords('L’arbre est peut-être là aujourd’hui.')).toBe(6)
    expect(countWords("l'arbre")).toBe(2)
    expect(countWords('')).toBe(0)
  })

  it('labels counts in each language', () => {
    expect(wordsLabel(0, 'fr')).toBe('0 mot')
    expect(wordsLabel(1, 'es')).toBe('1 palabra')
    expect(wordsLabel(2, 'es')).toBe('2 palabras')
    expect(lengthLabel(RANGE, 'fr')).toBe('100 à 150 mots')
  })

  it('places a count against the target', () => {
    expect(lengthState(0, RANGE)).toBe('vide')
    expect(lengthState(60, RANGE)).toBe('court')
    expect(lengthState(120, RANGE)).toBe('cible')
    expect(lengthState(151, RANGE)).toBe('long')
  })
})

describe('cutting sentences', () => {
  it('keeps « Viens ! dit-elle. » as one sentence', () => {
    const sentences = splitSentences('Viens ! dit-elle. Il part.')
    expect(sentences.map((sentence) => sentence.text)).toEqual([
      'Viens ! dit-elle.',
      'Il part.',
    ])
  })

  it('finds a missing capital and a missing full stop', () => {
    const seen = observeText('le chat dort. Il fait beau', RANGE)
    expect(seen.noCapital).toEqual(['le chat dort.'])
    expect(seen.noEnd).toEqual(['Il fait beau'])
  })

  it('takes a short line for a title and leaves list items alone', () => {
    const seen = observeText(
      'Mon expérience\nIl faut :\n- deux verres\n- de l’eau\nJe remplis les verres.',
      RANGE,
    )
    expect(seen.noCapital).toEqual([])
    expect(seen.noEnd).toEqual([])
  })

  it('reports a very long sentence by its first words', () => {
    const seen = observeText(`Le ${'grand '.repeat(30)}chien dort.`, RANGE)
    expect(seen.long).toEqual(['Le grand grand grand grand grand grand grand…'])
  })
})

describe('repeated words', () => {
  it('leaves grammatical words out and keeps the three most used', () => {
    expect(
      repeatedWords(
        'Le chat mange. Le chat dort. Le chat joue. Puis les chiens, puis les chiens, puis les chiens.',
      ),
    ).toEqual([
      { word: 'chat', count: 3 },
      { word: 'puis', count: 3 },
      { word: 'chiens', count: 3 },
    ])
    expect(repeatedWords('Il est là. Il est ici. Il est parti.')).toEqual([])
  })
})

describe('remarks', () => {
  it('stay empty until there is a text', () => {
    expect(buildRemarks({ genre: 'recit', length: RANGE }, '  ', 'fr')).toEqual(
      [],
    )
  })

  it('only count words and lines in a poem', () => {
    const remarks = buildRemarks(
      { genre: 'poeme', length: { min: 30, max: 80 } },
      'la pluie tombe\nsur le toit\nsans un bruit',
      'fr',
    )
    expect(remarks.map((remark) => remark.id)).toEqual(['longueur', 'vers'])
    expect(remarks[1].text).toContain('3 vers')
  })

  it('count every sentence but quote each one once', () => {
    const remarks = buildRemarks(
      { genre: 'recit', length: RANGE },
      'il pleut. il pleut.',
      'fr',
    )
    const capital = remarks.find((remark) => remark.id === 'majuscules')
    expect(capital?.isFine).toBe(false)
    expect(capital?.text.startsWith('2 phrases')).toBe(true)
    expect(capital?.excerpts).toEqual(['il pleut.'])
  })
})

describe('the stored draft', () => {
  it('saves the text and leaves progress alone when nothing changed', () => {
    const saved = saveText(EMPTY_PROGRESS, 'sujet', 'Bonjour.', DAY)
    expect(saved.writings.sujet).toEqual({
      ...emptyDraft(DAY),
      text: 'Bonjour.',
    })
    expect(saveText(saved, 'sujet', 'Bonjour.', DAY)).toBe(saved)
    expect(
      saveText(EMPTY_PROGRESS, 'sujet', 'a'.repeat(MAX_TEXT_LENGTH + 5), DAY)
        .writings.sujet.text,
    ).toHaveLength(MAX_TEXT_LENGTH)
  })

  it('ticks and unticks a line, sets and clears a level', () => {
    const ticked = toggleCheck(EMPTY_PROGRESS, 'sujet', 'debut', DAY)
    expect(ticked.writings.sujet.checks).toEqual(['debut'])
    expect(
      toggleCheck(ticked, 'sujet', 'debut', DAY).writings.sujet.checks,
    ).toEqual([])
    const rated = setLevel(EMPTY_PROGRESS, 'sujet', 'debut', 3, DAY)
    expect(rated.writings.sujet.review).toEqual({ debut: 3 })
    expect(
      setLevel(rated, 'sujet', 'debut', 3, DAY).writings.sujet.review,
    ).toEqual({})
  })

  it('reads the state of a draft', () => {
    expect(draftStatus(undefined)).toBe('vide')
    expect(draftStatus(emptyDraft(DAY))).toBe('vide')
    expect(draftStatus({ ...emptyDraft(DAY), text: 'Un mot.' })).toBe(
      'en-cours',
    )
    expect(draftStatus({ ...emptyDraft(DAY), review: { debut: 2 } })).toBe('lu')
  })
})

describe('the adult’s grid', () => {
  const criteria: Criterion[] = [
    { id: 'a', label: 'A' },
    { id: 'b', label: 'B' },
    { id: 'c', label: 'C' },
  ]

  it('names the best placed criterion and the lowest of the others', () => {
    expect(reviewHighlights(criteria, { a: 3, b: 1, c: 4 })).toEqual({
      strength: 'c',
      priority: 'b',
    })
  })

  it('never calls « pas encore » a strength nor the top level a priority', () => {
    expect(reviewHighlights(criteria, { a: 1, b: 1, c: 1 })).toEqual({
      strength: null,
      priority: 'a',
    })
    expect(reviewHighlights(criteria, { a: 4, b: 4, c: 4 })).toEqual({
      strength: 'a',
      priority: null,
    })
    expect(reviewHighlights(criteria, {})).toEqual({
      strength: null,
      priority: null,
    })
  })
})

describe('the index', () => {
  it('groups subjects by level with the state of each draft', () => {
    const refs = writingRefs(WRITING_SUBJECTS)
    const [first] = refs
    const groups = buildWritingList(
      refs,
      progressWith({ [first.slug]: { ...emptyDraft(DAY), text: 'Il pleut.' } }),
      'es',
    )
    const rows = groups.flatMap((group) => group.rows)
    expect(rows).toHaveLength(refs.length)
    const row = rows.find((entry) => entry.slug === first.slug)
    expect(row?.status).toBe('en-cours')
    expect(row?.href).toBe(`/es/redactions/${first.slug}`)
    expect(row?.statusLabel).toBe('En curso · 2 palabras')
  })
})

describe('the workshop view', () => {
  const [subject] = WRITING_SUBJECTS

  it('binds the moments and the grid to the actions', () => {
    const actions = { onMoment: vi.fn(), onCheck: vi.fn(), onLevel: vi.fn() }
    const view = buildWorkshop(
      subject,
      {
        moment: 'preparer',
        text: '',
        draft: undefined,
        isSaved: true,
        pupil: 'Élève',
      },
      'fr',
      actions,
    )
    expect(view.moments.map((moment) => moment.id)).toEqual([
      'preparer',
      'ecrire',
      'relire',
      'adulte',
    ])
    expect(view.saveLabel).toBe('')
    expect(view.remarks).toEqual([])
    view.next?.onNext()
    expect(actions.onMoment).toHaveBeenCalledWith('ecrire')
    view.grid[0].choices[2].onPick()
    expect(actions.onLevel).toHaveBeenCalledWith(subject.criteria[0].id, 3)
    view.checklist[1].onToggle()
    expect(actions.onCheck).toHaveBeenCalledWith(subject.criteria[1].id)
  })

  it('has no next step after the adult’s reading', () => {
    const view = buildWorkshop(
      subject,
      {
        moment: 'adulte',
        text: 'Il pleut.',
        draft: { ...emptyDraft(DAY), checks: [subject.criteria[0].id] },
        isSaved: false,
        pupil: 'Élève',
      },
      'fr',
      { onMoment: vi.fn(), onCheck: vi.fn(), onLevel: vi.fn() },
    )
    expect(view.next).toBeNull()
    expect(view.hasText).toBe(true)
    expect(view.checkSummary).toBe(`1 sur ${subject.criteria.length} vérifiés`)
    expect(view.grid[0].isChecked).toBe(true)
    expect(view.sheet.date).toBe('13 décembre 2026')
  })
})

describe('source texts', () => {
  it('split into paragraphs on blank lines', () => {
    expect(paragraphsOf('Un.\n\nDeux.\n  \nTrois.')).toEqual([
      'Un.',
      'Deux.',
      'Trois.',
    ])
  })
})
