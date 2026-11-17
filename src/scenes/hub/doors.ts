import type { DoorConfig } from '../room'
import { SECTIONS } from '../sections'
import type { SectionId } from '../sections'
import { SPAWNS } from '../spawns'

// Puerta que lleva a la sala de una seccion: su letrero y su destino. La
// posicion sale de donde este su nombre en la matriz de paredes (walls.ts).
const toSection = (section: SectionId): DoorConfig => ({
  ...SECTIONS[section],
  target: { scene: section, spawn: SPAWNS[section].fromHub },
})

export const HUB_DOORS: Record<string, DoorConfig> = {
  perf: toSection('profile'),
  estu: toSection('studies'),
  expe: toSection('experience'),
  habi: toSection('skills'),
  proy: toSection('projects'),
  cont: toSection('contact'),
}
