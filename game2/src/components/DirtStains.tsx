import { STAIN_CONFIGS } from '../constants/game.ts'

interface DirtStainsProps {
  completedStepsCount: number
  size: number
}

export function DirtStains({ completedStepsCount, size }: DirtStainsProps) {
  return (
    <div
      className="dirt-stains"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {STAIN_CONFIGS.map(stain => {
        const isGone = completedStepsCount >= stain.removeAtStep
        return (
          <div
            key={stain.id}
            className={`stain ${isGone ? 'stain--gone' : ''}`}
            style={{
              left:      `${stain.cx}%`,
              top:       `${stain.cy}%`,
              width:     `${stain.rx * 2}%`,
              height:    `${stain.ry * 2}%`,
              transform: `translate(-50%, -50%) rotate(${stain.rotation}deg)`,
              background: stain.color,
            }}
          />
        )
      })}
    </div>
  )
}
