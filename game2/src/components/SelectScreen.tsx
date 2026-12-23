import type { AnimalType } from '../types/game.ts'
import { ANIMALS } from '../constants/game.ts'
import { AnimalCard } from './AnimalCard.tsx'

interface SelectScreenProps {
  onSelect: (animal: AnimalType) => void
}

export function SelectScreen({ onSelect }: SelectScreenProps) {
  return (
    <div className="select-screen" data-testid="select-screen">
      <div className="select-title">🛁 Bubble Bath!</div>
      <div className="select-subtitle">Who needs a wash today?</div>
      <div className="animal-grid">
        {ANIMALS.map(cfg => (
          <AnimalCard
            key={cfg.type}
            config={cfg}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  )
}
