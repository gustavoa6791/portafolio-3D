import type { ItemName, MatcapName } from '../../models'

// HU-16: proyectos de la sala Proyectos. Una entrada = una peana en el balcon.
export type Project = {
  title: string
  summary: string
  tags: string[]
  links?: { label: string; href: string }[]
  item: ItemName
  matcap: MatcapName
}

export const PROJECTS: Project[] = [
  {
    title: 'Portafolio 3D',
    summary: 'Portafolio interactivo: un hub con una puerta por sección y un personaje que recorre las salas.',
    tags: ['React', 'TypeScript', 'Three.js', 'React Three Fiber', 'Rapier', 'GLSL'],
    item: 'spellbookOpen',
    matcap: 'gold',
  },
  {
    title: 'Skedloo',
    summary: 'Plataforma web de agenda y gestión de citas para negocios de servicios como salones de belleza, consultorios y spas. Incluye calendario por sede y profesional, historial de clientes, avisos y recordatorios por correo, punto de venta y facturación.',
    tags: ['Agenda', 'Recordatorios', 'Punto de venta', 'Facturación'],
    links: [{ label: 'Visitar sitio', href: 'https://skedloo.com/' }],
    item: 'spellbookOpen',
    matcap: 'silver',
  },
  {
    title: 'ARIA Flores',
    summary: 'Sitio web de una marca de arreglos de flores secas hechos a mano. Incluye destacados en la portada, catálogo filtrable por arreglos con jarrón o ramos, página de detalle por producto y pedido por WhatsApp con el mensaje ya preparado.',
    tags: ['Sitio web', 'Catálogo', 'Pedidos por WhatsApp'],
    links: [{ label: 'Visitar sitio', href: 'https://www.aria-flowers.com/' }],
    item: 'spellbookOpen',
    matcap: 'emerald',
  },
  {
    title: 'Incolballet',
    summary: 'Sitio web para el Instituto Colombiano de Ballet Clásico, en español e inglés. Presenta la temporada 2026, cinco obras del repertorio con su sinopsis y la compañía, con una iluminación que sigue el cursor o el desplazamiento en móviles.',
    tags: ['Sitio web', 'Bilingüe', 'Diseño adaptable'],
    links: [{ label: 'Visitar sitio', href: 'https://incolballet-portafolio.vercel.app/' }],
    item: 'spellbookOpen',
    matcap: 'ruby',
  },
]
