// Where a buddy hatches. The description is only searched for hints of a place
// or a species: the scene is scenery, it never changes stats or rarity.

import type { Place } from '../types'

export const PLACES: Place[] = ['snow', 'beach', 'night', 'volcano']

// Words in English and Spanish, without accents. Places are looked for first, so
// "a cat on the beach" hatches on the beach.
const PLACE_WORDS: Record<Place, string> = {
  snow: 'snow snowy ice icy frozen winter nieve nevado hielo helado invierno',
  beach: 'beach sea ocean coral reef playa mar oceano arrecife',
  night: 'night moon moonlight star starry noche nocturno luna estrella',
  volcano: 'volcano volcanic lava fire flame volcan volcanico fuego llama',
}

const SPECIES_WORDS: Record<Place, string> = {
  snow: 'penguin yeti polar reindeer husky walrus pinguino reno morsa',
  beach: 'crab fish octopus turtle shark whale dolphin seal jellyfish axolotl duck cangrejo pez peces pulpo tortuga tiburon ballena delfin foca medusa ajolote pato',
  night: 'owl bat cat ghost wolf moth spider firefly vampire buho lechuza murcielago gato fantasma lobo polilla arana luciernaga vampiro',
  volcano: 'dragon phoenix salamander demon dinosaur golem fenix salamandra demonio dinosaurio',
}

function hinted(words: string[], table: Record<Place, string>): Place | undefined {
  for (const word of words) {
    const place = PLACES.find(one => table[one].split(' ').some(key => word === key || word === `${key}s` || word === `${key}es`))
    if (place) return place
  }

  return undefined
}

// `roll` (0 to 1) decides when the description hints at nothing.
export function placeOf(description: string, roll: number): Place {
  const words = description
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/[^a-z]+/)

  return hinted(words, PLACE_WORDS) ?? hinted(words, SPECIES_WORDS) ?? PLACES[Math.floor(roll * PLACES.length) % PLACES.length]!
}
