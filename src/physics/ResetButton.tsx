import { useEffect } from 'react'
import { isTyping } from '../input'
import { looseStore, useDisordered } from './looseStore'
import './resetButton.css'

// Boton de la esquina (y tecla R) pa volver a armar lo que se tumbo. Solo se
// ve cuando hay algo fuera de su sitio.
export function ResetButton() {
  const disordered = useDisordered()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'KeyR' && !e.repeat && !e.metaKey && !e.ctrlKey && !isTyping(e)) looseStore.reset()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  if (!disordered) return null

  return (
    <button
      type="button"
      className="reset-button"
      // blur: que un Enter posterior no vuelva a pulsar el boton.
      onClick={(e) => {
        e.currentTarget.blur()
        looseStore.reset()
      }}
    >
      <kbd>R</kbd> Reordenar
    </button>
  )
}
