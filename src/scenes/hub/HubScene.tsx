import { DecorLayer, ModelRoom } from '../room'
import type { SceneProps } from '../types'
import { HUB_DECOR } from './decor'
import { HUB_DOORS } from './doors'
import { HUB_FLOOR } from './floor'
import { HUB_WALLS } from './walls'

export function HubScene({ onNavigate }: SceneProps) {
  return (
    <ModelRoom floor={HUB_FLOOR} walls={HUB_WALLS} doors={HUB_DOORS} onNavigate={onNavigate}>
      <DecorLayer items={HUB_DECOR} />
    </ModelRoom>
  )
}
