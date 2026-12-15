import { useEffect } from 'react'
import { isTyping } from '../input'
import { interaction } from '../interaction'
import { PALETTES, tslStore, useTslState } from './store'
import './tsl.css'

const clamp = (v: number, max: number) => Math.round(Math.min(Math.max(v, 0), max) * 100) / 100

const ACTIONS: Record<string, () => void> = {
  KeyQ: () => tslStore.set({ speed: clamp(tslStore.get().speed + 0.25, 3) }),
  KeyA: () => tslStore.set({ speed: clamp(tslStore.get().speed - 0.25, 3) }),
  KeyW: () => tslStore.set({ amplitude: clamp(tslStore.get().amplitude + 0.05, 0.8) }),
  KeyZ: () => tslStore.set({ amplitude: clamp(tslStore.get().amplitude - 0.05, 0.8) }),
  KeyC: () => tslStore.set({ palette: (tslStore.get().palette + 1) % PALETTES.length }),
  KeyV: () => tslStore.set({ orbit: !tslStore.get().orbit }),
  KeyR: () => tslStore.reset(),
}

// Panel de la sala Estudios: muestra las teclas y los valores, y las escucha.
export function TslHud() {
  const { speed, amplitude, palette, orbit, backend } = useTslState()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || isTyping(e) || interaction.isOpen()) return
      ACTIONS[e.code]?.()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      tslStore.set({ orbit: false }) // al salir de la sala vuelve la camara normal
    }
  }, [])

  return (
    <aside className="tsl-hud">
      <p className="tsl-title">Núcleo TSL{backend && ` · ${backend}`}</p>
      <p>
        <kbd>Q</kbd>
        <kbd>A</kbd> Velocidad <b>{speed.toFixed(2)}</b>
      </p>
      <p>
        <kbd>W</kbd>
        <kbd>Z</kbd> Deformación <b>{amplitude.toFixed(2)}</b>
      </p>
      <p>
        <kbd>C</kbd> Color
        {PALETTES[palette].map((c) => (
          <span key={c} className="tsl-swatch" style={{ background: c }} />
        ))}
      </p>
      <p>
        <kbd>V</kbd> {orbit ? 'Vista libre: arrastra con el mouse' : 'Vista libre'}
      </p>
      <p>
        <kbd>R</kbd> Valores iniciales
      </p>
    </aside>
  )
}
