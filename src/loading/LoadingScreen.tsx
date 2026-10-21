import { useProgress } from '@react-three/drei'
import './LoadingScreen.css'

// Pantalla de carga sobre el canvas mientras llegan los modelos y arranca la
// fisica. `ready` lo avisa la escena cuando termino de montar; el porcentaje
// sale de los archivos que va descargando drei (modelos, texturas).
export function LoadingScreen({ ready }: { ready: boolean }) {
  const { progress } = useProgress()
  const percent = Math.round(progress)

  return (
    <div className="loading-screen" data-hidden={ready} aria-live="polite" aria-hidden={ready}>
      <p className="loading-screen__label">Cargando</p>
      <div className="loading-screen__track">
        <div className="loading-screen__bar" style={{ width: `${percent}%` }} />
      </div>
      <p className="loading-screen__percent">{percent}%</p>
    </div>
  )
}
