// Objetos sueltos. Pa agregar uno: copia el .glb a assets/Items/, importalo aqui,
// ponlo en `items` y su ajuste en `itemDisplay`.
import spellbookClosed from '../assets/Items/spellbook_closed.glb'
import spellbookOpen from '../assets/Items/spellbook_open.glb'
import sword from '../assets/Custom/sword.glb' // mi espada (blender/sword)
import wand from '../assets/Custom/wand.glb' // mi varita (blender/wand)

export const items = {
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
  spellbookClosed: { scale: 3.4, centerY: 0, height: 0.57 },
  spellbookOpen: { scale: 3.4, centerY: 0, height: 0.57 },
  sword: { scale: 2.35, centerY: 0, height: 1.78 },
  wand: { scale: 4.1, centerY: 0, height: 1.01 },
}
