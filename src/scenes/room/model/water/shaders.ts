// Shaders GLSL del agua. Las olas y el ruido usan coordenadas de MUNDO (x, z),

export const waterVertex = /* glsl */ `
  uniform float uTime;
  uniform float uAmplitude;

  varying vec3 vWorld;
  varying float vHeight; // altura de la ola, entre -1 y 1

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);

    // Dos olas cruzadas, con distinta frecuencia y velocidad.
    float wave = 0.6 * sin(world.x * 1.6 + uTime * 1.8)
               + 0.4 * sin(world.z * 2.3 - uTime * 1.3 + world.x * 0.7);
    world.y += wave * uAmplitude;

    vWorld = world.xyz;
    vHeight = wave;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`

export const waterFragment = /* glsl */ `
  uniform float uTime;
  uniform vec3 uDeep;
  uniform vec3 uShallow;
  uniform vec3 uFoam;
  uniform float uOpacity;

  varying vec3 vWorld;
  varying float vHeight;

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
    // Dos capas de ruido que se mueven en sentidos opuestos.
    float n1 = noise(vWorld.xz * 1.3 + vec2(uTime * 0.35, uTime * 0.2));
    float n2 = noise(vWorld.xz * 2.7 - vec2(uTime * 0.25, uTime * 0.4));
    float n = (n1 + n2) * 0.5;

    // Color base: profundo en los valles, claro en las crestas.
    vec3 color = mix(uDeep, uShallow, smoothstep(0.2, 0.8, n + vHeight * 0.2));

    // Vetas de luz: lineas finas donde el ruido cruza 0.5.
    float caustic = 1.0 - smoothstep(0.0, 0.05, abs(n - 0.5));
    color = mix(color, uFoam, caustic * 0.55);

    // Espuma en las crestas mas altas.
    float foam = smoothstep(0.55, 0.95, vHeight + (n - 0.5) * 0.8);
    color = mix(color, uFoam, foam);

    gl_FragColor = vec4(color, uOpacity);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`
