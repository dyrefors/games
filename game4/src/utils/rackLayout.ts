export interface RackLayout {
  /** Diameter of an animal */
  ball: number
  /** Outer size of a tube */
  tubeWidth: number
  tubeHeight: number
  /** Width a tube may be tapped in */
  cellWidth: number
  /** Room above a tube for lifted animals */
  headroom: number
  /** Top left corner of each tube */
  tubes: { x: number; y: number }[]
}

const MAX_BALL = 86
/** In ball diameters */
const GLASS = 0.1
const LIFT_ROOM = 0.55
const MIN_GAP = 0.14
const MAX_GAP = 0.5

/** Splits the tubes over one to three rows, whichever makes the animals biggest */
export function layoutRack(count: number, height: number, width: number, available: number): RackLayout {
  const tubeUnits = height + 2 * GLASS
  const rowUnits = tubeUnits + LIFT_ROOM
  let best = { ball: 0, rows: 1 }
  for (let rows = 1; rows <= 3; rows++) {
    const columns = Math.ceil(count / rows)
    const ball = Math.min(
      MAX_BALL,
      width / columns / (1 + 2 * GLASS + MIN_GAP),
      available / (rows * rowUnits),
    )
    if (ball > best.ball) best = { ball, rows }
  }

  const { ball, rows } = best
  const columns = Math.ceil(count / rows)
  const tubeWidth = ball * (1 + 2 * GLASS)
  const cellWidth = Math.min(width / columns, tubeWidth + ball * MAX_GAP)
  const rowHeight = Math.min(available / rows, ball * (rowUnits + 0.4))
  const top = (available - rowHeight * rows) / 2
  const tubes = Array.from({ length: count }, (_, i) => {
    const row = Math.floor(i / columns)
    const inRow = Math.min(columns, count - row * columns)
    const left = (width - inRow * cellWidth) / 2
    return {
      x: left + (i % columns) * cellWidth + (cellWidth - tubeWidth) / 2,
      y: top + (row + 1) * rowHeight - ball * tubeUnits,
    }
  })
  return { ball, tubeWidth, tubeHeight: ball * tubeUnits, cellWidth, headroom: rowHeight - ball * tubeUnits, tubes }
}

/** Top left corner of an animal, counted from the bottom of its tube */
export function ballSpot(layout: RackLayout, tube: number, slot: number) {
  const { x, y } = layout.tubes[tube]
  const glass = layout.ball * GLASS
  return { x: x + glass, y: y + layout.tubeHeight - glass - (slot + 1) * layout.ball }
}
