import { Mage } from '../../characters'
import { Interactable, PEDESTAL_SIZE, PedestalBase } from '../../interaction'
import { DecorLayer, ModelRoom } from '../room'
import { exitToHub } from '../room/primitive/presets'
import { BOTTOM_DOOR_COLS } from '../spawns'
import type { SceneProps } from '../types'
import { PROFILE } from './content'
import { PROFILE_DECOR } from './decor'
import { PROFILE_FLOOR } from './floor'
import { ProfileScroll } from './ProfileScroll'
import { RetroComputer } from './RetroComputer'
import { HALF_EXTENT } from './scrollSize'
import { PROFILE_WALLS } from './walls'

// Sala Perfil: salida por la fila sur, que no lleva muro (ver SouthExit).
const SOUTH_EXIT = { col: BOTTOM_DOOR_COLS.profile, ...exitToHub('profile').b }

// El avatar (un Mage) va en una peana a la izquierda y el pergamino centrado a su
// lado, un poco mas grande. Van al fondo pa que el pergamino quepa en pantalla.
const ROW_Z = -5.5
const SCROLL_POSITION: [number, number, number] = [0, 0, ROW_Z] // centro de su base
const AVATAR_POSITION: [number, number, number] = [-(HALF_EXTENT + 0.4 + 0.85), 0, ROW_Z]
const PEDESTAL_TOP = PEDESTAL_SIZE[1] + 0.1

export function ProfileScene({ onNavigate }: SceneProps) {
  return (
    <ModelRoom floor={PROFILE_FLOOR} walls={PROFILE_WALLS} doors={{}} southExit={SOUTH_EXIT} onNavigate={onNavigate}>
      <Interactable
        position={AVATAR_POSITION}
        solid={PEDESTAL_SIZE}
        tooltipHeight={0.6}
        tooltip={{ title: 'Sobre mí', subtitle: PROFILE.name }}
        modal={{ title: PROFILE.name, meta: [PROFILE.headline, PROFILE.location], body: PROFILE.fullBio }}
      >
        <PedestalBase />
        {/* El grupo exterior fija la altura y el giro: Character reescribe su propio position.y en cada frame. */}
        <group position={[0, PEDESTAL_TOP, 0]} rotation={[0, 0.3, 0]}>
          <Mage />
        </group>
      </Interactable>
      <ProfileScroll position={SCROLL_POSITION} />
      {/* Macintosh grande en el piso, arriba de la mesa del rincon de lectura (decor.ts). */}
      <RetroComputer position={[9.6, 0, -1.4]} rotation={[0, 5.5, 0]} scale={15} />
      <DecorLayer items={PROFILE_DECOR} />
    </ModelRoom>
  )
}
