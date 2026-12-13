import { Suspense, lazy, useEffect } from 'react'
import { ContactForm } from './ContactForm'
import { interaction, useDetailModal } from './store'
import './interaction.css'

// Se descarga solo al abrirla: WebGPU y TSL pesan y no hacen falta pa caminar.
const TslDemo = lazy(() => import('../tsl/TslDemo'))

// Modal de detalle (03b, 04b, 06b...). Se cierra con Esc, con la X o
// haciendo clic fuera. Mientras esta abierto, App bloquea el movimiento.
export function DetailModal() {
  const content = useDetailModal()

  useEffect(() => {
    if (!content) return
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Escape') interaction.close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [content])

  if (!content) return null

  return (
    <div className="modal-backdrop" onClick={interaction.close}>
      <div className={content.demo ? 'modal modal-wide' : 'modal'} role="dialog" aria-modal="true" aria-label={content.title} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={interaction.close} aria-label="Cerrar" autoFocus>
          ✕
        </button>
        <h2 className="modal-title">{content.title}</h2>
        {content.meta?.map((line) => (
          <p key={line} className="modal-meta">
            {line}
          </p>
        ))}
        {content.body && <p className="modal-body">{content.body}</p>}
        {content.bullets && (
          <ul className="modal-list">
            {content.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}
        {content.tags && (
          <ul className="modal-tags">
            {content.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
        {content.links && (
          <div className="modal-links">
            {content.links.map((link) => (
              // Solo las paginas web abren pestaña aparte (mailto y descarga no).
              <a key={link.href} href={link.href} download={link.download} target={link.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                {link.label} {link.download ? '↓' : '↗'}
              </a>
            ))}
          </div>
        )}
        {content.form && <ContactForm to={content.form.to} />}
        {content.demo === 'tsl' && (
          <Suspense fallback={<p className="modal-meta">Cargando demo…</p>}>
            <TslDemo />
          </Suspense>
        )}
      </div>
    </div>
  )
}
