import { useProgress } from '@react-three/drei'
import './LoadingScreen.css'

// Pantalla de carga mientras llegan los modelos y arranca la fisica. `ready`
// avisa cuando la escena esta lista. Al cambiar de sala (`firstLoad` falso) solo
// aparece si tarda, pa no parpadear en las salas que ya estaban cargadas.
export function LoadingScreen({ ready, firstLoad }: { ready: boolean; firstLoad: boolean }) {
  const { progress } = useProgress()
  const percent = Math.round(progress)

  return (
    <div className="loading-screen" data-hidden={ready} data-late={!firstLoad} aria-live="polite" aria-hidden={ready}>
      <p className="loading-screen__label">Cargando</p>
      <div className="loading-screen__track">
        <div className="loading-screen__bar" style={{ width: `${percent}%` }} />
      </div>
      <p className="loading-screen__percent">{percent}%</p>
    </div>
  )
}
