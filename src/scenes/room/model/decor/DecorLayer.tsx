import { Prop } from './Prop'
import type { DecorItem } from './types'

// Lista de objetos de decoracion de una sala (ver cada scenes/<sala>/decor.ts).
export function DecorLayer({ items }: { items: DecorItem[] }) {
  return (
    <>
      {items.map((item, i) => (
        <Prop key={`${item.name}-${i}`} item={item} />
      ))}
    </>
  )
}
