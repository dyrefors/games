import type { Animal } from '../types/game.ts'

/** Main color per animal. The faces are drawn in components/AnimalFace.tsx. */
export const ANIMALS: Record<Animal, { name: string; hex: string }> = {
  pig:     { name: 'pig',     hex: '#ff8fbd' },
  frog:    { name: 'frog',    hex: '#5fcb58' },
  chick:   { name: 'chick',   hex: '#ffd83d' },
  fox:     { name: 'fox',     hex: '#ff8427' },
  cat:     { name: 'cat',     hex: '#a873ea' },
  bear:    { name: 'bear',    hex: '#a56a3a' },
  koala:   { name: 'koala',   hex: '#a9b5c6' },
  bunny:   { name: 'bunny',   hex: '#fff6f2' },
  penguin: { name: 'penguin', hex: '#3fa9f0' },
}
