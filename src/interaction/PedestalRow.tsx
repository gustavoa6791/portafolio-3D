import type { ItemName, MatcapName } from '../models'
import { Interactable } from './Interactable'
import { Pedestal } from './Pedestal'
import { PEDESTAL_SIZE } from './pedestalSize'
import type { ModalContent } from './store'

export type PedestalEntry = {
  id: string
  item?: ItemName
  symbol?: string
  matcap?: MatcapName
  tooltip: { title: string; subtitle?: string }
  modal: ModalContent
}

// Fila de peanas interactivas, centrada en x = 0 y a lo largo de z. Una por
// entrada: Estudios, Experiencia... (agregar una entrada reacomoda la fila).
type PedestalRowProps = { entries: PedestalEntry[]; z?: number; spacing?: number; y?: number }

export function PedestalRow({ entries, z = -6, spacing = 8, y = 0 }: PedestalRowProps) {
  return (
    <>
      {entries.map((entry, i) => (
        <Interactable
          key={entry.id}
          position={[(i - (entries.length - 1) / 2) * spacing, y, z]}
          solid={PEDESTAL_SIZE}
          tooltip={entry.tooltip}
          modal={entry.modal}
        >
          <Pedestal item={entry.item} symbol={entry.symbol} matcap={entry.matcap} label={entry.tooltip.title} />
        </Interactable>
      ))}
    </>
  )
}
