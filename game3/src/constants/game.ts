import type { ColorId, PaintColor, Speed } from '../types/game.ts'

/** Stencil coordinate system: every picture is SIZE x SIZE */
export const SIZE = 600

/** Crops the outlines along the sheet edge; the frame already draws that line */
export const VIEW_BOX = `4 4 ${SIZE - 8} ${SIZE - 8}`

/** Radius of the splat at the moment of impact, in stencil units */
export const HIT_RADIUS = 74

export const COLORS: Record<ColorId, PaintColor> = {
  red:    { id: 'red',    name: 'red',        hex: '#e8322b', ink: '#fff' },
  orange: { id: 'orange', name: 'orange',     hex: '#ff8a1c', ink: '#111' },
  yellow: { id: 'yellow', name: 'yellow',     hex: '#ffd51e', ink: '#111' },
  green:  { id: 'green',  name: 'green',      hex: '#3fb950', ink: '#111' },
  sky:    { id: 'sky',    name: 'light blue', hex: '#6fd0fa', ink: '#111' },
  blue:   { id: 'blue',   name: 'dark blue',  hex: '#2456d6', ink: '#fff' },
  purple: { id: 'purple', name: 'purple',     hex: '#9250d6', ink: '#fff' },
  pink:   { id: 'pink',   name: 'pink',       hex: '#ff7db8', ink: '#111' },
  brown:  { id: 'brown',  name: 'brown',      hex: '#8d5a34', ink: '#fff' },
  gray:   { id: 'gray',   name: 'gray',       hex: '#b4bac4', ink: '#111' },
  peach:  { id: 'peach',  name: 'peach',      hex: '#ffcfae', ink: '#111' },
}

export interface SpeedConfig {
  id: Speed
  label: string
  emoji: string
  /** Null: no clock */
  secondsPerField: number | null
}

export const SPEEDS: SpeedConfig[] = [
  { id: 'off',    label: 'Off',    emoji: '😴', secondsPerField: null },
  { id: 'slow',   label: 'Slow',   emoji: '🐌', secondsPerField: 10 },
  { id: 'medium', label: 'Medium', emoji: '🐇', secondsPerField: 6 },
  { id: 'fast',   label: 'Fast',   emoji: '🚀', secondsPerField: 3.5 },
]

/** Share of the clock that must be left for the speed star */
export const FAST_STAR_SHARE = 1 / 3

/** Wrong throws allowed for the careful star */
export const CAREFUL_STAR_MISTAKES = 1

/** The timer gets urgent below this */
export const HURRY_MS = 10_000
