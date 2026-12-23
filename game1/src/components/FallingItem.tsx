import { GAME_CONFIG } from '../constants/game'
import type { FallingItem as FallingItemType } from '../types/game'

interface FallingItemProps {
  item: FallingItemType
}

export function FallingItem({ item }: FallingItemProps) {
  return (
    <div
      className={`falling-item falling-item--${item.type}`}
      style={{
        left: item.x - 20,
        top: item.y,
        fontSize: GAME_CONFIG.ITEM_FONT_SIZE,
      }}
    >
      {item.emoji}
    </div>
  )
}
