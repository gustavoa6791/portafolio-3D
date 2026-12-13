import type { PedestalEntry } from '../../interaction'
import type { ModalContent } from '../../interaction'

// HU-20 a HU-22 (fuente: docs/CV_Gustavo_Arango_pdf.pdf). El telefono no va:
// el sitio es publico y quedaria indexado.
const EMAIL = 'gustavo.arango6791@gmail.com'
const CV_FILE = 'cv-gustavo-arango.pdf'

export const CONTACT_ENTRIES: PedestalEntry[] = [
  {
    id: 'email',
    symbol: '@',
    matcap: 'gold',
    tooltip: { title: 'Correo', subtitle: EMAIL },
    modal: { title: 'Correo', body: EMAIL, links: [{ label: 'Escribir un correo', href: `mailto:${EMAIL}` }] },
  },
  {
    id: 'linkedin',
    symbol: 'in',
    matcap: 'sapphire',
    tooltip: { title: 'LinkedIn', subtitle: 'in/gustavo-arango-dev' },
    modal: {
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
      title: 'Hoja de vida',
      body: 'Experiencia, estudios y habilidades en un PDF.',
      links: [{ label: 'Descargar CV (PDF)', href: `${import.meta.env.BASE_URL}${CV_FILE}`, download: CV_FILE }],
    },
  },
]

export const MESSAGE_MODAL: ModalContent = {
  title: 'Enviar un mensaje',
  meta: ['Se abre tu app de correo con el mensaje listo.'],
  form: { to: EMAIL },
}
