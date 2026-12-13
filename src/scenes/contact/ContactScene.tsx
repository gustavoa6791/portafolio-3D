import { Billboard, Text } from '@react-three/drei'
import { Interactable, PedestalRow } from '../../interaction'
import { Model, decor, items } from '../../models'
import { DecorLayer, ModelRoom } from '../room'
import { FLOOR_TOP } from '../room/shared/constants'
import { exitToHub } from '../room/primitive/presets'
import type { SceneProps } from '../types'
import { CONTACT_ENTRIES, MESSAGE_MODAL } from './content'
import { CONTACT_DECOR } from './decor'
import { CONTACT_FLOOR } from './floor'
import { CONTACT_WALLS } from './walls'

const DOORS = exitToHub('contact')

export function ContactScene({ onNavigate }: SceneProps) {
  return (
    <ModelRoom floor={CONTACT_FLOOR} walls={CONTACT_WALLS} doors={DOORS} onNavigate={onNavigate}>
      <PedestalRow entries={CONTACT_ENTRIES} z={-5} spacing={6} />

      {/* Escritorio del mensajero: abre el formulario (HU-22). */}
      <Interactable
        position={[0, 0, 3]}
        radius={3.2}
        solid={[4, 1.05, 2]}
        tooltip={{ title: 'Enviar un mensaje', subtitle: 'Escríbeme desde aquí' }}
        modal={MESSAGE_MODAL}
      >
        <Model src={decor.tableLong} rotation={[0, Math.PI / 2, 0]} />
        <Model src={items.spellbookOpen} position={[0, 1.2, 0]} scale={2} />
        <Billboard position={[0, 2.4, 0]}>
          <Text fontSize={0.45} color="#ffffff" outlineWidth={0.05} outlineColor="#000000">
            Escríbeme
          </Text>
        </Billboard>
      </Interactable>

      {/* Buzon propio (modelado en Blender): tambien abre el formulario. Va
          girado pa que se vea el sobre pintado en su costado. */}
      <Interactable
        position={[-6, 0, 2]}
        solid={[1.3, 2.8, 1.3]}
        tooltipHeight={4.4}
        tooltip={{ title: 'Buzón', subtitle: 'Déjame un mensaje' }}
        modal={MESSAGE_MODAL}
      >
        <Model src={decor.buzon} position={[0, FLOOR_TOP, 0]} rotation={[0, 0.5, 0]} scale={1.45} />
      </Interactable>

      <DecorLayer items={CONTACT_DECOR} />
    </ModelRoom>
  )
}
