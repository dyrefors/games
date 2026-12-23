import type { ColorId, Field, InkDetail, Picture } from '../../types/game.ts'
import { SIZE } from '../game.ts'
import { MARKERS } from './markers.ts'

const n = (v: number) => String(Math.round(v * 10) / 10)

/** The whole sheet, for backgrounds */
export const SHEET = `M0 0 L${SIZE} 0 L${SIZE} ${SIZE} L0 ${SIZE}Z`

export const ell = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx - rx} ${cy} A${rx} ${ry} 0 0 1 ${cx + rx} ${cy} A${rx} ${ry} 0 0 1 ${cx - rx} ${cy}Z`

export const circ = (cx: number, cy: number, r: number) => ell(cx, cy, r, r)

export const poly = (...points: [number, number][]) =>
  `M${points.map(p => p.join(' ')).join(' L')}Z`

/** Rectangle with round corners */
export const box = (x: number, y: number, w: number, h: number, r = 0) => {
  const [x2, y2] = [x + w, y + h]
  return `M${x + r} ${y} L${x2 - r} ${y} Q${x2} ${y} ${x2} ${y + r} L${x2} ${y2 - r} Q${x2} ${y2} ${x2 - r} ${y2} ` +
    `L${x + r} ${y2} Q${x} ${y2} ${x} ${y2 - r} L${x} ${y + r} Q${x} ${y} ${x + r} ${y}Z`
}

type Move = (x: number, y: number) => [number, number]

/** Moves every point of a path. Not for paths with arcs (ell, circ, dome, flower). */
const mapPath = (d: string, move: Move) =>
  d.replace(/(-?[\d.]+)[ ,]+(-?[\d.]+)/g, (_, x, y) => move(Number(x), Number(y)).map(n).join(' '))

/** Mirror a path left-to-right */
export const mirror = (d: string) => mapPath(d, (x, y) => [SIZE - x, y])

export const shift = (d: string, dx: number, dy: number, scale = 1) =>
  mapPath(d, (x, y) => [x * scale + dx, y * scale + dy])

/** Rotate clockwise around cx,cy */
export const rot = (d: string, degrees: number, cx: number, cy: number) => {
  const a = (degrees * Math.PI) / 180
  const [cos, sin] = [Math.cos(a), Math.sin(a)]
  return mapPath(d, (x, y) => [
    cx + (x - cx) * cos - (y - cy) * sin,
    cy + (x - cx) * sin + (y - cy) * cos,
  ])
}

/** Like ell, but built from curves, so it can be mirrored and rotated */
export const oval = (cx: number, cy: number, rx: number, ry: number) => {
  const [kx, ky] = [rx * 0.552, ry * 0.552]
  return `M${n(cx - rx)} ${cy} C${n(cx - rx)} ${n(cy - ky)} ${n(cx - kx)} ${n(cy - ry)} ${cx} ${n(cy - ry)} ` +
    `C${n(cx + kx)} ${n(cy - ry)} ${n(cx + rx)} ${n(cy - ky)} ${n(cx + rx)} ${cy} ` +
    `C${n(cx + rx)} ${n(cy + ky)} ${n(cx + kx)} ${n(cy + ry)} ${cx} ${n(cy + ry)} ` +
    `C${n(cx - kx)} ${n(cy + ry)} ${n(cx - rx)} ${n(cy + ky)} ${n(cx - rx)} ${cy}Z`
}

export const disc = (cx: number, cy: number, r: number) => oval(cx, cy, r, r)

export const star = (cx: number, cy: number, r: number) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI * i) / 5 - Math.PI / 2
    const len = i % 2 ? r * 0.52 : r
    return `${i ? 'L' : 'M'}${(cx + Math.cos(a) * len).toFixed(1)} ${(cy + Math.sin(a) * len).toFixed(1)}`
  }).join(' ') + 'Z'

/** Upper half of a circle */
export const dome = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy}Z`

/** Icing: straight on top, `drops` round drips below */
export const drip = (x: number, y: number, w: number, h: number, drops: number) => {
  const step = w / drops
  const low = y + h * 1.6
  let d = `M${x} ${y} L${x + w} ${y} L${x + w} ${y + h * 0.6}`
  for (let i = 0; i < drops; i++) {
    const from = x + w - i * step
    d += ` C${n(from)} ${n(low)} ${n(from - step)} ${n(low)} ${n(from - step)} ${n(y + h * 0.6)}`
  }
  return d + 'Z'
}

/** Simple flower outline with round petals */
export const flower = (cx: number, cy: number, r: number, petals = 6) => {
  const inner = r * 0.72
  const at = (i: number) => {
    const a = (i / petals) * Math.PI * 2 - Math.PI / 2
    return `${n(cx + Math.cos(a) * inner)} ${n(cy + Math.sin(a) * inner)}`
  }
  const bend = n(inner * Math.sin(Math.PI / petals) * 1.08)
  return `M${at(0)}` + Array.from({ length: petals }, (_, i) => ` A${bend} ${bend} 0 0 1 ${at(i + 1)}`).join('') + 'Z'
}

