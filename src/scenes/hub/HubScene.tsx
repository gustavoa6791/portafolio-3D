import { DecorLayer, ModelRoom } from '../room'
import type { SceneProps } from '../types'
import { HUB_DECOR } from './decor'
import { HUB_DOORS } from './doors'
import { HUB_FLOOR } from './floor'
import { HubLights } from './HubLights'
import { HubTitle } from './HubTitle'
import { HUB_WALLS } from './walls'

export function HubScene({ onNavigate }: SceneProps) {
  return (
    <ModelRoom floor={HUB_FLOOR} walls={HUB_WALLS} doors={HUB_DOORS} onNavigate={onNavigate}>
      <HubLights />
      <HubTitle />
      <DecorLayer items={HUB_DECOR} />
    </ModelRoom>
  )
}
