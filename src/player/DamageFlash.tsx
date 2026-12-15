import { useEffect, useRef } from 'react'

// Destello rojo en los bordes de la pantalla cuando el personaje recibe un golpe.
export function DamageFlash() {
  const el = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const flash = () => {
      el.current?.animate([{ opacity: 0.9 }, { opacity: 0 }], { duration: 450, easing: 'ease-out' })
    }
    window.addEventListener('player-hit', flash)
    return () => window.removeEventListener('player-hit', flash)
  }, [])

  return (
    <div
      ref={el}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        pointerEvents: 'none',
        opacity: 0,
        background: 'radial-gradient(ellipse at center, rgba(200,0,0,0) 45%, rgba(200,0,0,0.65) 100%)',
      }}
    />
  )
}
