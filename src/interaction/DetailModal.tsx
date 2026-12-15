import { lazy, Suspense, useEffect } from 'react'
import { ContactForm } from './ContactForm'
import { interaction, useDetailModal } from './store'
import './interaction.css'

// El visor 3D se descarga solo cuando se abre una ventana con modelo.
const ModelPreview = lazy(() => import('./ModelPreview'))

// La ventana de detalle. Se cierra con Esc, la X o clic afuera. Mientras esta
// abierta el personaje no se mueve.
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
      <div className={`modal${content.preview ? ' modal--wide' : ''}`} role="dialog" aria-modal="true" aria-label={content.title} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={interaction.close} aria-label="Cerrar" autoFocus>
          ✕
        </button>
        {content.preview && (
          <div className="modal-preview">
            <Suspense fallback={null}>
              <ModelPreview {...content.preview} />
            </Suspense>
          </div>
        )}
        <div className="modal-main">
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
        </div>
      </div>
    </div>
  )
}
