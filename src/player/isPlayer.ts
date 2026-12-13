// Nombre del cuerpo rigido del personaje. Los sensores (puertas, peanas) lo
// miran pa no activarse con un barril u otro objeto suelto.
export const PLAYER_NAME = 'player'

export function isPlayer({ other }: { other: { rigidBodyObject?: { name: string } } }) {
  return other.rigidBodyObject?.name === PLAYER_NAME
}
