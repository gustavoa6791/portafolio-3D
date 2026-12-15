// Objetos sueltos. Pa agregar uno: copia el .glb a assets/Items/, importalo aqui,
// ponlo en `items` y su ajuste en `itemDisplay`.
import bookOpen from '../assets/Custom/book_open.glb' // mi libro (blender/book_open)
import bookClosed from '../assets/Custom/book_closed.glb' // mi libro con laptop (blender/book_closed)
import calendar from '../assets/Custom/calendar.glb' // mi calendario con campana (blender/calendar)
import flowerVase from '../assets/Custom/flower_vase.glb' // mi jarron con flor (blender/flower_vase)
import miniRoom from '../assets/Custom/mini_room.glb' // mi cuarto en miniatura (blender/mini_room)
import pointeShoes from '../assets/Custom/pointe_shoes.glb' // mis zapatillas de punta (blender/pointe_shoes)
import portfolio from '../assets/Custom/portfolio.glb' // mi portafolio con laptop (blender/portfolio)
import spellbookClosed from '../assets/Items/spellbook_closed.glb'
import spellbookOpen from '../assets/Items/spellbook_open.glb'
import sword from '../assets/Custom/sword.glb' // mi espada (blender/sword)
import wand from '../assets/Custom/wand.glb' // mi varita (blender/wand)

export const items = {
  bookClosed,
  bookOpen,
  calendar,
  flowerVase,
  miniRoom,
  pointeShoes,
  portfolio,
  spellbookClosed,
  spellbookOpen,
  sword,
  wand,
}

export type ItemName = keyof typeof items

// Como se ve el objeto en la peana:
// scale:   pa agrandarlo (los libros van mas grandes).
// centerY: altura de su centro, pa centrarlo.
// height:  su alto sin escalar, pa ponerlo encima y colocar el letrero.
export const itemDisplay: Record<ItemName, { scale: number; centerY: number; height: number }> = {
  bookClosed: { scale: 3.4, centerY: 0.033, height: 0.615 },
  bookOpen: { scale: 3.4, centerY: 0, height: 1.064 },
  calendar: { scale: 2.6, centerY: 0, height: 0.703 },
  flowerVase: { scale: 2.4, centerY: 0, height: 1.097 },
  miniRoom: { scale: 2.4, centerY: 0, height: 0.8 },
  pointeShoes: { scale: 2.4, centerY: 0, height: 0.576 },
  portfolio: { scale: 3.2, centerY: 0, height: 0.634 },
  spellbookClosed: { scale: 3.4, centerY: 0, height: 0.57 },
  spellbookOpen: { scale: 3.4, centerY: 0, height: 0.57 },
  sword: { scale: 2.35, centerY: 0, height: 1.78 },
  wand: { scale: 4.1, centerY: 0, height: 1.01 },
}
