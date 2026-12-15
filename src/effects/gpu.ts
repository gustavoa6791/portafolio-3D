import { useThree } from '@react-three/fiber'
import type { Material } from 'three'

// Estudios usa WebGPU, que no entiende los shaders GLSL. Con esto cada pieza
// sabe en cual de los dos esta.
export function useIsGpu() {
  return useThree((s) => 'isWebGPURenderer' in s.gl)
}

// Las versiones TSL de los materiales. Se llenan al entrar a la sala, asi lo de
// WebGPU no se descarga antes.
export const gpuMaterials: { flame?: Material } = {}
