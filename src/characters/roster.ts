import { Barbarian, Knight, Mage, Ranger, Rogue, RogueHooded } from './characters'
import barbarianImg from '../assets/Characters/previews/barbarian.png'
import knightImg from '../assets/Characters/previews/knight.png'
import mageImg from '../assets/Characters/previews/mage.png'
import rangerImg from '../assets/Characters/previews/ranger.png'
import rogueImg from '../assets/Characters/previews/rogue.png'
import rogueHoodedImg from '../assets/Characters/previews/rogueHooded.png'

// Los que salen en el selector. Pa agregar otro: su linea aqui y su foto en
// assets/Characters/previews/.
export const ROSTER = [
  { id: 'rogueHooded', name: 'Encapuchado', image: rogueHoodedImg, Character: RogueHooded },
  { id: 'rogue', name: 'Rebelde', image: rogueImg, Character: Rogue },
  { id: 'knight', name: 'Caballero', image: knightImg, Character: Knight },
  { id: 'barbarian', name: 'Bárbaro', image: barbarianImg, Character: Barbarian },
  { id: 'mage', name: 'Mago', image: mageImg, Character: Mage },
  { id: 'ranger', name: 'Explorador', image: rangerImg, Character: Ranger },
]
