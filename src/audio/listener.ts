import { AudioListener } from 'three'
import { isTyping } from '../input/isTyping'

const VOLUME = 0.8

// El "oido" del juego va en el personaje, por eso todo suena mas duro de cerca.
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
  if (e.code !== 'KeyM' || e.repeat || isTyping(e)) return
  muted = !muted
  listener.setMasterVolume(muted ? 0 : VOLUME)
})
