/** A small integer hash of a string, stable across runs (FNV-1a). */
export const hashString = (text: string) => {
  let hash = 0x811c9dc5
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index)
    hash = Math.imul(hash, 0x01000193)
  }
  return hash >>> 0
}

/** A repeatable random generator (mulberry32): the same seed gives the same run. */
export const seeded = (seed: number) => {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let mixed = state
    mixed = Math.imul(mixed ^ (mixed >>> 15), mixed | 1)
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61)
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296
  }
}

/** An integer from min to max, both included. */
export const randomInt = (random: () => number, min: number, max: number) =>
  min + Math.floor(random() * (max - min + 1))

export const pick = <Item>(random: () => number, items: readonly Item[]) =>
  items[Math.floor(random() * items.length)]

/** A shuffled copy (Fisher–Yates) that is the same for the same seed. */
export const shuffle = <Item>(items: readonly Item[], seed: number) => {
  const random = seeded(seed)
  const result = [...items]
  for (let index = result.length - 1; index > 0; index -= 1) {
    const other = Math.floor(random() * (index + 1))
    const held = result[index]
    result[index] = result[other]
    result[other] = held
  }
  return result
}

/**
 * A shuffled copy that never comes out in the original order, for exercises
 * where the listed order is the answer.
 */
export const scramble = <Item>(items: readonly Item[], seed: number) => {
  if (items.length < 2) return [...items]
  const result = shuffle(items, seed)
  const isUnchanged = result.every((item, index) => item === items[index])
  return isUnchanged ? [...result.slice(1), result[0]] : result
}
