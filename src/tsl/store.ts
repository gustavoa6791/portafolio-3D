import { useSyncExternalStore } from 'react'

// Valores del nucleo TSL de la sala Estudios. Van fuera de React y sin three:
// los escribe el panel (DOM) con el teclado y los lee la escena 3D en cada cuadro.
export const PALETTES = [
  ['#2866c8', '#7df9ff'],
  ['#6a1fc2', '#ff8be8'],
  ['#0f8a4b', '#d8ff7a'],
  ['#b8320a', '#ffd166'],
]

const DEFAULTS = { speed: 1, amplitude: 0.35, palette: 0 }

type TslState = typeof DEFAULTS & { orbit: boolean; backend: string }

let state: TslState = { ...DEFAULTS, orbit: false, backend: '' }
const listeners = new Set<() => void>()

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => {
    listeners.delete(l)
  }
}

export const tslStore = {
  get: () => state,
  set(next: Partial<TslState>) {
    state = { ...state, ...next }
    listeners.forEach((l) => l())
  },
  reset() {
    tslStore.set({ ...DEFAULTS, orbit: false })
  },
}

export function useTslState() {
  return useSyncExternalStore(subscribe, tslStore.get)
}