/** One long petal pointing away from cx,cy at `angle` degrees */
export const petal = (cx: number, cy: number, angle: number, inner: number, outer: number, width: number) => {
  const a = (angle * Math.PI) / 180
  const at = (along: number, across: number) =>
    `${n(cx + along * Math.cos(a) - across * Math.sin(a))} ${n(cy + along * Math.sin(a) + across * Math.cos(a))}`
  return `M${at(inner, 0)} C${at(inner, -width)} ${at(outer, -width)} ${at(outer, 0)} C${at(outer, width)} ${at(inner, width)} ${at(inner, 0)}Z`
}

export const cloud = (x: number, y: number, s: number) => {
  const p = (dx: number, dy: number) => `${n(x + dx * s)} ${n(y + dy * s)}`
  return `M${p(-60, 25)} C${p(-100, 20)} ${p(-90, -25)} ${p(-52, -20)} C${p(-45, -60)} ${p(15, -65)} ${p(28, -28)} ` +
    `C${p(70, -45)} ${p(100, 15)} ${p(60, 25)}Z`
}

/** Short form of a Field. The marker sits at `badge`. */
export const field = (
  id: string, label: string, color: ColorId, d: string, badge: [number, number], clipTo?: string,
): Field => ({ id, label, color, d, badge, ...(clipTo && { clipTo }) })

/** Builds a picture; its colors are numbered in the order the fields use them. */
export const picture = (id: string, name: string, fields: Field[], details: InkDetail[]): Picture => ({
  id, name, fields, details, palette: [...new Set(fields.map(f => f.color))],
})

/* ---------- Short forms used by most pictures ---------- */

type Unplaced = Omit<Field, 'badge'>

const slug = (label: string) => label.toLowerCase().replace(/[^a-z0-9]+/g, '-')

/** A field without a marker position: `npm run markers` finds a good spot for it. */
export const f = (label: string, color: ColorId, d: string, cutTo?: string): Unplaced =>
  ({ id: slug(label), label, color, d, ...(cutTo && { clipTo: slug(cutTo) }) })

/** A field on the left and its mirror image on the right */
export const pair = (label: string, color: ColorId, d: string, cutTo?: string): Unplaced[] =>
  [f(`left ${label}`, color, d, cutTo), f(`right ${label}`, color, mirror(d), cutTo)]

export const sky = (color: ColorId = 'sky') => f('sky', color, SHEET)
export const wall = (color: ColorId) => f('wall', color, SHEET)
export const ground = (label: string, color: ColorId, y = 460) =>
  f(label, color, `M0 ${y} C150 ${y - 30} 450 ${y - 30} 600 ${y} L600 600 L0 600Z`)
export const floor = (label: string, color: ColorId, y = 480) => f(label, color, box(-10, y, 620, 620 - y))
export const sun = (x = 525, y = 80, color: ColorId = 'yellow') => f('sun', color, disc(x, y, 50))
export const smallFish = (label: string, color: ColorId, x: number, y: number, s = 1) =>
  f(label, color, shift('M-55 0 C-35 -38 15 -38 35 -6 L62 -30 L62 30 L35 6 C15 38 -35 38 -55 0Z', x, y, s))
export const weed = (x: number, y: number, s = 1) =>
  shift('M-28 0 C-55 -50 -5 -80 -30 -130 C-45 -165 -20 -190 -15 -225 C30 -180 5 -150 22 -110 C40 -70 5 -45 28 0Z', x, y, s)

export const ink = (d: string, width?: number): InkDetail => ({ d, ...(width && { width }) })
export const solid = (d: string): InkDetail => ({ d, fill: 'ink' })
export const paper = (d: string): InkDetail => ({ d, fill: 'paper' })
export const eyes = (dx: number, y: number, r = 10, cx = 300) => [solid(disc(cx - dx, y, r)), solid(disc(cx + dx, y, r))]
export const bigEyes = (dx: number, y: number, r = 22, cx = 300) =>
  [paper(disc(cx - dx, y, r)), paper(disc(cx + dx, y, r)), ...eyes(dx - 3, y + 2, r * 0.42, cx)]
export const smile = (cx: number, y: number, w: number) =>
  ink(`M${cx - w} ${y} C${cx - w / 2} ${y + w * 0.7} ${cx + w / 2} ${y + w * 0.7} ${cx + w} ${y}`)
/** Snowflakes or stars */
export const sparks = (...at: [number, number][]) =>
  ink(at.map(([x, y]) => `M${x} ${y - 12} L${x} ${y + 12} M${x - 12} ${y} L${x + 12} ${y}`).join(' '), 5)

export const draw = (
  id: string, name: string, fields: (Unplaced | Unplaced[])[], details: (InkDetail | InkDetail[])[],
): Picture =>
  picture(id, name, fields.flat().map(u => ({ ...u, badge: MARKERS[id]?.[u.id] ?? [0, 0] })), details.flat())
