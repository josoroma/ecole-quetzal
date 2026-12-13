import { describe, expect, it } from 'vitest'

import {
  basePathOf,
  languageLinks,
  localeFromPath,
  localizePath,
  plural,
  switchLocalePath,
  tx,
  typeset,
} from '@/lib/i18n/utils'

describe('tx', () => {
  it('returns a plain string unchanged in both editions', () => {
    expect(tx('Le chat dort.', 'fr')).toBe('Le chat dort.')
    expect(tx('Le chat dort.', 'es')).toBe('Le chat dort.')
  })

  it('picks the edition of a bilingual text', () => {
    const text = { fr: 'Bonjour', es: 'Hola' }
    expect(tx(text, 'fr')).toBe('Bonjour')
    expect(tx(text, 'es')).toBe('Hola')
  })
})

describe('paths', () => {
  it('reads the locale from the route', () => {
    expect(localeFromPath('/')).toBe('fr')
    expect(localeFromPath('/cm2/francais/')).toBe('fr')
    expect(localeFromPath('/es')).toBe('es')
    expect(localeFromPath('/es/cm2/')).toBe('es')
    expect(localeFromPath('/espace')).toBe('fr')
  })

  it('moves a path between editions', () => {
    expect(localizePath('/', 'es')).toBe('/es')
    expect(localizePath('/cm2', 'es')).toBe('/es/cm2')
    expect(localizePath('/cm2', 'fr')).toBe('/cm2')
    expect(basePathOf('/es/cm2/')).toBe('/cm2')
    expect(basePathOf('/es/')).toBe('/')
    expect(switchLocalePath('/es/cm2/francais/', 'fr')).toBe('/cm2/francais')
    expect(switchLocalePath('/cm2/francais/', 'es')).toBe('/es/cm2/francais')
  })

  it('builds the language switch with trailing slashes', () => {
    const links = languageLinks('/es/progres/')
    expect(links.map((link) => link.href)).toEqual([
      '/progres/',
      '/es/progres/',
    ])
    expect(links.find((link) => link.isActive)?.locale).toBe('es')
  })
})

describe('plural', () => {
  it('picks the word for the count', () => {
    expect(plural(1, 'leçon', 'leçons')).toBe('1 leçon')
    expect(plural(3, 'leçon', 'leçons')).toBe('3 leçons')
    expect(plural(0, 'leçon', 'leçons')).toBe('0 leçons')
  })
})

describe('typeset', () => {
  it('puts no-break spaces where French punctuation needs them', () => {
    expect(typeset('Vrai ou faux ?')).toBe('Vrai ou faux\u00a0?')
    expect(typeset('Il dit : « Oui ! »')).toBe(
      'Il dit\u00a0: «\u00a0Oui\u00a0!\u00a0»',
    )
  })

  it('curls apostrophes between letters and leaves Spanish alone', () => {
    expect(typeset("l'unité")).toBe('l’unité')
    expect(typeset('¿Verdadero o falso?')).toBe('¿Verdadero o falso?')
  })
})
