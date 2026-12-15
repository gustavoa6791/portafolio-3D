import { useEffect } from 'react'
import { isTyping } from '../input'
import { interaction } from '../interaction'
import { MAX_AMPLITUDE, MAX_SPEED, PALETTES, tslStore, useTslState } from './store'
import './tsl.css'

const clamp = (v: number, max: number) => Math.round(Math.min(Math.max(v, 0), max) * 100) / 100

const ACTIONS: Record<string, () => void> = {
  KeyQ: () => tslStore.set({ speed: clamp(tslStore.get().speed - 0.25, MAX_SPEED) }),
  KeyW: () => tslStore.set({ speed: clamp(tslStore.get().speed + 0.25, MAX_SPEED) }),
  KeyZ: () => tslStore.set({ amplitude: clamp(tslStore.get().amplitude - 0.05, MAX_AMPLITUDE) }),
  KeyX: () => tslStore.set({ amplitude: clamp(tslStore.get().amplitude + 0.05, MAX_AMPLITUDE) }),
  KeyC: () => tslStore.set({ palette: (tslStore.get().palette + 1) % PALETTES.length }),
  KeyV: () => tslStore.set({ orbit: !tslStore.get().orbit }),
  KeyR: () => tslStore.reset(),
}

// Panel de teclas y valores de Estudios.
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
      <p className="tsl-title">{backend ? `Sala renderizada con ${backend} · Núcleo TSL` : 'Núcleo TSL'}</p>
      <p>
        <kbd>Q</kbd>
        <kbd>W</kbd> Velocidad <b>{speed.toFixed(2)}</b>
      </p>
      <p>
        <kbd>Z</kbd>
        <kbd>X</kbd> Deformación <b>{amplitude.toFixed(2)}</b>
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
