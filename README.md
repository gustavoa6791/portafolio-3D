# Portafolio 3D

Portafolio interactivo: un Hub con una puerta por sección (Perfil, Estudios, Experiencia, Habilidades, Proyectos, Contacto). El personaje camina por el Hub y entra a cada sala por su puerta. Proyecto final de Web 3D.

**Stack:** React, TypeScript, Vite, Three.js (React Three Fiber + drei) y Rapier (físicas).

## Requisitos

- Node.js 20.19+ o 22.12+ (lo exige Vite 8) y npm.
- Un navegador reciente con WebGL (Chrome, Edge, Firefox, Safari o Brave).

## Uso

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # compilar a dist/
npm run lint
```

**Controles:** flechas para moverse, `S` para saltar, `E` o `Enter` para ver un detalle (o clic sobre el objeto), `H` para ver los helpers de luz y sombras, `M` para silenciar, `R` para rearmar en el Hub las letras del nombre y las pilas de barriles y cajas.

La sala **Estudios** se dibuja con WebGPU y TSL (WebGL2 si el navegador no tiene WebGPU). Ahí: `Q`/`W` bajan y suben la velocidad del núcleo (hasta 6), `Z`/`X` la deformación (hasta 2), `C` color, `V` vista libre con el mouse, `R` valores iniciales.

Las peanas de Estudios y Proyectos muestran objetos propios modelados en Blender, con textura pintada; Habilidades usa matcap. Al cambiar de sala el fundido espera a que la nueva esté lista, y la barra de carga solo aparece si tarda.

En Perfil, la Macintosh muestra una animación y, con `E` cerca, cambia entre ella y los videos de `src/video/`. Al abrir un detalle se ve el objeto 3D grande a un lado. En Habilidades, las baldosas con púas son sólidas y empujan al personaje.

## Estructura (`src/`)

| Carpeta | Contenido |
|---|---|
| `scenes/` | Hub y salas, registro de escenas y puntos de aparición |
| `scenes/room/` | Piezas de una sala: muros, puertas, mapa ASCII |
| `navigation/` | Cambio de escena con fundido |
| `player/` | Personaje controlable y cámara de seguimiento |
| `characters/` | Modelos, animaciones y selector de personaje |
| `models/` | Registro de modelos 3D (paredes, pisos) y el componente `Model` |
| `input/` | Teclado |
| `shaders/` | Shaders, separados en `glsl/` (agua y llama) y `tsl/` (llama y núcleo) |
| `tsl/` | Renderizador WebGPU y panel de la sala Estudios |
| `assets/Custom/` | Modelos propios hechos en Blender (fuentes en `blender/`) |
| `video/`, `docs/` | Videos de la pantalla de la Mac y mi hoja de vida (PDF) |

## Agregar una sala

1. Su id en `scenes/types.ts`.
2. Sus puntos de aparición en `scenes/spawns.ts`.
3. Su nombre y color en `scenes/sections.ts`.
4. Su componente en `scenes/registry.ts`.
