import { useEffect, useRef, useState } from 'react'
import { ROSTER } from './roster'
import { characterStore, useSelectedCharacter } from './store'
import './characterPicker.css'

// Boton de abajo a la derecha: abre un slide con los personajes pa cambiar.
export function CharacterPicker() {
  const [open, setOpen] = useState(false)
  const current = useSelectedCharacter()
  const track = useRef<HTMLUListElement>(null)

  // Esc cierra.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Cada flecha corre una tarjeta.
  const slide = (step: number) => {
    const card = track.current?.firstElementChild as HTMLElement | null
    if (card) track.current?.scrollBy({ left: step * (card.offsetWidth + 8), behavior: 'smooth' })
  }

  return (
    <div className="character-picker">
      {/* blur en los botones: que el Enter o la E no los vuelvan a pulsar. */}
      <div className={`character-slide${open ? ' is-open' : ''}`} inert={!open}>
        <button type="button" className="character-arrow" aria-label="Anterior" onClick={(e) => (e.currentTarget.blur(), slide(-1))}>
          ‹
        </button>
        <ul ref={track}>
          {ROSTER.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                className="character-card"
                aria-pressed={c.id === current.id}
                onClick={(e) => {
                  e.currentTarget.blur()
                  characterStore.set(c.id)
                }}
              >
                <img src={c.image} alt="" />
                {c.name}
              </button>
            </li>
          ))}
        </ul>
        <button type="button" className="character-arrow" aria-label="Siguiente" onClick={(e) => (e.currentTarget.blur(), slide(1))}>
          ›
        </button>
      </div>
      <button
        type="button"
        className="character-toggle"
        aria-expanded={open}
        onClick={(e) => {
          e.currentTarget.blur()
          setOpen(!open)
        }}
      >
        <img src={current.image} alt="" />
        Personaje
      </button>
    </div>
  )
}
