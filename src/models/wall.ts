// Modelos de pared. Para agregar uno: copia el .glb a assets/Walls/, impórtalo
// aqui y ponlo en `walls` con el nombre que quieras (ese nombre es el que se
// escribe en la matriz de paredes; habilitalo como tramo o esquina en
// scenes/room/model/walls/pieces.ts). `WallName` se actualiza solo.
import wall from '../assets/Walls/wall.glb'
import wallTsplit from '../assets/Walls/wall_Tsplit.glb'
import wallTsplitSloped from '../assets/Walls/wall_Tsplit_sloped.glb'
import wallArched from '../assets/Walls/wall_arched.glb'
import wallArchedwindowGated from '../assets/Walls/wall_archedwindow_gated.glb'
import wallArchedwindowGatedScaffold from '../assets/Walls/wall_archedwindow_gated_scaffold.glb'
import wallArchedwindowOpen from '../assets/Walls/wall_archedwindow_open.glb'
import wallBroken from '../assets/Walls/wall_broken.glb'
import wallCorner from '../assets/Walls/wall_corner.glb'
import wallCornerGated from '../assets/Walls/wall_corner_gated.glb'
import wallCornerScaffold from '../assets/Walls/wall_corner_scaffold.glb'
import wallCornerSmall from '../assets/Walls/wall_corner_small.glb'
import wallCracked from '../assets/Walls/wall_cracked.glb'
import wallCrossing from '../assets/Walls/wall_crossing.glb'
import wallDoorway from '../assets/Walls/wall_doorway.glb'
import wallDoorwayTsplit from '../assets/Walls/wall_doorway_Tsplit.glb'
import wallDoorwayScaffold from '../assets/Walls/wall_doorway_scaffold.glb'
import wallDoorwaySides from '../assets/Walls/wall_doorway_sides.glb'
import wallEndcap from '../assets/Walls/wall_endcap.glb'
import wallGated from '../assets/Walls/wall_gated.glb'
import wallHalf from '../assets/Walls/wall_half.glb'
import wallHalfEndcap from '../assets/Walls/wall_half_endcap.glb'
import wallHalfEndcapSloped from '../assets/Walls/wall_half_endcap_sloped.glb'
import wallOpenScaffold from '../assets/Walls/wall_open_scaffold.glb'
import wallPillar from '../assets/Walls/wall_pillar.glb'
import wallScaffold from '../assets/Walls/wall_scaffold.glb'
import wallShelves from '../assets/Walls/wall_shelves.glb'
import wallSloped from '../assets/Walls/wall_sloped.glb'
import wallWindowClosed from '../assets/Walls/wall_window_closed.glb'
import wallWindowClosedScaffold from '../assets/Walls/wall_window_closed_scaffold.glb'
import wallWindowOpen from '../assets/Walls/wall_window_open.glb'
import wallWindowOpenScaffold from '../assets/Walls/wall_window_open_scaffold.glb'

export const walls = {
  wall,
  wallTsplit,
  wallTsplitSloped,
  wallArched,
  wallArchedwindowGated,
  wallArchedwindowGatedScaffold,
  wallArchedwindowOpen,
  wallBroken,
  wallCorner,
  wallCornerGated,
  wallCornerScaffold,
  wallCornerSmall,
  wallCracked,
  wallCrossing,
  wallDoorway,
  wallDoorwayTsplit,
  wallDoorwayScaffold,
  wallDoorwaySides,
  wallEndcap,
  wallGated,
  wallHalf,
  wallHalfEndcap,
  wallHalfEndcapSloped,
  wallOpenScaffold,
  wallPillar,
  wallScaffold,
  wallShelves,
  wallSloped,
  wallWindowClosed,
  wallWindowClosedScaffold,
  wallWindowOpen,
  wallWindowOpenScaffold,
}

export type WallName = keyof typeof walls
