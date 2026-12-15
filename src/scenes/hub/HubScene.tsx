import { DecorLayer, ModelRoom } from '../room'
import type { SceneProps } from '../types'
import { HUB_DECOR } from './decor'
import { HUB_DOORS } from './doors'
import { HUB_FLOOR } from './floor'
import { HubLights } from './HubLights'
import { HubTitle } from './HubTitle'
import { HUB_WALLS } from './walls'
import { Pushables } from '../../physics/Pushables'
import type { Pile } from '../../physics/Pushables'

// Pilas sueltas al sur, a los lados del camino de entrada.
const PILES: Pile[] = [
  { kind: 'barrelSmall', x: -8.5, z: 6.8 },
  { kind: 'boxSmall', x: 8.5, z: 6.8 },
]

export function HubScene({ onNavigate }: SceneProps) {
  return (
    <ModelRoom floor={HUB_FLOOR} walls={HUB_WALLS} doors={HUB_DOORS} onNavigate={onNavigate}>
      <HubLights />
      <HubTitle />
      <Pushables piles={PILES} />
      <DecorLayer items={HUB_DECOR} />
    </ModelRoom>
  )
}
