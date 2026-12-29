import iconos from "../iconos";
import { herramientas, habilidades, proyectos, avatar } from "../contenido";
import { anillos, CIUDAD, clamp, NOMBRE, PROYECTO, RETRATO } from "./ruta";

// Cada forma es el destino de todas las partículas: posición (x, y, z, giro) y color (alfa 0 = la tinta del ambiente).
// Se calculan a trozos de unos milisegundos para no parar nunca la animación.
let desde = 0;
const respira = async () => { if (performance.now() - desde < 4) return; await new Promise((ok) => setTimeout(ok)); desde = performance.now(); };
export const azar = (i) => { const r = Math.sin(i * 127.1 + 11.7) * 43758.5453; return r - Math.floor(r); };
const PI2 = Math.PI * 2;

const nueva = (N) => {
  const p = new Float32Array(N * 4), c = new Uint8Array(N * 4);
  return { p, c, en(i, x, y, z, w = 0) { i *= 4; p[i] = x; p[i + 1] = y; p[i + 2] = z; p[i + 3] = w; }, tinte(i, r, g, b) { i *= 4; c[i] = r; c[i + 1] = g; c[i + 2] = b; c[i + 3] = 255; } };
};
async function reparte(N, fn, a = 0) { for (let i = a; i < N; i++) { if (!(i & 2047)) await respira(); fn(i); } }
function pinta(fn, w, h) { const e = document.createElement("canvas"); e.width = w; e.height = h; const x = e.getContext("2d", { willReadFrequently: true }); fn(x, w, h); return { px: x.getImageData(0, 0, w, h).data, w, h }; }
const carga = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });

// Reparte los píxeles opacos de un dibujo entre las partículas [a, b)
async function relieve(im, a, b, fn) {
  const l = []; for (let y = 0; y < im.h; y++) { if (!(y & 15)) await respira(); for (let x = 0; x < im.w; x++) if (im.px[(y * im.w + x) * 4 + 3] > 100) l.push(y * im.w + x); }
  if (!l.length) return;
  await reparte(b, (i) => { const q = l[Math.floor(((i - a) / (b - a)) * l.length)]; fn(i, ((q % im.w) + azar(i)) / im.w - 0.5, 0.5 - (Math.floor(q / im.w) + azar(i + 7e5)) / im.h, q * 4); }, a);
}

