import type { Category, Picture } from '../types/game.ts'
import { ANIMALS } from './pictures/animals.ts'
import { BIRDS } from './pictures/birds.ts'
import { CHRISTMAS } from './pictures/christmas.ts'
import { FOOD } from './pictures/food.ts'
import { PLACES } from './pictures/places.ts'
import { SEA } from './pictures/sea.ts'
import { STORIES } from './pictures/stories.ts'
import { VEHICLES } from './pictures/vehicles.ts'

/** Pictures go from few to many fields, so every category starts easy */
const category = (id: string, name: string, cover: string, pictures: Picture[]): Category => ({
  id, name, cover, pictures: [...pictures].sort((a, b) => a.fields.length - b.fields.length),
})

export const CATEGORIES: Category[] = [
  category('christmas', 'Christmas', 'christmas-tree', CHRISTMAS),
  category('animals', 'Animals', 'dog', ANIMALS),
  category('birds', 'Birds & bugs', 'ladybug', BIRDS),
  category('sea', 'Sea', 'fish', SEA),
  category('vehicles', 'Vehicles', 'car', VEHICLES),
  category('food', 'Food', 'icecream', FOOD),
  category('places', 'Places', 'castle', PLACES),
  category('stories', 'Stories', 'dino', STORIES),
]

export const PICTURES: Picture[] = CATEGORIES.flatMap(c => c.pictures)
