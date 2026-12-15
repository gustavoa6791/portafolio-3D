import { useThree } from '@react-three/fiber'
import type { Material } from 'three'

// La sala Estudios se dibuja con WebGPURenderer, que no acepta shaders GLSL.
// Con esto cada pieza sabe en cual de los dos renderizadores esta.
export function useIsGpu() {
  return useThree((s) => 'isWebGPURenderer' in s.gl)
}

// Materiales TSL que reemplazan a los GLSL. Los llena tsl/renderer.ts al crear
// el renderizador (asi three/webgpu solo se descarga al entrar a la sala).
export const gpuMaterials: { flame?: Material } = {}
