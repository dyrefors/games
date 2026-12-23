import { GAME_CONFIG } from '../constants/game'

interface PlayerProps {
  x: number
}

export function Player({ x }: PlayerProps) {
  return (
    <div
      className="player"
      data-testid="player"
      style={{ left: x - GAME_CONFIG.BASKET_WIDTH / 2 }}
    >
      {/* Bow on top of hair */}
      <div className="p-bow" />

      {/* Hair — blonde with side strands */}
      <div className="p-hair" />

      {/* Face */}
      <div className="p-head">
        <div className="p-eyes">
          <span className="p-eye" />
          <span className="p-eye" />
        </div>
        <div className="p-mouth" />
      </div>

      {/* Collar */}
      <div className="p-collar" />

      {/* Torso */}
      <div className="p-body" />

      {/* Skirt */}
      <div className="p-skirt" />

      {/* Arms + basket as a row */}
      <div className="p-arms-row">
        <div className="p-arm" />
        <div className="p-basket" />
        <div className="p-arm" />
      </div>
    </div>
  )
}
