// Nombre del personaje en la fisica, pa que un barril no active puertas ni peanas.
export const PLAYER_NAME = 'player'

export function isPlayer({ other }: { other: { rigidBodyObject?: { name: string } } }) {
  return other.rigidBodyObject?.name === PLAYER_NAME
}
