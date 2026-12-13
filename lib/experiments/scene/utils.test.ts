import { describe, expect, it } from 'vitest'

import { EXPERIMENTS } from '@/lib/experiments/constants'
import {
  arrowShape,
  balanceShape,
  ballShade,
  bottleLayers,
  bowlLiquid,
  buildSceneView,
  glassLayers,
  placeOf,
  ringPath,
  shadowTip,
  stickShadow,
  sunPath,
} from '@/lib/experiments/scene/utils'
import type { Scene } from '@/lib/experiments/schema'

const SCENE: Scene = {
  ground: 'table',
  before: { fr: 'Avant', es: 'Antes' },
  after: { fr: 'Après', es: 'Después' },
  parts: [
    { kind: 'sun', x: 10, y: 10 },
    { kind: 'drop', x: 20, y: 20, phase: 'avant' },
    { kind: 'vapour', x: 30, y: 30, phase: 'apres' },
  ],
}

describe('placeOf', () => {
  it('moves, scales and mirrors', () => {
    expect(placeOf({ x: 10, y: 20 })).toBe('translate(10 20) scale(1 1)')
    expect(placeOf({ x: 10, y: 20, scale: 0.5, flip: true })).toBe(
      'translate(10 20) scale(-0.5 0.5)',
    )
  })
})

describe('buildSceneView', () => {
  it('keeps the parts of one phase and the parts of both', () => {
    const before = buildSceneView(SCENE, 'avant', 'fr')
    expect(before.parts.map((item) => item.part.kind)).toEqual(['sun', 'drop'])
    expect(before.description).toBe('Avant')
    const after = buildSceneView(SCENE, 'apres', 'es')
    expect(after.parts.map((item) => item.key)).toEqual(['0-sun', '2-vapour'])
    expect(after.description).toBe('Después')
  })

  it('keeps every part of every experiment on the sheet', () => {
    for (const { slug, scene } of EXPERIMENTS)
      for (const part of scene.parts) {
        expect(part.x, slug).toBeGreaterThanOrEqual(0)
        expect(part.x, slug).toBeLessThanOrEqual(320)
        expect(part.y, slug).toBeLessThanOrEqual(200)
      }
  })
})

describe('containers', () => {
  it('fills a glass from the bottom and floats the top layer above', () => {
    const glass = glassLayers({
      kind: 'glass',
      x: 0,
      y: 0,
      level: 0.5,
      liquid: 'water',
      top: { level: 0.8, liquid: 'oil' },
      wrap: 'noir',
    })
    expect(glass.layers.map((layer) => layer.ink)).toEqual(['water', 'oil'])
    expect(glass.wrap).not.toBeNull()
    const empty = glassLayers({
      kind: 'glass',
      x: 0,
      y: 0,
      level: 0,
      liquid: 'water',
    })
    expect(empty.layers).toEqual([])
  })

  it('stacks the layers of a bottle without overlap', () => {
    const [bottom, top] = bottleLayers({
      kind: 'bottle',
      x: 0,
      y: 0,
      level: 0.5,
      liquid: 'water',
      top: { level: 0.75, liquid: 'oil' },
    })
    expect(bottom.y).toBeCloseTo(top.y + top.height, 5)
    expect(bottom.y + bottom.height).toBeCloseTo(-2, 5)
  })

  it('fills a bowl up to its rim at level 1 and not at all at 0', () => {
    expect(bowlLiquid(0)).toBeNull()
    expect(bowlLiquid(1)).toBe('M-40 -30 A40 28 0 0 0 40 -30 Z')
  })
})

describe('lines and shapes', () => {
  it('shades the left or the right half of a ball', () => {
    expect(ballShade(10, 'gauche')).toBe('M0 -10 A10 10 0 0 0 0 10 Z')
    expect(ballShade(10, 'droite')).toBe('M0 -10 A10 10 0 0 1 0 10 Z')
  })

  it('draws the Sun’s path through its own position', () => {
    expect(sunPath(undefined)).toBeNull()
    expect(sunPath({ dx: 100, rise: 60 })).toBe('M-100 60 Q0 -60 100 60')
  })

  it('points the arrow head along the line, and drops it for a plain line', () => {
    const arrow = arrowShape({ kind: 'arrow', x: 0, y: 0, dx: 40, dy: 0 })
    expect(arrow.d).toBe('M0 0 Q20 0 40 0')
    expect(arrow.head).toBe('40,0 32,4.5 32,-4.5')
    const line = arrowShape({
      kind: 'arrow',
      x: 0,
      y: 0,
      dx: 40,
      dy: 0,
      bend: 10,
      head: false,
    })
    expect(line).toEqual({ d: 'M0 0 Q20 10 40 0', head: null })
  })

  it('draws shadows on slanted ground, with five traces for the day', () => {
    expect(shadowTip(100, 0)).toEqual({ x: 100, y: -0 })
    expect(shadowTip(100, 90)).toEqual({ x: 0, y: -40 })
    const stick = stickShadow({
      kind: 'stick',
      x: 0,
      y: 0,
      shadow: 50,
      angle: 180,
      traces: true,
    })
    expect(stick.shadow.x2).toBe(-50)
    expect(stick.traces).toHaveLength(5)
  })

  it('places coins at their distance and tips the ruler', () => {
    const balance = balanceShape({
      kind: 'balance',
      x: 0,
      y: 0,
      left: { count: 2, at: 5 },
      right: { count: 1, at: 10 },
      tilt: -6,
    })
    expect(balance.rotate).toBe('rotate(-6)')
    expect(balance.coins.map((coin) => coin.x)).toEqual([-47, -47, 73])
    expect(balance.coins[1].y).toBeLessThan(balance.coins[0].y)
  })

  it('closes the ring', () => {
    expect(ringPath(20)).toBe('M20 0 A20 20 0 1 0 -20 0 A20 20 0 1 0 20 0')
  })
})
