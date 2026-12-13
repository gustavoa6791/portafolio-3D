import type { Mesh, Object3D } from 'three'

// Los .glb cargan sin sombras: se activan malla por malla.
export function enableShadows(root: Object3D, { cast = true, receive = true } = {}) {
  root.traverse((o) => {
    if (!(o as Mesh).isMesh) return
    o.castShadow = cast
    o.receiveShadow = receive
  })
}
