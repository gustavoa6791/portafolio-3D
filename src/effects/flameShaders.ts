// Shaders GLSL de la llama. El plano siempre mira a la camara (billboard) y la
// fase sale de su posicion en el mundo, pa que no parpadeen todas a la vez.

export const flameVertex = /* glsl */ `
  uniform float uTime;

  varying vec2 vUv;
  varying float vPhase;

  void main() {
    vUv = uv;

    // Centro y tamaño de la malla, sacados de su matriz de mundo.
    vec3 center = modelMatrix[3].xyz;
    vec2 size = vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz));
    vPhase = fract(sin(dot(center, vec3(12.9898, 78.233, 37.719))) * 43758.5453) * 20.0;

    float t = uTime + vPhase;
    float flicker = 1.0 + 0.10 * sin(t * 9.1) + 0.06 * sin(t * 17.3 + 1.7);

    vec2 offset = position.xy * size * vec2(2.0 - flicker, flicker);
    // La punta se mece y la base queda quieta.
    offset.x += sin(t * 5.3 + uv.y * 3.0) * 0.14 * size.x * uv.y * uv.y;

    // Billboard: se desplaza en espacio de camara.
    vec4 mv = viewMatrix * vec4(center, 1.0);
    mv.xy += offset;
    // La camara mira desde arriba: la punta del plano queda mas lejos y la
    // pared la recorta. Se acerca a la camara sobre su rayo de vision: en
    // pantalla se ve igual, solo cambia la profundidad.
    mv.xyz *= 1.0 - size.y / length((viewMatrix * vec4(center, 1.0)).xyz);
    gl_Position = projectionMatrix * mv;
  }
`

export const flameFragment = /* glsl */ `
  uniform float uTime;
  uniform vec3 uOuter;
  uniform vec3 uMiddle;
  uniform vec3 uCore;

  varying vec2 vUv;
  varying float vPhase;

  float random(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = random(i);
    float b = random(i + vec2(1.0, 0.0));
    float c = random(i + vec2(0.0, 1.0));
    float d = random(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    float t = uTime + vPhase;

    // Ruido que sube: restar el tiempo en y lo desplaza hacia arriba.
    float n = noise(vUv * vec2(4.0, 3.0) - vec2(0.0, t * 3.0)) * 0.65
            + noise(vUv * vec2(8.0, 7.0) - vec2(0.0, t * 5.0)) * 0.35;

    // Silueta de gota: ancha abajo, en punta arriba. El ruido rompe el borde.
    vec2 p = vec2((vUv.x - 0.5) * 2.0, vUv.y);
    p.x += (n - 0.5) * 0.7 * p.y;
    float width = 1.5 * sqrt(clamp(p.y, 0.0, 1.0)) * (1.0 - p.y);
    float shape = width - abs(p.x) + (n - 0.5) * 0.5 * p.y;

    float alpha = smoothstep(0.0, 0.12, shape);
    if (alpha < 0.01) discard;

    // Calor: mas alto en el centro y cerca de la base.
    float heat = shape * (1.25 - p.y) + (n - 0.5) * 0.25;
    vec3 color = mix(uOuter, uMiddle, smoothstep(0.08, 0.3, heat));
    color = mix(color, uCore, smoothstep(0.35, 0.62, heat));

    gl_FragColor = vec4(color, alpha);
    #include <colorspace_fragment>
  }
`
