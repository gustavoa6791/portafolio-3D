import { PedestalRow } from '../../interaction'
import type { PedestalEntry } from '../../interaction'
import { DecorLayer, ModelRoom } from '../room'
import { exitToHub } from '../room/primitive/presets'
import type { SceneProps } from '../types'
import { EXPERIENCE } from './content'
import { EXPERIENCE_DECOR } from './decor'
import { EXPERIENCE_FLOOR } from './floor'
import { EXPERIENCE_WALLS } from './walls'

// Sala Experiencia: la puerta de regreso `hub` esta en la pared derecha (walls.ts).
const DOORS = { hub: exitToHub('experience').b }

// Una peana por experiencia, al norte de la Z (z = -5.5).
const PEDESTAL_Z = -5.5

const ENTRIES: PedestalEntry[] = EXPERIENCE.map((e) => ({
  id: `${e.company}-${e.role}`,
  item: e.item,
  tooltip: { title: e.role, subtitle: e.company },
  modal: { title: e.role, meta: [e.company, e.period], bullets: e.bullets, tags: e.stack, preview: { item: e.item } },
}))

export function ExperienceScene({ onNavigate }: SceneProps) {
  return (
    <ModelRoom floor={EXPERIENCE_FLOOR} walls={EXPERIENCE_WALLS} doors={DOORS} onNavigate={onNavigate}>
      <PedestalRow entries={ENTRIES} z={PEDESTAL_Z} />
      <DecorLayer items={EXPERIENCE_DECOR} />
    </ModelRoom>
  )
}
