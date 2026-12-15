import { useSyncExternalStore } from 'react'

// Valores de la bola TSL. Los cambia el panel con el teclado y los lee la escena.
export const PALETTES = [
  ['#2866c8', '#7df9ff'],
  ['#6a1fc2', '#ff8be8'],
  ['#0f8a4b', '#d8ff7a'],
  ['#b8320a', '#ffd166'],
]

// Topes de los controles del teclado (ver TslHud).
export const MAX_SPEED = 6
export const MAX_AMPLITUDE = 2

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
