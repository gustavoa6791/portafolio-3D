import type { PedestalEntry } from '../../interaction'
import type { ModalContent } from '../../interaction'
import cvUrl from '../../docs/cv-gustavo-arango.pdf' // mi hoja de vida (src/docs)

// Datos de contacto (HU-20 a HU-22, sacados del CV). El telefono no va porque la
// pagina es publica.
const EMAIL = 'gustavo.arango6791@gmail.com'
const CV_FILE = 'cv-gustavo-arango.pdf' // nombre con el que se descarga

export const CONTACT_ENTRIES: PedestalEntry[] = [
  {
    id: 'email',
    symbol: '@',
    matcap: 'gold',
    tooltip: { title: 'Correo', subtitle: EMAIL },
    modal: { preview: { symbol: '@', matcap: 'gold' }, title: 'Correo', body: EMAIL, links: [{ label: 'Escribir un correo', href: `mailto:${EMAIL}` }] },
  },
  {
    id: 'linkedin',
    symbol: 'in',
    matcap: 'sapphire',
    tooltip: { title: 'LinkedIn', subtitle: 'in/gustavo-arango-dev' },
    modal: {
      preview: { symbol: 'in', matcap: 'sapphire' },
      title: 'LinkedIn',
      body: 'linkedin.com/in/gustavo-arango-dev',
      links: [{ label: 'Abrir perfil', href: 'https://www.linkedin.com/in/gustavo-arango-dev' }],
    },
  },
  {
    id: 'github',
    symbol: '</>',
    matcap: 'silver',
    tooltip: { title: 'GitHub', subtitle: 'gustavoa6791' },
    modal: {
      preview: { symbol: '</>', matcap: 'silver' },
      title: 'GitHub',
      body: 'github.com/gustavoa6791',
      links: [
        { label: 'Ver repositorios', href: 'https://github.com/gustavoa6791' },
        { label: 'gustavoarango.dev', href: 'https://gustavoarango.dev' },
      ],
    },
  },
  {
    id: 'cv',
    symbol: 'CV',
    matcap: 'ruby',
    tooltip: { title: 'Descargar CV', subtitle: 'PDF' },
    modal: {
      preview: { symbol: 'CV', matcap: 'ruby' },
      title: 'Hoja de vida',
      body: 'Experiencia, estudios y habilidades en un PDF.',
      links: [{ label: 'Descargar CV (PDF)', href: cvUrl, download: CV_FILE }],
    },
  },
]

export const MESSAGE_MODAL: ModalContent = {
  preview: { decor: 'buzon' },
  title: 'Enviar un mensaje',
  meta: ['Se abre tu app de correo con el mensaje listo.'],
  form: { to: EMAIL },
}
