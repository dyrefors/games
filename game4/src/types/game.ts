export type Animal =
  | 'pig' | 'frog' | 'chick' | 'fox' | 'cat' | 'bear' | 'koala' | 'bunny' | 'penguin'

export interface Ball {
  /** Stays the same through the whole level, so the view can animate it */
  id: number
  animal: Animal
  /** Hidden until it has been on top of its tube once */
  asleep: boolean
}

export interface Tube {
  /** From bottom to top */
  balls: Ball[]
  /** Number of tubes that must be done before this one opens; 0 is always open */
  lock: number
}

export interface Move {
  /** Tube indexes */
  from: number
  to: number
}

export interface Level {
  /** 1 to 100 */
  id: number
  height: number
  /**
   * One text per tube, with a letter per animal from bottom to top (see LETTERS).
   * A capital letter is asleep. '#2' is an empty tube that opens after two done tubes.
   */
  tubes: string[]
  /** The best solution found by the solver, as pairs of tube indexes in base 36 */
  solution: string
}

export interface RoundState {
  status: 'playing' | 'won'
  height: number
  tubes: Tube[]
  /** Boards before each move, oldest first. Its length is the number of moves. */
  history: Tube[][]
  selected: number | null
  extraTubeUsed: boolean
}

/** Best number of stars per level id */
export type Progress = Record<string, number>
