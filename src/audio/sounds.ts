import { listener } from './listener'

// Sonidos generados por codigo (ruido filtrado): no hay archivos de audio.
function makeBuffer(seconds: number, fill: (data: Float32Array, rate: number) => void) {
  const { context } = listener
  const buffer = context.createBuffer(1, Math.floor(context.sampleRate * seconds), context.sampleRate)
  fill(buffer.getChannelData(0), context.sampleRate)
  return buffer
}

let crackle: AudioBuffer | undefined
// Fuego: un soplido grave continuo mas chasquidos cortos al azar.
export function getCrackle() {
  crackle ??= makeBuffer(4, (data, rate) => {
    let low = 0
    for (let i = 0; i < data.length; i++) {
      low += (Math.random() * 2 - 1 - low) * 0.04
      data[i] = low * 0.5
    }
    for (let pop = 0; pop < 45; pop++) {
      const length = Math.floor(rate * (0.003 + Math.random() * 0.012))
      const start = Math.floor(Math.random() * (data.length - length))
      const gain = 0.15 + Math.random() * 0.45
      for (let i = 0; i < length; i++) data[start + i] += (Math.random() * 2 - 1) * gain * (1 - i / length) ** 3
    }
  })
  return crackle
}

let step: AudioBuffer | undefined
// Paso: golpe sordo y corto.
export function getStep() {
  step ??= makeBuffer(0.14, (data) => {
    let low = 0
    for (let i = 0; i < data.length; i++) {
      low += (Math.random() * 2 - 1 - low) * 0.12
      data[i] = low * (1 - i / data.length) ** 4 * 2
    }
  })
  return step
}
