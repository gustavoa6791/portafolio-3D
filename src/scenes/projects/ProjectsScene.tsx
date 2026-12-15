import { PedestalRow } from '../../interaction'
import type { PedestalEntry } from '../../interaction'
import { DecorLayer, ModelRoom } from '../room'
import { exitToHub } from '../room/primitive/presets'
import type { SceneProps } from '../types'
import { Balcony } from './Balcony'
import { HEIGHT } from './balconySize'
import { PROJECTS } from './content'
import { PROJECTS_DECOR } from './decor'
import { PROJECTS_FLOOR } from './floor'
import { PROJECTS_WALLS } from './walls'

const DOORS = exitToHub('projects')

const ENTRIES: PedestalEntry[] = PROJECTS.map((p, i) => ({
  id: `${p.title}-${i}`,
  item: p.item,
  matcap: p.matcap,
  tooltip: { title: p.title },
  modal: { title: p.title, body: p.summary, tags: p.tags, links: p.links, preview: { item: p.item, matcap: p.matcap } },
}))

// Sala Proyectos: las peanas estan arriba, en el balcon.
export function ProjectsScene({ onNavigate }: SceneProps) {
  return (
    <ModelRoom floor={PROJECTS_FLOOR} walls={PROJECTS_WALLS} doors={DOORS} onNavigate={onNavigate}>
      <Balcony />
      <PedestalRow entries={ENTRIES} y={HEIGHT} z={-7} spacing={6.4} />
      <DecorLayer items={PROJECTS_DECOR} />
    </ModelRoom>
  )
}
