import { Interactable, PEDESTAL_SIZE, Pedestal } from '../../interaction'
import type { ModalContent } from '../../interaction'
import { DecorLayer, ModelRoom } from '../room'
import type { SceneProps } from '../types'
import { HUB_DECOR } from './decor'
import { HUB_DOORS } from './doors'
import { HUB_FLOOR } from './floor'
import { HubLights } from './HubLights'
import { HubTitle } from './HubTitle'
import { HUB_WALLS } from './walls'

const TSL_MODAL: ModalContent = {
  title: 'Laboratorio TSL',
  meta: ['Shaders escritos en TSL, dibujados con WebGPU.'],
  demo: 'tsl',
}

export function HubScene({ onNavigate }: SceneProps) {
  return (
    <ModelRoom floor={HUB_FLOOR} walls={HUB_WALLS} doors={HUB_DOORS} onNavigate={onNavigate}>
      <HubLights />
      <HubTitle />
      {/* Peana del laboratorio: abre la demo de WebGPU y TSL. */}
      <Interactable position={[9, 0, 0]} solid={PEDESTAL_SIZE} tooltip={{ title: 'Laboratorio TSL', subtitle: 'WebGPU en vivo' }} modal={TSL_MODAL}>
        <Pedestal symbol="TSL" matcap="sapphire" label="Laboratorio" />
      </Interactable>
      <DecorLayer items={HUB_DECOR} />
    </ModelRoom>
  )
}
