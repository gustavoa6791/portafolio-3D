import { AudioListener } from 'three'

const VOLUME = 0.8

// El "oido" de la escena: va montado en el personaje, asi los sonidos
// posicionales suenan mas fuerte al acercarse.
export const listener = new AudioListener()
listener.setMasterVolume(VOLUME)

let muted = false

// Los navegadores no dejan sonar nada hasta que el usuario toca algo.
const unlock = () => {
  if (listener.context.state === 'suspended') void listener.context.resume()
}
window.addEventListener('pointerdown', unlock)
window.addEventListener('keydown', (e) => {
  unlock()
  if (e.code !== 'KeyM' || e.repeat) return
  muted = !muted
  listener.setMasterVolume(muted ? 0 : VOLUME)
})
