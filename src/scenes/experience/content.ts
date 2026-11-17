import type { ItemName } from '../../models'

// HU-10: experiencia laboral de la sala Experiencia (fuente:
// docs/CV_Gustavo_Arango_pdf.pdf, texto tal cual). Una entrada = una peana.
// Para agregar una experiencia, agrega una entrada.
export type Experience = {
  role: string
  company: string
  period: string // fecha | lugar
  bullets: string[]
  stack: string[]
  item: ItemName // objeto que flota sobre su peana (models/item.ts)
}

export const EXPERIENCE: Experience[] = [
  {
    role: 'Desarrollador de Software Fullstack',
    company: 'DOCFAV',
    period: 'Enero, 2023 – Mayo, 2026 | Vizcaya, España (En remoto)',
    bullets: [
      'Eficiencia y Entrega Continua: Aceleré los tiempos de entrega y construcción de software mediante la adopción e integración de herramientas de asistencia basada en IA (Claude Code), optimizando la escritura de código y pruebas.',
      'Autonomía y Gestión: Lideré el ciclo completo de desarrollo de nuevas funcionalidades críticas, traduciendo requerimientos básicos de negocio en soluciones técnicas estables en coordinación directa con la dirección del proyecto.',
      'Optimización Backend: Incrementé la eficiencia de la aplicación a través de la reestructuración de consultas complejas en la base de datos y lógica en PHP, reduciendo significativamente los tiempos de respuesta del servidor.',
      'Modernización y UX: Refactoricé componentes heredados en AngularJS y diseñé flujos de navegación optimizados en el frontend, reduciendo pasos operativos y mejorando la retención del usuario final.',
    ],
    stack: ['JavaScript', 'PHP', 'AngularJS', 'PHP Puro', 'SQL', 'Claude Code'],
    item: 'wand', // la varita: IA aplicada al desarrollo
  },
  {
    role: 'Ingeniero de Desarrollo / Fullstack',
    company: 'PACIFIC HEALTH SOLUTIONS',
    period: 'Febrero, 2020 – Marzo, 2023 | Cali, Colombia',
    bullets: [
      'Optimización y Calidad de Código: Reduje en un 50% la incidencia de errores (bugs) en producción mediante el rediseño y la refactorización de módulos críticos en el aplicativo principal, optimizando tanto el modelo de datos como la lógica del servidor.',
      'Eficiencia de Procesos: Diseñé e implementé nuevas funcionalidades en el sistema web de administración de servicios de salud, logrando una reducción superior al 30% en los tiempos de procesamiento de cara al usuario final.',
    ],
    stack: ['JavaScript', 'PHP', 'Python', 'React.js', 'Vue.js', 'Laravel', 'Symfony', 'SQL'],
    item: 'sword', // la espada: derrotar bugs
  },
]
