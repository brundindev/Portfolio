// Geometría del viaje: por dónde pasa la cámara y dónde está cada cosa.
// Una "parada" (u) es un punto de la ruta; el scroll se mide en pantallas.
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const suave = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };

const COSTE = [1.5, 1.5, 1.7, 1.6, 1, 1.5, 1.2, 1.1, 1.4, 1.35, 1.35, 1.35, 1.35, 1.35, 1.35, 1.2, 1.5, 1.1, 1.3, 1.6, 1.6, 1.4];
const ACUM = COSTE.reduce((a, c) => [...a, a.at(-1) + c], [0]);
export const TRAMOS = COSTE.length, LARGO = ACUM.at(-1);
export const paradaEn = (s) => { let i = 0; while (i < TRAMOS - 1 && s > ACUM[i + 1]) i++; return i + clamp((s - ACUM[i]) / COSTE[i]); };
export const scrollDe = (u) => { const i = Math.min(TRAMOS - 1, Math.floor(u)); return ACUM[i] + COSTE[i] * (u - i); };

export const SECCIONES = [
  { id: "inicio", ruta: "/", u: 0, hasta: 1.15 },
  { id: "presentacion", nombre: "Presentación", ruta: "/presentation", u: 1.75, hasta: 4.2 },
  { id: "yo", nombre: "Sobre mí", ruta: "/about", u: 5, hasta: 8.5 },
  { id: "proyectos", nombre: "Proyectos", ruta: "/project", u: 9, hasta: 14.6 },
  { id: "actividad", nombre: "Actividad", ruta: "/activity", u: 15.4, hasta: 17.5 },
  { id: "cv", nombre: "Currículum", ruta: "/resume", u: 18.1, hasta: 21.2 },
  { id: "contacto", nombre: "Contacto", ruta: "/contact", u: 22, hasta: 99 },
];
export const seccionEn = (u) => SECCIONES.find((s) => u < s.hasta);
export const seccionDe = (ruta) => SECCIONES.find((s) => s.ruta === ruta.replace(/(.)\/+$/, "$1")) ?? SECCIONES[0];

// [parada en la que el enjambre empieza a irse a esa forma, parada en la que ya está]
export const HORAS = [[0, 0], [0.3, 1.05], [3.1, 4], [6.1, 6.95], [7.7, 8.8], ...[1, 2, 3, 4, 5].map((i) => [8.2 + i, 8.9 + i]), [14.15, 15.2], [17.1, 18.2], [21, 22]];
export const formaEn = (u) => { let z = 0; while (z < HORAS.length - 1 && u >= HORAS[z + 1][0]) z++; return z; };
export const noche = (u) => Math.max(suave(1.28, 1.72, u) * (1 - suave(8.2, 8.9, u)), suave(14.2, 14.9, u) * (1 - suave(17.2, 17.9, u)), suave(21.1, 21.8, u));

export const NOMBRE = { ancho: (alto) => (alto ? 7.4 : 20.6) }, RETRATO = { z: -84, lado: (alto) => (alto ? 7 : 8.6) };
export const PROYECTO = { x: (i, alto) => (alto ? 0 : i % 2 ? -3.9 : 3.9), z: (i) => -150 - 28 * i, ancho: (alto) => (alto ? 7 : 9.6), giro: (i, alto) => (alto ? 0 : i % 2 ? 0.24 : -0.24) };
export const CIUDAD = { z: -334, paso: 1.44 };

// Medidas de pantalla: F son los píxeles que ocupa una unidad a distancia 1.
export function medidas(W, H) {
  const asp = W / H, alto = asp < 1.12, T = Math.tan(((asp < 0.8 ? 62 : asp < 1.4 ? 60 : 50) * Math.PI) / 360);
  return { W, H, asp, alto, T, F: H / 2 / T };
}
// Los dos anillos de tecnologías: [x, y, z, tamaño]
export function anillos({ alto, asp, T }) {
  const rx = alto ? clamp(13 * T * asp - 1.15, 2.2, 4.6) : 7.2, rx2 = alto ? clamp(10 * T * asp - 0.95, 1.8, 3.6) : 5.2;
  const s = alto ? 1.45 : 2.1, en = (a, x, y, z) => [Math.sin(a * Math.PI * 2) * x, Math.cos(a * Math.PI * 2) * y - 0.2, z, s];
  return [...Array.from({ length: 12 }, (_, i) => en(i / 12, rx, alto ? 5.5 : 4.1, -112)), ...Array.from({ length: 5 }, (_, i) => en(i / 5 + 0.05, rx2, alto ? 4 : 3.3, -123))];
}

// Puntos de paso de la cámara: [posición, hacia dónde mira]. Se adaptan a la forma de la pantalla.
export function paradas(m) {
  const { alto, T, asp, F, H, W } = m, z0 = Math.max(alto ? 9 : 15, NOMBRE.ancho(alto) / 2 / (0.92 * T * asp));
  const dR = alto ? (7 * F) / Math.min(0.52 * W, 0.23 * H) : 14, yR = alto ? 0 : 0.2;
  const dP = alto ? 7 / 2 / (0.9 * T * asp) : Math.max(13.6, 8.9 / (T * asp));
  const altoCaptura = ((PROYECTO.ancho(alto) * 200) / 332 / dP) * F, yP = alto ? (-(H / 2 - 104 - altoCaptura / 2) * dP) / F : 0;
  const p = [
    [[0, 0, z0], [0, 0, 0]], [[0.1, 0, 1.5], [0, 0, -12]], [[1.1, 0.3, -20], [-0.6, 0, -34]], [[-1.1, -0.3, -42], [0.4, 0, -56]], [[0, 0, -61], [0, 0, -84]],
    [[0, yR, RETRATO.z + dR], [0, yR, RETRATO.z]], [[0, 0, -89], [0, 0, -112]], [[0, 0, -99], [0, 0, -122]], [[0, 0, -113], [0, 0, -140]],
    ...[0, 1, 2, 3, 4, 5].map((i) => [[0, yP, PROYECTO.z(i) + dP], [PROYECTO.x(i, alto) * 0.2, yP, PROYECTO.z(i)]]),
    [[0, 3.4, -318], [0, -1, -352]], [[0, 0.2, -342], [0, 0.4, -372]], [[0, 0.5, -384], [0, 1.4, -412]], [[0, 0, -426], [0, 0, -446]],
    [[0.4, 0.2, -443], [-0.3, 0, -460]], [[-0.4, -0.2, -461], [0.3, 0, -480]], [[0, 0, -486], [0, 0, -505]], [[0, 2.2, -511], [0, 2.7, -532]],
  ];
  return { p, z0, dP, altoCaptura };
}
// Curva suave que pasa por todos los puntos
export function curva(p, k, u, sal) {
  const i = Math.min(TRAMOS - 1, Math.floor(u)), t = u - i, t2 = t * t, t3 = t2 * t, q = (j) => p[clamp(j, 0, TRAMOS)][k];
  const a = q(i - 1), b = q(i), c = q(i + 1), d = q(i + 2);
  for (let j = 0; j < 3; j++) { const m1 = (c[j] - (i ? a[j] : 2 * b[j] - c[j])) * 0.35, m2 = ((i < TRAMOS - 1 ? d[j] : 2 * c[j] - b[j]) - b[j]) * 0.35; sal[j] = (2 * t3 - 3 * t2 + 1) * b[j] + (t3 - 2 * t2 + t) * m1 + (3 * t2 - 2 * t3) * c[j] + (t3 - t2) * m2; }
  return sal;
}
