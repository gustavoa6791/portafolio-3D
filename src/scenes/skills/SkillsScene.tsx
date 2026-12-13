import { PedestalRow } from '../../interaction'
import type { PedestalEntry } from '../../interaction'
import { DecorLayer, ModelRoom } from '../room'
import { exitToHub } from '../room/primitive/presets'
import type { SceneProps } from '../types'
import { Cells } from './Cells'
import { CELL_SPACING, PEDESTAL_Z } from './cellsSize'
import { SKILLS } from './content'
import { SKILLS_DECOR } from './decor'
import { SKILLS_FLOOR } from './floor'
import { SKILLS_WALLS } from './walls'

const DOORS = exitToHub('skills')

const ENTRIES: PedestalEntry[] = SKILLS.map((s) => ({
  id: s.category,
  item: s.item,
  matcap: s.matcap,
  tooltip: { title: s.category, subtitle: s.skills.join(' · ') },
  modal: { title: s.category, body: s.note, tags: s.skills },
}))

export function SkillsScene({ onNavigate }: SceneProps) {
  return (
    <ModelRoom floor={SKILLS_FLOOR} walls={SKILLS_WALLS} doors={DOORS} onNavigate={onNavigate}>
      <PedestalRow entries={ENTRIES} z={PEDESTAL_Z} spacing={CELL_SPACING} />
      <Cells />
      <DecorLayer items={SKILLS_DECOR} />
    </ModelRoom>
  )
}
