import { useSyncExternalStore } from 'react'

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
  // Formulario de contacto (ver ContactForm.tsx): `to` es el destinatario.
  form?: { to: string }
  // Demo en vivo dentro del modal (ver src/tsl): lo hace mas ancho.
  demo?: 'tsl'
}

// Almacen fuera de React: lo leen el DOM (DetailModal, App) y la escena 3D
// (Interactable). El contexto de React no cruza el <Canvas>, un almacen si.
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
