export type AnimalType = 'dog' | 'cat' | 'rabbit' | 'duck' | 'hamster' | 'pig'

export type BathStep = 'rinse' | 'shampoo' | 'scrub' | 'rinse2' | 'dry'

export type GamePhase = 'select' | 'bathing' | 'result'

export interface GameState {
  phase: GamePhase
  selectedAnimal: AnimalType | null
  completedSteps: BathStep[]
  mistakes: number
  stars: number
}
