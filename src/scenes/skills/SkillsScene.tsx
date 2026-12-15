import { CuboidCollider, RigidBody } from '@react-three/rapier'
import { PedestalRow } from '../../interaction'
import { isPlayer } from '../../player/isPlayer'
import { knockPlayer } from '../../player'
import { FLOOR_GRID_UNIT, compileFloorGrid } from '../../models'
import type { PedestalEntry } from '../../interaction'
import { DecorLayer, ModelRoom } from '../room'
import { parseFloor } from '../room/model/floor/parseFloor'
import { exitToHub } from '../room/primitive/presets'
import { ROOM_COLS, ROOM_ROWS } from '../room/shared/constants'
import type { SceneProps } from '../types'
import { Cells } from './Cells'
import { CELL_SPACING, PEDESTAL_Z } from './cellsSize'
import { SKILLS } from './content'
import { SKILLS_DECOR } from './decor'
import { SKILLS_FLOOR } from './floor'
import { SKILLS_WALLS } from './walls'

const DOORS = exitToHub('skills')

// Las puas del piso no se pueden pisar y empujan al personaje: un bloque invisible por cada losa `stoneSmallSpikes`
// del mapa (floor.ts). Salen del mapa, asi que siguen a las losas si las mueves.
const HALF_W = (ROOM_COLS * FLOOR_GRID_UNIT) / 2
const HALF_D = (ROOM_ROWS * FLOOR_GRID_UNIT) / 2
const SPIKES = compileFloorGrid(parseFloor(SKILLS_FLOOR))
  .filter((p) => p.model === 'stoneSmallSpikes')
  .map((p) => ({ x: p.x - HALF_W, z: p.z - HALF_D }))

const ENTRIES: PedestalEntry[] = SKILLS.map((s) => ({
  id: s.category,
  item: s.item,
  matcap: s.matcap,
  tooltip: { title: s.category, subtitle: s.skills.join(' · ') },
  modal: { title: s.category, body: s.note, tags: s.skills, preview: { item: s.item, matcap: s.matcap } },
}))

export function SkillsScene({ onNavigate }: SceneProps) {
  return (
    <ModelRoom floor={SKILLS_FLOOR} walls={SKILLS_WALLS} doors={DOORS} onNavigate={onNavigate}>
      <PedestalRow entries={ENTRIES} z={PEDESTAL_Z} spacing={CELL_SPACING} />
      <Cells />
      <RigidBody type="fixed" colliders={false}>
        {SPIKES.map(({ x, z }) => (
          <CuboidCollider key={`${x}-${z}`} args={[FLOOR_GRID_UNIT / 2, 2, FLOOR_GRID_UNIT / 2]} position={[x, 2, z]} friction={0} />
        ))}
        {/* Un poco mas grande que la losa: al rozar las puas, el personaje sale rebotado. */}
        {SPIKES.map(({ x, z }) => (
          <CuboidCollider
            key={`hit-${x}-${z}`}
            sensor
            args={[FLOOR_GRID_UNIT / 2 + 0.3, 2, FLOOR_GRID_UNIT / 2 + 0.3]}
            position={[x, 2, z]}
            onIntersectionEnter={(e) => {
              if (!isPlayer(e)) return
              const p = e.other.rigidBody?.translation()
              if (!p) return
              // Lo empuja hacia afuera por el lado por donde llego.
              const dx = p.x - x
              const dz = p.z - z
              if (Math.abs(dx) > Math.abs(dz)) knockPlayer(Math.sign(dx), 0)
              else knockPlayer(0, Math.sign(dz))
            }}
          />
        ))}
      </RigidBody>
      <DecorLayer items={SKILLS_DECOR} />
    </ModelRoom>
  )
}
