import './SceneFade.css'

// Capa negra que cubre la pantalla durante el cambio de escena.
export function SceneFade({ active, durationMs }: { active: boolean; durationMs: number }) {
  return <div className="scene-fade" data-active={active} style={{ transitionDuration: `${durationMs}ms` }} />
}
