import { Html, useCursor } from '@react-three/drei'
import { CuboidCollider, RigidBody } from '@react-three/rapier'
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { Vec3 } from '../types'
import { interaction } from './store'
import type { ModalContent } from './store'
import './interaction.css'
import { isPlayer } from '../player/isPlayer'

type InteractableProps = {
  position: Vec3
  // Lo que se ve al acercarse.
  tooltip: { title: string; subtitle?: string }
  // Lo que se abre al interactuar (E, Enter o clic).
  modal: ModalContent
  // Distancia (en el piso) a la que se activa.
  radius?: number
  // Caja pa que no se atraviese [ancho, alto, fondo]. Sin ella se pasa derecho.
  solid?: Vec3
  // Altura del tooltip sobre el piso.
  tooltipHeight?: number
  // Aro del piso: radio y desplazamiento en X, pa rodear algo mas ancho.
  ring?: { radius: number; x?: number }
  children: ReactNode
}

const RING_RADIUS = 1.7

// Lo que se puede tocar: al acercarse sale el aro y el letrero, y con E o Enter se
// abre el detalle. Con el mouse es pasar por encima y clic. Sirve pa todas las
// salas.
export function Interactable({
  position,
  tooltip,
  modal,
  radius = 2.4,
  solid,
  tooltipHeight = 3.2,
  ring = { radius: RING_RADIUS },
  children,
}: InteractableProps) {
  const [near, setNear] = useState(false)
  const [hovered, setHovered] = useState(false)
  const active = near || hovered
  useCursor(hovered)

  useEffect(() => {
    if (!near) return
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat || interaction.isOpen()) return
      if (e.code === 'KeyE' || e.code === 'Enter') interaction.open(modal)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [near, modal])

  return (
    <RigidBody type="fixed" colliders={false} position={position} friction={0}>
      {solid && <CuboidCollider args={[solid[0] / 2, solid[1] / 2, solid[2] / 2]} position={[0, solid[1] / 2, 0]} friction={0} />}
      {/* Solo el jugador es un cuerpo dinamico: cualquier interseccion es el. */}
      <CuboidCollider
        sensor
        args={[radius, 2, radius]}
        position={[0, 1.5, 0]}
        onIntersectionEnter={(e) => isPlayer(e) && setNear(true)}
        onIntersectionExit={(e) => isPlayer(e) && setNear(false)}
      />
      <group
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
        }}
        onPointerOut={() => setHovered(false)}
        onClick={(e) => {
          e.stopPropagation()
          interaction.open(modal)
        }}
      >
        {children}
      </group>
      {active && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[ring.x ?? 0, 0.07, 0]}>
          <ringGeometry args={[ring.radius - 0.12, ring.radius, 64]} />
          <meshBasicMaterial color="#9fb3ff" transparent opacity={0.85} />
        </mesh>
      )}
      {active && (
        <Html position={[0, tooltipHeight, 0]} center zIndexRange={[10, 0]} style={{ pointerEvents: 'none' }}>
          <div className="tooltip">
            <p className="tooltip-title">{tooltip.title}</p>
            {tooltip.subtitle && <p className="tooltip-sub">{tooltip.subtitle}</p>}
            <p className="tooltip-hint">
              <kbd>E</kbd> o clic: ver detalle
            </p>
          </div>
        </Html>
      )}
    </RigidBody>
  )
}
