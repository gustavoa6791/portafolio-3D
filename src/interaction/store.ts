import { useSyncExternalStore } from 'react'
import type { DecorName, ItemName, MatcapName } from '../models'

// Contenido del modal de detalle (el estado "interactuar" de los wireframes).
export type ModalContent = {
  title: string
  // Lineas cortas bajo el titulo (institucion, fecha...).
  meta?: string[]
  body?: string
  // Lista de puntos (logros, responsabilidades).
  bullets?: string[]
  tags?: string[]
  links?: { label: string; href: string; download?: string }[]
  // Modelo 3D grande al lado del texto (se puede girar con el mouse).
  // Puede ser un objeto (`item`), un decorado (`decor`) o letras 3D (`symbol`).
  preview?: { item?: ItemName; decor?: DecorName; symbol?: string; matcap?: MatcapName }
  // Formulario de contacto (ver ContactForm.tsx): `to` es el destinatario.
  form?: { to: string }
}

// Guarda que ventana esta abierta. Va fuera de React porque lo usan la pagina y
// la escena 3D, y el contexto de React no pasa al <Canvas>.
let current: ModalContent | null = null
const listeners = new Set<() => void>()

const emit = () => listeners.forEach((l) => l())
const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => {
    listeners.delete(l)
  }
}

export const interaction = {
  open(content: ModalContent) {
    current = content
    emit()
  },
  close() {
    if (current === null) return
    current = null
    emit()
  },
  isOpen: () => current !== null,
}

// Modal abierto en este momento, o null.
export function useDetailModal(): ModalContent | null {
  return useSyncExternalStore(subscribe, () => current)
}
