export type ColorId =
  | 'red' | 'orange' | 'yellow' | 'green' | 'sky'
  | 'blue' | 'purple' | 'pink' | 'brown' | 'gray' | 'peach'

export interface PaintColor {
  id: ColorId
  name: string
  hex: string
  /** Color of the number printed on top of this paint */
  ink: string
}

export interface Point {
  x: number
  y: number
}

/** One area of the stencil. Fields are drawn in order, so later ones cover earlier ones. */
export interface Field {
  id: string
  label: string
  color: ColorId
  d: string
  /** Center of the color marker, inside the visible part of the field */
  badge: [number, number]
  /** Id of another field that this one is cut to */
  clipTo?: string
}

/** Ink details drawn on top of the fields; never paintable. */
export interface InkDetail {
  d: string
  fill?: 'ink' | 'paper'
  width?: number
}

export interface Picture {
  id: string
  name: string
  /** Colors in the picker. The position (from 1) is the number shown on the stencil. */
  palette: ColorId[]
  fields: Field[]
  details: InkDetail[]
}

export interface Category {
  id: string
  name: string
  /** Id of the picture shown on the category button */
  cover: string
  pictures: Picture[]
}

/** off: no clock, take all the time you like */
export type Speed = 'off' | 'slow' | 'medium' | 'fast'

/** ready: clock waits for the first throw */
export type RoundStatus = 'ready' | 'playing' | 'won' | 'timeup'

export interface RoundState {
  status: RoundStatus
  selected: ColorId | null
  /** Correctly hit fields: paint still in the air, or landed */
  filled: Record<string, 'flying' | 'painted'>
  mistakes: number
  /** Null when the clock is off; timeLeftMs then means nothing */
  limitMs: number | null
  timeLeftMs: number
}

export type Progress = Record<string, number>