async function nombre(N, { alto }) {
  await document.fonts.load('900 240px "Hanken"');
  const f = nueva(N), t = "BRUNDINDEV", fuente = (x) => { x.font = '900 240px "Hanken"'; if ("letterSpacing" in x) x.letterSpacing = "-7px"; };
  const m = document.createElement("canvas").getContext("2d"); fuente(m); const q = m.measureText(t), w = Math.ceil(q.width) + 8, h = Math.ceil(q.actualBoundingBoxAscent) + 8, A = NOMBRE.ancho(alto);
  await relieve(pinta((x) => { fuente(x); x.fillText(t, 4, h - 4); }, w, h), 0, N, (i, X, Y) => f.en(i, X * A, (Y * A * h) / w, (azar(i + 3e5) - 0.5) * (alto ? 0.15 : 0.32)));
  return { ...f, tam: alto ? 0.03 : 0.02, op: 0.8 };
}
async function tunel(N) { // líneas de código que corren por las paredes
  const f = nueva(N), C = [[240, 58, 30], [91, 108, 255], [255, 170, 60]];
  await reparte(N, (i) => {
    const pista = i % 120, s = Math.floor(i / 120) / (N / 120), z = -7 - s * 58, tramo = Math.floor(s * 46 + azar(pista) * 9), v = azar(tramo * 131 + pista * 17), a = (pista / 120) * PI2 + Math.sin(z * 0.09) * 0.7, r = (v > 0.42 ? 6.3 : 7.6 + azar(i) * 6) + Math.sin(a * 5 + z * 0.4) * 0.28;
    f.en(i, Math.cos(a) * r, Math.sin(a) * r, z); if (v > 0.86) f.tinte(i, ...C[tramo % 3]);
  });
  return { ...f, tam: 0.034, op: 0.9 };
}
async function retrato(N, { alto }) {
  const f = nueva(N), im = await carga(avatar), A = RETRATO.lado(alto), k = pinta((x, w, h) => im && x.drawImage(im, 0, 0, w, h), 620, 620);
  await relieve(k, 0, N, (i, X, Y, o) => { const r = Math.min(1, Math.hypot(X, Y - 0.1) / 0.3); f.en(i, X * A, Y * A, RETRATO.z + Math.sqrt(1 - r * r) * 2.1 + azar(i + 4e5) * 0.1); f.tinte(i, k.px[o], k.px[o + 1], k.px[o + 2]); });
  return { ...f, tam: 0.026, op: 0.95 };
}
const COLOR = { js: [240, 200, 40], vue: [66, 200, 130], react: [90, 200, 250], node: [110, 190, 80], mongo: [70, 180, 90], go: [60, 190, 225], git: [240, 80, 50], firebase: [255, 160, 40], postgres: [100, 150, 220], python: [255, 212, 59], java: [240, 130, 40], cpp: [100, 140, 240], vscode: [60, 160, 245], postman: [255, 108, 55], macos: [225, 228, 240] };
async function tecnologias(N, m) {
  const f = nueva(N), L = [...habilidades, ...herramientas], sit = anillos(m);
  for (const [j, [id]] of L.entries()) {
    const { caja, trazos } = iconos[id], e = 260 / Math.max(caja[2], caja[3]), [X0, Y0, z, S] = sit[j];
    const k = pinta((x) => { x.translate((260 - caja[2] * e) / 2, (260 - caja[3] * e) / 2); x.scale(e, e); x.translate(-caja[0], -caja[1]); for (const [t, regla, lleno, linea] of trazos) { const p = new Path2D(t); if (lleno) x.fill(p, regla); if (linea) { x.lineWidth = linea; x.lineCap = x.lineJoin = "round"; x.stroke(p); } } }, 260, 260);
    await relieve(k, Math.floor((j * N) / L.length), Math.floor(((j + 1) * N) / L.length), (i, X, Y) => { f.en(i, X0 + X * S, Y0 + Y * S, z + (azar(i) - 0.5) * 0.45); f.tinte(i, ...COLOR[id]); });
  }
  return { ...f, tam: 0.022, op: 0.7 };
}
const proyecto = (n) => async (N, { alto }) => {
  const f = nueva(N), im = await carga(proyectos[n].img), w = N > 1e5 ? 640 : 320, h = N > 1e5 ? 386 : 193, k = pinta((x) => { x.imageSmoothingQuality = "high"; if (im) x.drawImage(im, 84, 142, 332, 200, 0, 0, w, h); }, w, h);
  const A = PROYECTO.ancho(alto), H = (A * h) / w, g = PROYECTO.giro(n, alto), cg = Math.cos(g), sg = Math.sin(g), px = PROYECTO.x(n, alto), pz = PROYECTO.z(n), T = w * h;
  await reparte(N, (q) => {
    const o = q < T ? q : Math.floor(azar(q) * T), X = (((o % w) + 0.5) / w - 0.5) * A, Y = (0.5 - (Math.floor(o / w) + 0.5) / h) * H, r = k.px[o * 4], v = k.px[o * 4 + 1], a = k.px[o * 4 + 2], z = X * X * 0.028 + (q < T ? ((r + v + a) / 765) * 0.16 : -azar(q + 1) * 2.4);
    f.en(q, px + X * cg + z * sg, Y, pz + z * cg - X * sg); f.tinte(q, r, v, a);
  });
  return { ...f, tam: (A / w) * 1.5, op: 1 };
};
async function ciudad(N, { alto }, dias) { // un año de commits: 53 semanas de avenida, un edificio por día
  const f = nueva(N), off = dias ? new Date(dias[0].fecha + "T00:00Z").getUTCDay() : 0, calles = [-6.6, -4.7, -2.8, 2.8, 4.7, 6.6, 8.5], L = 1.25, torres = [];
  for (let k = 0; k < 371; k++) { const q = dias?.[k - off]; torres.push({ x: calles[k % 7] * (alto ? 0.62 : 1), z: CIUDAD.z - Math.floor(k / 7) * CIUDAD.paso, h: q?.n ? 0.6 + Math.min(1, Math.sqrt(q.n) / 4.4) * 6.4 : 0.05, v: q?.nivel ?? 0 }); }
  const peso = torres.map((t) => 0.5 + t.h * 1.6), suma = peso.reduce((a, b) => a + b); let i = 0, ac = 0;
  for (const [k, t] of torres.entries()) {
    ac += peso[k]; const fin = k === 370 ? N : Math.round((ac / suma) * N); await respira();
    for (; i < fin; i++) {
      const a = azar(i), b = azar(i + 9e4), c = Math.floor(azar(i + 2e5) * 5), y = c === 4 ? t.h : t.h > 0.5 ? Math.round(b * t.h * 9) / 9 : b * t.h, X = c < 2 || c === 4 ? a : c - 2, Z = c < 2 ? c : c === 4 ? b : a;
      f.en(i, t.x + (X - 0.5) * L, -2.8 + y, t.z + (Z - 0.5) * L); if (t.v) f.tinte(i, ...(t.v >= 3 ? [255, 92, 48] : t.v === 2 ? [255, 160, 70] : [110, 130, 255]));
    }
  }
  return { ...f, tam: 0.03, op: 0.9 };
}
async function helice(N, { alto }) { // corre por un lado para no pisar el texto
  const f = nueva(N), hx = alto ? 0 : 7.8, hy = alto ? 13 : 0, R = 4.3;
  await reparte(N, (i) => {
    const s = azar(i), z = -428 - (Math.floor((i / N) * 640) / 640) * 72 - s * 0.1, t = i % 10;
    if (t < 7) { const b = z * 0.16 + (t % 2) * Math.PI, q = azar(i + 1e5) * PI2, w = 0.42 * Math.sqrt(azar(i + 2e5)); f.en(i, hx + Math.cos(b) * (R + Math.cos(q) * w), hy + Math.sin(b) * (R + Math.cos(q) * w) + Math.sin(q) * w, z); }
    else { const zz = Math.round(z / 1.6) * 1.6, l = azar(i + 3e5) * 2 - 1, L = Math.sign(l) * (0.62 + 0.38 * Math.abs(l)); f.en(i, hx + Math.cos(zz * 0.16) * R * L, hy + Math.sin(zz * 0.16) * R * L, zz); f.tinte(i, 240, 58, 30); }
  });
  return { ...f, tam: 0.03, op: alto ? 0.4 : 0.8 };
}
async function agujero(N) {
  const f = nueva(N), cz = -532;
  await reparte(N, (i) => {
    const a = azar(i) * PI2, u = azar(i + 1e5), j = azar(i + 2e5) - 0.5;
    if (i % 5 === 0) { const r = 3.55 + u * u * 0.5; f.en(i, Math.cos(a) * r, Math.sin(a) * r, cz + j * 0.2); f.tinte(i, 255, 236, 214); }
    else { const r = 4.4 + Math.pow(u, 1.8) * 15, k = clamp((r - 4) / 13); f.en(i, Math.cos(a) * r, j * 0.048 * r, cz + Math.sin(a) * r, 2.6 / Math.pow(r / 4, 1.5)); f.tinte(i, 255 - k * 160, 150 - k * 50, 90 + k * 165); }
  });
  return { ...f, tam: 0.034, op: 0.85 };
}
export const FORMAS = [nombre, tunel, retrato, tecnologias, ...proyectos.map((_, i) => proyecto(i)), ciudad, helice, agujero];
export const CIUDAD_N = 10;
