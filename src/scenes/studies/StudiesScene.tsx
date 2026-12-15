import { Suspense, lazy } from 'react'
import { PedestalRow } from '../../interaction'
import type { PedestalEntry } from '../../interaction'
import { DecorLayer, ModelRoom } from '../room'
import { exitToHub } from '../room/primitive/presets'
import { BOTTOM_DOOR_COLS } from '../spawns'
import type { SceneProps } from '../types'
import { STUDIES } from './content'
import { STUDIES_DECOR } from './decor'
import { STUDIES_FLOOR } from './floor'
import { STUDIES_WALLS } from './walls'

// El nucleo usa three/webgpu: se descarga solo al entrar.
const TslCore = lazy(() => import('../../tsl/TslCore'))

// Sala Estudios: salida por la fila sur, que no lleva muro (ver SouthExit).
const SOUTH_EXIT = { col: BOTTOM_DOOR_COLS.studies, ...exitToHub('studies').b }

// Una peana por estudio, adelantadas (z = -4.5) pa que los libros se vean bien
// desde la camara.
const PEDESTAL_Z = -4.5

const ENTRIES: PedestalEntry[] = STUDIES.map((s) => ({
  id: s.title,
  item: s.item,
  tooltip: { title: s.title, subtitle: s.institution },
  modal: { title: s.title, meta: [s.institution, s.date], body: s.detail, preview: { item: s.item } },
}))

export function StudiesScene({ onNavigate }: SceneProps) {
  return (
    <ModelRoom floor={STUDIES_FLOOR} walls={STUDIES_WALLS} doors={{}} southExit={SOUTH_EXIT} onNavigate={onNavigate}>
      <PedestalRow entries={ENTRIES} z={PEDESTAL_Z} />
      <DecorLayer items={STUDIES_DECOR} />
      <Suspense fallback={null}>
        <TslCore />
      </Suspense>
    </ModelRoom>
  )
}
