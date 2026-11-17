import type { WallName } from '../../../../models'

// Que nombres de models/wall.ts pueden ir en la matriz de paredes. Solo valen
// piezas que calcen con el colisionador fijo; las demas (wallTsplit,
// wallCrossing, wallHalf...) no. Pa habilitar una pieza nueva, agregala aca.
// La cara con detalle tiene que mirar a +z (hacia adentro de la sala).

// Tramo: 4 de largo, ~1 de grosor, centrado en su eje.
export const SEGMENT_NAMES = [
  'wall',
  'wallCracked',
  'wallBroken',
  'wallSloped',
  'wallArched',
  'wallWindowOpen',
  'wallWindowClosed',
  'wallArchedwindowOpen',
  'wallArchedwindowGated',
  'wallGated',
  'wallScaffold',
  'wallOpenScaffold',
  'wallWindowOpenScaffold',
  'wallWindowClosedScaffold',
  'wallArchedwindowGatedScaffold',
  'wallShelves',
  'wallPillar',
] as const satisfies readonly WallName[]

// Esquina: brazos de 2 desde el poste, hacia -x y +z locales.
export const CORNER_NAMES = ['wallCorner', 'wallCornerGated', 'wallCornerScaffold'] as const satisfies readonly WallName[]

export type SegmentName = (typeof SEGMENT_NAMES)[number]
export type CornerName = (typeof CORNER_NAMES)[number]

export const isSegmentName = (name: string): name is SegmentName => (SEGMENT_NAMES as readonly string[]).includes(name)
export const isCornerName = (name: string): name is CornerName => (CORNER_NAMES as readonly string[]).includes(name)
