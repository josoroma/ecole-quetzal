import { describe, expect, it } from 'vitest'

import {
  hashString,
  randomInt,
  scramble,
  seeded,
  shuffle,
} from '@/lib/random/utils'

describe('seeded', () => {
  it('repeats the same run for the same seed', () => {
    const first = seeded(42)
    const second = seeded(42)
    expect([first(), first(), first()]).toEqual([second(), second(), second()])
  })

  it('stays between 0 and 1', () => {
    const random = seeded(hashString('quetzal'))
    for (let index = 0; index < 200; index += 1) {
      const value = random()
      expect(value).toBeGreaterThanOrEqual(0)
      expect(value).toBeLessThan(1)
    }
  })
})

describe('randomInt', () => {
  it('includes both bounds and nothing outside', () => {
    const random = seeded(7)
    const seen = new Set<number>()
    for (let index = 0; index < 300; index += 1)
      seen.add(randomInt(random, 2, 5))
    expect([...seen].sort()).toEqual([2, 3, 4, 5])
  })
})

describe('shuffle and scramble', () => {
  const items = ['a', 'b', 'c', 'd', 'e']

  it('keeps every item and is repeatable', () => {
    expect(shuffle(items, 3).toSorted()).toEqual(items)
    expect(shuffle(items, 3)).toEqual(shuffle(items, 3))
  })

  it('never returns the original order from scramble', () => {
    for (let seed = 0; seed < 200; seed += 1)
      expect(scramble(items, seed)).not.toEqual(items)
    expect(scramble(['a', 'b'], 1)).toEqual(['b', 'a'])
    expect(scramble(['a'], 1)).toEqual(['a'])
  })
})
