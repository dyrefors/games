import type { AnimalType } from '../types/game.ts'
import type { AnimalConfig } from '../constants/game.ts'
import { Animal } from './Animal.tsx'

interface AnimalCardProps {
  config: AnimalConfig
  onSelect: (animal: AnimalType) => void
}

export function AnimalCard({ config, onSelect }: AnimalCardProps) {
  return (
    <button
      className="animal-card"
      onClick={() => onSelect(config.type)}
      data-testid={`animal-card-${config.type}`}
    >
      <div className="animal-card-preview">
        <Animal animal={config.type} completedStepsCount={0} size={64} />
      </div>
      <span className="animal-card-label">{config.label}</span>
    </button>
  )
}
