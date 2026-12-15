import { WebGPURenderer } from 'three/webgpu'
import { gpuMaterials } from '../effects/gpu'
import { createFlameMaterial } from './flame'
import { tslStore } from './store'

// Renderizador de la sala Estudios. Si el navegador no tiene WebGPU, three usa
// WebGL2 con el mismo codigo TSL.
export async function createRenderer(canvas: HTMLCanvasElement) {
  gpuMaterials.flame ??= createFlameMaterial()
  const renderer = new WebGPURenderer({ canvas, antialias: true })
  await renderer.init()
  tslStore.set({ backend: 'isWebGPUBackend' in renderer.backend ? 'WebGPU' : 'WebGL 2' })
  return renderer
}
