import { useSyncExternalStore } from 'react'
import { ROSTER } from './roster'

// Personaje elegido. Se guarda en el navegador pa que siga al recargar.
const KEY = 'personaje'
let selected = localStorage.getItem(KEY) ?? ROSTER[0].id
const listeners = new Set<() => void>()

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => {
    listeners.delete(l)
  }
}

export const characterStore = {
  get: () => selected,
  set(id: string) {
    selected = id
    localStorage.setItem(KEY, id)
    listeners.forEach((l) => l())
  },
}

export function useSelectedCharacter() {
  const id = useSyncExternalStore(subscribe, characterStore.get)
  // Si lo guardado ya no existe, el primero.
  return ROSTER.find((c) => c.id === id) ?? ROSTER[0]
}
