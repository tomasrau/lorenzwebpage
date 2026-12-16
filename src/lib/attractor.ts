/**
 * Atractor de Lorenz generado en el build (REDESIGN §5.5 · R-03, supuesto S4).
 *
 * Reproduce la textura de la plantilla "Web · Portada" del manual (p. 50,
 * `05_Aplicaciones/SVG/lorenz_web_portada.svg`) a partir de las ecuaciones, en lugar de copiar
 * su trazado de 444 KB:
 *
 *   dx/dt = σ(y − x)   dy/dt = x(ρ − z) − y   dz/dt = xy − βz   con σ = 10, ρ = 28, β = 8/3
 *
 * Los parámetros de la integración y la proyección se obtuvieron ajustando la trayectoria a los
 * 12.000 puntos de la plantilla: condición inicial (1, 1, 1), paso 0,0025, primeros 2.000 pasos
 * descartados y una proyección lineal (x, y, z) → (px, py). Con esos valores el trazado coincide
 * con el de la plantilla con un error medio de 0,05 px en los primeros 400 puntos y menor a 1 px
 * hasta el punto 6.000. Más adelante las dos trayectorias se separan, porque el sistema es
 * caótico y la plantilla se integró con otro método; la textura resultante es la misma.
 *
 * Las coordenadas quedan en el marco de la plantilla: sumando (1000, 170) se obtiene la
 * posición en la portada de 1920 × 1080.
 */

type Vec3 = [number, number, number];
type Vec2 = [number, number];

const SIGMA = 10;
const RHO = 28;
const BETA = 8 / 3;

const INITIAL: Vec3 = [1, 1, 1];
const DT = 0.0025;
const TRANSIENT_STEPS = 2000;
export const TEMPLATE_POINTS = 12000;

/** Proyección ajustada a la plantilla (mínimos cuadrados): px = a·[x y z 1], py = b·[x y z 1]. */
const PROJ_X = [26.04584, 3.80201, -0.05965, 508.5181] as const;
const PROJ_Y = [1.35471, -1.44803, -22.82554, 942.8354] as const;

/** Posición del trazado dentro de la portada de 1920 × 1080 de la plantilla. */
export const TEMPLATE_OFFSET: Vec2 = [1000, 170];

function lorenz([x, y, z]: Vec3): Vec3 {
  return [SIGMA * (y - x), x * (RHO - z) - y, x * y - BETA * z];
}

function rk4Step(p: Vec3, h: number): Vec3 {
  const add = (a: Vec3, b: Vec3, k: number): Vec3 => [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2]];
  const k1 = lorenz(p);
  const k2 = lorenz(add(p, k1, h / 2));
  const k3 = lorenz(add(p, k2, h / 2));
  const k4 = lorenz(add(p, k3, h));
  return [
    p[0] + (h / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]),
    p[1] + (h / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]),
    p[2] + (h / 6) * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2])
  ];
}

/** Trayectoria proyectada al plano de la plantilla. */
export function attractorPoints(count = TEMPLATE_POINTS): Vec2[] {
  let p = INITIAL;
  const points: Vec2[] = [];
  for (let i = 0; i < TRANSIENT_STEPS + count; i++) {
    p = rk4Step(p, DT);
    if (i < TRANSIENT_STEPS) continue;
    const [x, y, z] = p;
    points.push([
      PROJ_X[0] * x + PROJ_X[1] * y + PROJ_X[2] * z + PROJ_X[3],
      PROJ_Y[0] * x + PROJ_Y[1] * y + PROJ_Y[2] * z + PROJ_Y[3]
    ]);
  }
  return points;
}

/** Simplificación Ramer–Douglas–Peucker (iterativa): quita los puntos a menos de `tolerance` de la cuerda. */
function simplify(points: Vec2[], tolerance: number): Vec2[] {
  if (points.length < 3) return points;
  const keep = new Uint8Array(points.length);
  keep[0] = keep[points.length - 1] = 1;
  const stack: [number, number][] = [[0, points.length - 1]];
  const tol2 = tolerance * tolerance;

  while (stack.length) {
    const [first, last] = stack.pop()!;
    const [ax, ay] = points[first];
    const [bx, by] = points[last];
    const dx = bx - ax;
    const dy = by - ay;
    const len2 = dx * dx + dy * dy;
    let maxDist = 0;
    let index = -1;
    for (let i = first + 1; i < last; i++) {
      const [px, py] = points[i];
      let dist: number;
      if (len2 === 0) {
        dist = (px - ax) ** 2 + (py - ay) ** 2;
      } else {
        const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len2));
        dist = (px - ax - t * dx) ** 2 + (py - ay - t * dy) ** 2;
      }
      if (dist > maxDist) {
        maxDist = dist;
        index = i;
      }
    }
    if (maxDist > tol2 && index > 0) {
      keep[index] = 1;
      stack.push([first, index], [index, last]);
    }
  }
  return points.filter((_, i) => keep[i]);
}

/**
 * Las coordenadas se escriben como enteros en medios píxeles de la plantilla (escala 2): misma
 * precisión que un decimal a 0,5 px, sin el punto. El `viewBox` usa la misma escala.
 */
const SCALE = 2;

export interface AttractorPath {
  /** Atributo `d` del trazado, con comandos relativos. */
  d: string;
  /** `viewBox` ajustado al trazado, en el marco de la plantilla a escala 2 (medios píxeles). */
  viewBox: string;
  /** Cantidad de vértices después de simplificar. */
  vertices: number;
}

/**
 * Trazado SVG del atractor.
 * `tolerance` es el desvío máximo admitido al simplificar, en px de la plantilla de 1920 px.
 */
export function attractorPath({ count = TEMPLATE_POINTS, tolerance = 0.35 } = {}): AttractorPath {
  // Se redondea en absolutas y después se calculan las diferencias: el redondeo no se acumula.
  const points = simplify(attractorPoints(count), tolerance).map(
    ([x, y]) => [Math.round(x * SCALE), Math.round(y * SCALE)] as Vec2
  );

  const parts: number[] = [];
  let previous = points[0];
  for (const point of points.slice(1)) {
    const dx = point[0] - previous[0];
    const dy = point[1] - previous[1];
    if (dx === 0 && dy === 0) continue;
    parts.push(dx, dy);
    previous = point;
  }
  // Separador solo cuando hace falta: un signo menos ya separa dos números.
  const d =
    `M${points[0][0]} ${points[0][1]}l` +
    parts.reduce<string>((acc, n, i) => (i === 0 || n < 0 ? `${acc}${n}` : `${acc} ${n}`), '');

  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const minX = Math.min(...xs);
  const minY = Math.min(...ys);
  const maxX = Math.max(...xs);
  const maxY = Math.max(...ys);

  return { d, viewBox: `${minX} ${minY} ${maxX - minX} ${maxY - minY}`, vertices: points.length };
}

/** Tonos del manual §5.2 y el token de color de cada uno: Arena sobre Papel, Grafito sobre Tinta, Violeta 400 sobre Violeta. */
export const attractorTones = {
  arena: '--lz-color-arena',
  grafito: '--lz-color-grafito',
  'violeta-400': '--lz-violeta-400'
} as const;

export type AttractorTone = keyof typeof attractorTones;
