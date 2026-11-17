// Modelos de objetos (props sueltos). Para agregar uno: copia el .glb a
// assets/Items/, impórtalo aqui, ponlo en `items` con el nombre que quieras y
// agrega su ajuste de exhibicion en `itemDisplay`. `ItemName` se actualiza solo.
import spellbookClosed from '../assets/Items/spellbook_closed.glb'
import spellbookOpen from '../assets/Items/spellbook_open.glb'
import sword from '../assets/Items/sword_1handed.glb'
import wand from '../assets/Items/wand.glb'

export const items = {
  spellbookClosed,
  spellbookOpen,
  sword,
  wand,
}

export type ItemName = keyof typeof items

// Como se muestra el objeto sobre una peana (ver interaction/Pedestal.tsx).
//   scale:   factor pa que se note sobre la peana (los libros, que son bajos,
//            van mas agrandados).
//   centerY: altura del centro de la malla sobre el origen del modelo (el
//            origen no siempre esta al centro); se usa pa centrarlo.
//   height:  alto del modelo sin escalar; la peana lo usa pa subirlo justo
//            encima y pa poner el letrero.
export const itemDisplay: Record<ItemName, { scale: number; centerY: number; height: number }> = {
  spellbookClosed: { scale: 3.4, centerY: 0, height: 0.57 },
  spellbookOpen: { scale: 3.4, centerY: 0, height: 0.57 },
  sword: { scale: 1.5, centerY: 0.52, height: 1.78 },
  wand: { scale: 2.6, centerY: 0.22, height: 0.97 },
}
