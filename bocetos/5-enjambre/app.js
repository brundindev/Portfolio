import * as T from "three";
import { CSS3DRenderer, CSS3DObject } from "three/addons/renderers/CSS3DRenderer.js";
import { $, d, icono, rico, fuera, actividad, bucle, calidad, selector, clamp, lerp, calma } from "../comun/base.js";

const movil = innerWidth < 820, LADO = movil ? 256 : 512, N = LADO * LADO, esc = movil ? 0.0185 : 0.0125;
const suave = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const azar = (i) => { const r = Math.sin(i * 127.1 + 11.7) * 43758.5453; return r - Math.floor(r); };

// ---------- recorrido: una sola toma de cámara. [x,y,z], hacia dónde mira, y cuánto scroll cuesta el tramo
const PZ = (i) => -150 - 28 * i, PX = (i) => (movil ? 0 : i % 2 ? -3.9 : 3.9);
const RUTA = [
  [[0, 0, 15], [0, 0, 0], 1.5], [[0.1, 0, 1.5], [0, 0, -12], 1.5], [[1.1, 0.3, -20], [-0.6, 0, -34], 1.7], [[-1.1, -0.3, -42], [0.4, 0, -56], 1.6],
  [[0, 0, -61], [0, 0, -84], 1], [[0, 0.2, movil ? -66 : -70], [0, 0, -84], 1.5], [[0, 0, -89], [0, 0, -112], 1.2], [[0, 0, -99], [0, 0, -122], 1.1], [[0, 0, -113], [0, 0, -140], 1.4],
  ...d.proyectos.map((_, i) => [[0, 0, PZ(i) + (movil ? 17 : 13.6)], [PX(i) * 0.2, 0, PZ(i)], 1.35]),
  [[0, 3.4, -318], [0, -1, -352], 1.2], [[0, 0.2, -342], [0, 0.4, -372], 1.5], [[0, 0.5, -384], [0, 1.4, -412], 1.1], [[0, 0, -426], [0, 0, -446], 1.3],
  [[0.4, 0.2, -443], [-0.3, 0, -460], 1.6], [[-0.4, -0.2, -461], [0.3, 0, -480], 1.6], [[0, 0, -486], [0, 0, -505], 1.4], [[0, 2.2, -511], [0, 0, -532], 0.6],
];
const cP = new T.CatmullRomCurve3(RUTA.map((r) => new T.Vector3(...r[0])), false, "catmullrom", 0.35), cM = new T.CatmullRomCurve3(RUTA.map((r) => new T.Vector3(...r[1])), false, "catmullrom", 0.35);
const acum = [0]; RUTA.slice(0, -1).forEach((r) => acum.push(acum.at(-1) + r[2])); const LARGO = acum.at(-1), TRAMOS = RUTA.length - 1;
const aU = (s) => { let i = 0; while (i < TRAMOS - 1 && s > acum[i + 1]) i++; return i + clamp((s - acum[i]) / RUTA[i][2]); };
const aS = (u) => { const i = Math.min(TRAMOS - 1, Math.floor(u)); return acum[i] + RUTA[i][2] * (u - i); };

// ---------- textos: DOM real colocado dentro del espacio
$("#app").innerHTML = `<canvas id="gl" aria-hidden="true"></canvas><div id="mundo"></div><div id="viaje" style="height:${(LARGO * 100 + 100).toFixed(0)}lvh"></div>
<header class="barra"><a href="#" data-u="0">brundindev</a><nav aria-label="Principal"><a href="#" data-u="1.75">Presentación</a><a href="#" data-u="5">Sobre mí</a><a href="#" data-u="9">Proyectos</a><a href="#" data-u="15.6">Actividad</a><a href="#" data-u="18.1">Currículum</a><a href="#" data-u="22">Contacto</a></nav></header>`;
selector(5);
const escenaDom = new T.Scene(), textos = [];
function pon(html, [x, y, z], { giro = 0, ancho = 520, cerca = 2.4, lejos = 15, u = 0, clase = "", k = 1 } = {}) {
  const e = document.createElement("div"); e.className = "txt " + clase; e.style.width = ancho + "px"; e.innerHTML = html;
  const o = new CSS3DObject(e); o.position.set(x, y, z); o.rotation.y = giro; o.scale.setScalar(esc * k); escenaDom.add(o); textos.push({ o, e, cerca, lejos, u, a: -1 }); return e;
}
const m = movil, W = m ? 330 : 520;
pon(`<h1><span class="oculto">¡Hola! Soy BRUNDINDEV</span><span aria-hidden="true">¡Hola! 👋🏻 Soy</span></h1>`, m ? [0, 2.1, 0.5] : [-4.4, 2.35, 0.5], { ancho: m ? 330 : 560, cerca: 5, lejos: 40 });
pon(`<ul class="roles">${d.roles.map((r) => `<li>${r}</li>`).join("")}</ul>`, [0, m ? -3.4 : -2.9, 0.5], { ancho: m ? 330 : 1180, cerca: 5, lejos: 40 });
pon("<h2>Permíteme presentarme</h2>", [0, 0, -13], { ancho: m ? 330 : 900, cerca: 5, u: 1.4, clase: "c" });
d.presentacion.forEach((p, i) => pon(`<p class="gordo">${rico(p)}</p>`, [m ? 0 : i % 2 ? 1.5 : -1.5, 0, -23 - i * 10.5], { giro: m ? 0 : i % 2 ? -0.22 : 0.22, k: m ? 0.63 : 1, ancho: m ? 330 : 560, u: 1.75 + i * 0.48, lejos: 13 }));
pon(`<h2>Conoce quien soy</h2>${d.sobreMi.map((p) => `<p>${rico(p)}</p>`).join("")}`, m ? [0, -5.4, -80] : [-6.5, 0, -83], { giro: m ? 0 : 0.3, ancho: m ? 330 : 370, u: 5, lejos: 19 });
pon(`<p>${d.aficionesIntro}</p><ul class="afi">${d.aficiones.map((a) => `<li>${a}</li>`).join("")}</ul>`, m ? [0, 5.1, -80] : [6.5, 0, -83], { giro: m ? 0 : -0.3, ancho: m ? 330 : 340, u: 5, lejos: 19 });
pon(`<blockquote>“${d.cita}”<footer>brundindev</footer></blockquote>`, [0, m ? 0 : -0.2, -98], { ancho: m ? 330 : 760, u: 6.05, lejos: 18, cerca: 8, clase: "c" });
pon("<h2>Habilidades<br>profesionales</h2>", [0, 0, -113], { ancho: m ? 330 : 420, k: 0.8, u: 7, lejos: 19, cerca: 6, clase: "c" });
pon("<h2>Herramientas<br>que uso</h2>", [0, 0, -124], { ancho: m ? 330 : 420, k: 0.8, u: 8, lejos: 13.5, cerca: 6, clase: "c" });
d.proyectos.forEach((p, i) => pon(`${i ? "" : `<p class="previo"><b>Mis proyectos recientes.</b> Aquí hay algunos proyectos en los que he trabajado recientemente.</p>`}<h2>${p.titulo}</h2><p>${p.texto}</p><p class="acc"><a class="btn" href="${p.demo}" ${fuera}>Demo</a><a href="${p.github}" ${fuera}>${icono("github")} GitHub</a></p>`,
  m ? [0, -4.6, PZ(i) + 1] : [-PX(i) * 1.12, 0, PZ(i) + 1.5], { giro: m ? 0 : (i % 2 ? -1 : 1) * 0.16, ancho: m ? 340 : 430, u: 9 + i, lejos: m ? 22 : 18, cerca: 4 }));
pon("<h2>Días que codifico</h2>", [0, 4.4, -345], { ancho: m ? 330 : 900, u: 15.2, lejos: 30, clase: "c" });
const total = pon("<p class='gordo'>Mi actividad en GitHub</p>", [0, 4.6, -402], { ancho: m ? 330 : 700, u: 17, lejos: 30, clase: "c" });
pon(`<h2>Currículum</h2><p class="acc centro"><a class="btn" href="${d.cv}" download>Descargar CV</a></p>`, [0, 0, -436], { ancho: m ? 330 : 620, u: 18, lejos: 14, clase: "c" });
const ex = d.experiencia;
pon(`<h3>Experiencia laboral</h3><h4>${ex.empresa}</h4><p>${ex.puesto}. ${ex.fecha}. ${ex.lugar}</p><p>${ex.texto}</p>`, [m ? 0 : -2.2, 0, -447.5], { giro: m ? 0 : 0.1, k: m ? 0.62 : 0.8, ancho: m ? 340 : 600, u: 18.8, lejos: 14, cerca: 3.4 });
pon(`<h4>Conocimientos adquiridos</h4><ul class="lista">${ex.aprendido.map((x) => `<li>${x}</li>`).join("")}</ul><p>${ex.cierre}</p>`, [m ? 0 : -2.2, 0, -457], { giro: m ? 0 : 0.1, k: m ? 0.62 : 0.8, ancho: m ? 340 : 600, u: 19.33, lejos: 14, cerca: 3.4 });
pon(`<h3>Educación</h3>${d.educacion.map(([c, t, f, l]) => `<div class="e"><h4>${c}</h4><p>${t}<br>${f}. ${l}</p></div>`).join("")}`, [m ? 0 : -2.2, 0, -468], { giro: m ? 0 : 0.1, k: m ? 0.62 : 0.8, ancho: m ? 340 : 580, u: 19.95, lejos: 14, cerca: 3.4 });
pon(`<h3>Skills técnicas</h3><dl>${d.tecnicas.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>`, [m ? 0 : -2.2, 0, -480], { giro: m ? 0 : 0.1, k: m ? 0.62 : 0.8, ancho: m ? 340 : 600, u: 20.44, lejos: 14, cerca: 3.4 });
pon(`<h2>Encuéntrame en</h2><p>Siéntete libre de conectar conmigo</p><ul class="redes">${d.redes.map(([i, n, u]) => `<li><a href="${u}" ${fuera}>${icono(i)}${n}</a></li>`).join("")}</ul><p class="pie"><span>Designed and Developed by @brundindev</span><a href="${d.repo}" ${fuera}>Código de esta web</a><span>Copyright © ${new Date().getFullYear()} BD</span></p>`, [0, 1.6, -523], { ancho: m ? 340 : 940, u: 22, lejos: 24, clase: "c" });

// ---------- formas: cada una es una textura con el destino de las 262.144 partículas
const nueva = () => ({ p: new Float32Array(N * 4), c: new Uint8Array(N * 4) }); // color con alfa 0 = tinta del ambiente
function pinta(f, w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d", { willReadFrequently: true }); f(x, w, h); return { px: x.getImageData(0, 0, w, h).data, w, h }; }
function puntos({ px, w, h }, u = 100) { const r = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (px[(y * w + x) * 4 + 3] > u) r.push(y * w + x); return r; }
function relieve(im, desde, hasta, fn, f) { // reparte los píxeles opacos entre las partículas [desde, hasta)
  const l = puntos(im), n = hasta - desde;
  for (let i = desde; i < hasta; i++) { const q = l[Math.floor((i - desde) / n * l.length)], X = (q % im.w + azar(i)) / im.w - 0.5, Y = 0.5 - (Math.floor(q / im.w) + azar(i + 7e5)) / im.h; fn(f, i, X, Y, q * 4, im); }
}
const tex = (f) => { const p = new T.DataTexture(f.p, LADO, LADO, T.RGBAFormat, T.FloatType), c = new T.DataTexture(f.c, LADO, LADO); p.needsUpdate = c.needsUpdate = true; r.initTexture(p); r.initTexture(c); return { p, c, ...f.o }; };
const ZONAS = [], carga = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
const pausa = () => new Promise((ok) => setTimeout(ok));

function fNombre() {
  const f = nueva(), t = "BRUNDINDEV", M = document.createElement("canvas").getContext("2d"); M.font = "900 240px Hanken"; M.letterSpacing = "-7px"; const q = M.measureText(t), w = Math.ceil(q.width) + 8, h = Math.ceil(q.actualBoundingBoxAscent) + 8;
  const im = pinta((x) => { x.font = "900 240px Hanken"; x.letterSpacing = "-7px"; x.fillText(t, 4, h - 4); }, w, h), A = m ? 7.4 : 20.6;
  relieve(im, 0, N, (f, i, X, Y) => { f.p.set([X * A, Y * A * h / w, (azar(i + 3e5) - 0.5) * (m ? 0.15 : 0.32), 0], i * 4); }, f); f.o = { tam: m ? 0.03 : 0.02, op: 0.8 }; return f;
}
function fTunel() { // líneas de código que corren por las paredes
  const f = nueva(), C = [[240, 58, 30], [91, 108, 255], [255, 170, 60]];
  for (let i = 0; i < N; i++) { const pista = i % 120, s = Math.floor(i / 120) / (N / 120), z = -7 - s * 58, tr = Math.floor(s * 46 + azar(pista) * 9), v = azar(tr * 131 + pista * 17), a = pista / 120 * 6.2832 + Math.sin(z * 0.09) * 0.7, r = (v > 0.42 ? 6.3 : 7.6 + azar(i) * 6) + Math.sin(a * 5 + z * 0.4) * 0.28;
    f.p.set([Math.cos(a) * r, Math.sin(a) * r, z, 0], i * 4); if (v > 0.86) f.c.set([...C[tr % 3], 255], i * 4); }
  f.o = { tam: 0.034, op: 0.9 }; return f;
}
async function fAvatar() {
  const f = nueva(), im = await carga(d.avatar), k = pinta((x, w, h) => im && x.drawImage(im, 0, 0, w, h), 620, 620), R = m ? 7 : 8.6;
  relieve(k, 0, N, (f, i, X, Y, o, im) => { const r = Math.min(1, Math.hypot(X, Y - 0.1) / 0.3); f.p.set([X * R, Y * R, -84 + Math.sqrt(1 - r * r) * 2.1 + azar(i + 4e5) * 0.1, 0], i * 4); f.c.set([im.px[o], im.px[o + 1], im.px[o + 2], 255], i * 4); }, f); f.o = { tam: 0.026, op: 0.95 }; return f;
}
async function fIconos() {
  const f = nueva(), doc = new DOMParser().parseFromString(await (await fetch(new URL("../comun/iconos.svg", import.meta.url))).text(), "image/svg+xml");
  const L = [...d.habilidades.map((h, i) => [...h, i / 12, m ? 2.5 : 7.2, m ? 6 : 4.1, -112]), ...d.herramientas.map((h, i) => [...h, i / 5 + 0.05, m ? 1.85 : 5.2, m ? 4.4 : 3.3, -123])];
  const COL = { js: [240, 200, 40], vue: [66, 200, 130], react: [90, 200, 250], node: [110, 190, 80], mongo: [70, 180, 90], go: [60, 190, 225], git: [240, 80, 50], firebase: [255, 160, 40], postgres: [100, 150, 220], python: [255, 212, 59], java: [240, 130, 40], cpp: [100, 140, 240], vscode: [60, 160, 245], postman: [255, 108, 55], macos: [225, 228, 240] };
  for (const [j, [id, n, a, rx, ry, z]] of L.entries()) {
    const s = doc.getElementById(id), svg = `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="260" viewBox="${s.getAttribute("viewBox")}" fill="${s.getAttribute("fill") === "none" ? "none" : "#000"}" stroke="${s.getAttribute("stroke") === "currentColor" ? "#000" : "none"}" stroke-width="${s.getAttribute("stroke-width") ?? 0}" color="#000">${s.innerHTML}</svg>`;
    const im = await carga("data:image/svg+xml," + encodeURIComponent(svg)), k = pinta((x) => im && x.drawImage(im, 0, 0, 260, 260), 260, 260), X0 = Math.sin(a * 6.2832) * rx, Y0 = Math.cos(a * 6.2832) * ry, S = m ? 1.5 : 2.1;
    relieve(k, Math.floor(j * N / 17), Math.floor((j + 1) * N / 17), (f, i, X, Y) => { f.p.set([X0 + X * S, Y0 + Y * S, z + (azar(i) - 0.5) * 0.45, 0], i * 4); f.c.set([...COL[id], 255], i * 4); }, f);
    pon(`<p class="ico-t">${n}</p>`, [X0, Y0 - S * 0.68, z], { ancho: 150, u: j < 12 ? 7 : 8, lejos: j < 12 ? 22 : 13, cerca: 3, clase: "c" });
  }
  f.o = { tam: 0.022, op: 0.7 }; return f;
}
async function fProyecto(p, i) {
  const f = nueva(), im = await carga(p.img), w = m ? 320 : 640, h = m ? 193 : 386, k = pinta((x) => { x.imageSmoothingQuality = "high"; if (im) x.drawImage(im, 84, 142, 332, 200, 0, 0, w, h); }, w, h), A = m ? 7 : 9.6, H = A * h / w, g = (i % 2 ? 1 : -1) * (m ? 0 : 0.24), n = w * h, y0 = m ? 2.6 : 0;
  for (let q = 0; q < N; q++) { const o = q < n ? q : Math.floor(azar(q) * n), X = ((o % w + 0.5) / w - 0.5) * A, Y = (0.5 - (Math.floor(o / w) + 0.5) / h) * H, lu = (k.px[o * 4] + k.px[o * 4 + 1] + k.px[o * 4 + 2]) / 765, z = X * X * 0.028 + (q < n ? lu * 0.16 : -azar(q + 1) * 2.4);
    f.p.set([PX(i) + X * Math.cos(g) + z * Math.sin(g), y0 + Y, PZ(i) + z * Math.cos(g) - X * Math.sin(g), 0], q * 4); f.c.set([k.px[o * 4], k.px[o * 4 + 1], k.px[o * 4 + 2], 255], q * 4); }
  f.o = { tam: A / w * 1.5, op: 1 }; return f;
}
function fCiudad(dias) { // tu año es una avenida: 53 semanas de largo, 7 días de ancho
  const f = nueva(), off = dias ? new Date(dias[0].fecha + "T00:00Z").getUTCDay() : 0, T7 = [-6.6, -4.7, -2.8, 2.8, 4.7, 6.6, 8.5], L = 1.25, G = 1.44, to = [];
  for (let k = 0; k < 371; k++) { const q = dias?.[k - off]; to.push({ x: T7[k % 7] * (m ? 0.62 : 1), z: -334 - Math.floor(k / 7) * G, h: q?.n ? 0.6 + Math.min(1, Math.sqrt(q.n) / 4.4) * 6.4 : 0.05, v: q?.nivel ?? 0 }); }
  const pe = to.map((t) => 0.5 + t.h * 1.6), su = pe.reduce((a, b) => a + b); let i = 0, ac = 0;
  to.forEach((t, k) => { ac += pe[k]; const fin = k === 370 ? N : Math.round(ac / su * N); for (; i < fin; i++) { const a = azar(i), b = azar(i + 9e4), c = Math.floor(azar(i + 2e5) * 5), y = c === 4 ? t.h : (t.h > 0.5 ? Math.round(b * t.h * 9) / 9 : b * t.h), X = c < 2 ? a : c === 4 ? a : c - 2, Z = c < 2 ? c : c === 4 ? b : a;
    f.p.set([t.x + (X - 0.5) * L, -2.8 + y, t.z + (Z - 0.5) * L, 0], i * 4); if (t.v) f.c.set([...(t.v >= 3 ? [255, 92, 48] : t.v === 2 ? [255, 160, 70] : [110, 130, 255]), 255], i * 4); } });
  f.o = { tam: 0.03, op: 0.9 }; return f;
}
function fHelice() { // la hélice corre por un lado para no pisar el texto
  const f = nueva(), hx = m ? 0 : 7.8, hy = m ? 13 : 0;
  for (let i = 0; i < N; i++) { const s = azar(i), z = -428 - Math.floor(i / N * 640) / 640 * 72 - s * 0.1, a = z * 0.16, t = i % 10; let x, y;
    if (t < 7) { const b = a + (t % 2) * Math.PI, r = 4.3, q = azar(i + 1e5) * 6.2832, w = 0.42 * Math.sqrt(azar(i + 2e5)); x = Math.cos(b) * (r + Math.cos(q) * w); y = Math.sin(b) * (r + Math.cos(q) * w) + Math.sin(q) * w; }
    else { const zz = Math.round(z / 1.6) * 1.6, l = azar(i + 3e5) * 2 - 1, L = Math.sign(l) * (0.62 + 0.38 * Math.abs(l)); x = Math.cos(zz * 0.16) * 4.3 * L; y = Math.sin(zz * 0.16) * 4.3 * L; f.p.set([x + hx, y + hy, zz, 0], i * 4); f.c.set([240, 58, 30, 255], i * 4); continue; }
    f.p.set([x + hx, y + hy, z, 0], i * 4); }
  f.o = { tam: 0.03, op: m ? 0.4 : 0.8 }; return f;
}
function fAgujero() {
  const f = nueva(), c = [0, 0, -532];
  for (let i = 0; i < N; i++) { const a = azar(i) * 6.2832, u = azar(i + 1e5), arco = i % 5 === 0, r = arco ? 3.55 + u * u * 0.5 : 4.4 + Math.pow(u, 1.8) * 15; const k = clamp((r - 4) / 13);
    if (arco) f.p.set([c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r, c[2] + (azar(i + 2e5) - 0.5) * 0.2, 0], i * 4); else f.p.set([c[0] + Math.cos(a) * r, c[1] + (azar(i + 2e5) - 0.5) * 0.12 * r * 0.4, c[2] + Math.sin(a) * r, 2.6 / Math.pow(r / 4, 1.5)], i * 4);
    f.c.set(arco ? [255, 236, 214, 255] : [255 - k * 160, 190 - k * 90 - (1 - k) * 40, 90 + k * 165, 255], i * 4); }
  f.o = { tam: 0.034, op: 0.85 }; return f;
}

// ---------- motor
const r = new T.WebGLRenderer({ canvas: $("#gl"), antialias: false, powerPreference: "high-performance" }), g2 = r.getContext(); r.autoClear = false;
const flot = g2.getExtension("EXT_color_buffer_float") ? T.FloatType : T.HalfFloatType;
const cam = new T.PerspectiveCamera(50, 1, 0.1, 200), escena = new T.Scene(), dom = new CSS3DRenderer({ element: $("#mundo") });
const rt = () => new T.WebGLRenderTarget(LADO, LADO, { count: 3, type: flot, minFilter: T.NearestFilter, magFilter: T.NearestFilter, depthBuffer: false, generateMipmaps: false }); let A = rt(), B = rt();
const VQ = "void main(){gl_Position=vec4(position.xy,0.,1.);}";
const sim = new T.ShaderMaterial({ glslVersion: T.GLSL3, depthTest: false, depthWrite: false, vertexShader: VQ, uniforms: Object.fromEntries(["tP", "tV", "tC", "pA", "pB", "cA", "cB", "P", "dt", "t", "ro", "rd", "F", "V", "on", "oc", "rapido"].map((k) => [k, { value: ["ro", "rd", "oc"].includes(k) ? new T.Vector3() : 0 }])),
  fragmentShader: `precision highp float;layout(location=0) out vec4 oP;layout(location=1) out vec4 oV;layout(location=2) out vec4 oC;
uniform sampler2D tP,tV,tC,pA,pB,cA,cB;uniform float P,dt,t,F,V,on,rapido;uniform vec3 ro,rd,oc;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec3 curl(vec3 p){vec3 a=p*1.7+t*.35;return vec3(sin(a.y+cos(a.z*1.3))-cos(a.z*.8+a.x),sin(a.z+cos(a.x*1.1))-cos(a.x*.9+a.y),sin(a.x+cos(a.y*1.2))-cos(a.y*.7+a.z));}
void main(){ivec2 i=ivec2(gl_FragCoord.xy);vec2 u=gl_FragCoord.xy/float(textureSize(tP,0).x);float s=h(u*91.7),s2=h(u.yx*57.3+3.);
 vec3 p=texelFetch(tP,i,0).xyz,v=texelFetch(tV,i,0).xyz;vec4 c=texelFetch(tC,i,0);
 float sale=.06+.88*(u.y*.55+s*.45);bool b=P>=sale;vec4 q=b?texelFetch(pB,i,0):texelFetch(pA,i,0);vec4 k=b?texelFetch(cB,i,0):texelFetch(cA,i,0);
 if(q.w>0.){vec2 o=q.xz-vec2(0.,-532.);float a=t*q.w,cs=cos(a),sn=sin(a);q.xz=vec2(cs*o.x-sn*o.y,sn*o.x+cs*o.y)+vec2(0.,-532.);}
 if(rapido>.5){oP=vec4(q.xyz,s);oV=vec4(0.);oC=k;return;}
 vec3 d=q.xyz-p;float l=length(d);float lejos=smoothstep(.4,6.,l);
 vec3 a=d*(46.+30.*s)/(1.+min(l,35.)*.24);
 a+=curl(p*.42)*(lejos*30.+.07+V*2.5)*(.4+s2);
 vec3 w=p-ro;float z=dot(w,rd);vec3 pe=w-rd*z;float rr=length(pe)+1e-4;float R=.055*z+.35;
 if(z>0.)a+=(pe/rr*1.5+cross(rd,pe/rr)*1.1)*F*90.*exp(-rr*rr/(R*R))*step(z,26.);
 vec3 e=p-oc;float le=length(e)+.01;a+=e/le*exp(-pow((le-on*17.)*.75,2.))*150.*exp(-on*2.4)*step(on,2.);
 v=(v+a*dt)*exp(-dt*mix(9.5,2.9,lejos));p+=v*dt;
 oP=vec4(p,s);oV=vec4(v,l);oC=mix(c,k,1.-exp(-dt*3.6));}` });
const pant = new T.Mesh(new T.PlaneGeometry(2, 2), sim), eSim = new T.Scene().add(pant), cSim = new T.Camera(); pant.frustumCulled = false;
const geo = new T.BufferGeometry(), idx = new Float32Array(N * 3); for (let i = 0; i < N; i++) { idx[i * 3] = i % LADO; idx[i * 3 + 1] = Math.floor(i / LADO); } geo.setAttribute("position", new T.BufferAttribute(idx, 3));
const mat = new T.ShaderMaterial({ glslVersion: T.GLSL3, transparent: true, depthTest: false, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, uniforms: { tP: { value: null }, tV: { value: null }, tC: { value: null }, H: { value: 1 }, tam: { value: 0.02 }, op: { value: 1 }, tinta: { value: new T.Color() }, foco: { value: 10 }, N0: { value: 0 } },
  vertexShader: `uniform sampler2D tP,tV,tC;uniform float H,tam,op,foco;uniform vec3 tinta;out vec4 c;void main(){ivec2 i=ivec2(position.xy);vec4 p=texelFetch(tP,i,0),k=texelFetch(tC,i,0);vec4 m=modelViewMatrix*vec4(p.xyz,1.);gl_Position=projectionMatrix*m;
 float z=-m.z,px=H/z,des=clamp((foco*.42-z)/(foco*.42),0.,1.);float s=tam*px,b=s+des*des*px*.10;b=clamp(b,1.,46.);float viaja=smoothstep(.6,7.,texelFetch(tV,i,0).w);
 gl_PointSize=z<.15?0.:b;float a=op*clamp(s*s/(b*b),.018,1.)*mix(1.,.62,viaja)*smoothstep(75.,34.,z);c=vec4(mix(tinta,k.rgb,k.a),a);}`,
  fragmentShader: `precision highp float;in vec4 c;out vec4 o;void main(){float l=length(gl_PointCoord-.5);float a=c.a*smoothstep(.5,.36,l);if(a<.004)discard;o=vec4(c.rgb*a,a);}` });
const nube = new T.Points(geo, mat); nube.frustumCulled = false; escena.add(nube);

// ambientes: papel y noche se alternan mientras se viaja
const PAPEL = new T.Color("#e7ebf3"), NOCHE = new T.Color("#0a0c1c"), TIN = new T.Color("#161a3a"), LUZ = new T.Color("#aab4e6"), fondo = new T.Color(), tinta = new T.Color(); for (const c of [PAPEL, NOCHE, TIN, LUZ]) c.convertLinearToSRGB();
const noche = (u) => Math.max(suave(1.05, 1.7, u) * (1 - suave(8.2, 8.9, u)), suave(14.2, 14.9, u) * (1 - suave(17.2, 17.9, u)), suave(21.1, 21.8, u));
// [zona, u en que el enjambre empieza a irse hacia ella, u en que ya está]
const HORA = [[0, 0], [0.3, 1.05], [3.1, 4], [6.1, 6.95], [7.7, 8.8], ...[1, 2, 3, 4, 5].map((i) => [8.2 + i, 8.9 + i]), [14.15, 15.2], [17.1, 18.2], [21, 22]];

let q = 1, px = 1;
const talla = () => { px = Math.min(devicePixelRatio || 1, movil ? 2 : 1.75) * q; r.setPixelRatio(px); r.setSize(innerWidth, innerHeight, false); dom.setSize(innerWidth, innerHeight); cam.aspect = innerWidth / innerHeight; cam.fov = cam.aspect < 0.8 ? 62 : cam.aspect < 1.4 ? 60 : 50; cam.updateProjectionMatrix(); mat.uniforms.H.value = innerHeight * px / (2 * Math.tan(cam.fov * Math.PI / 360)); };
talla(); addEventListener("resize", talla);

await document.fonts.load('900 240px "Hanken"');
ZONAS[0] = tex(fNombre());
{ // arranque: una explosión que se recoge en el nombre
  const f = nueva(); for (let i = 0; i < N; i++) { const a = azar(i) * 6.28, b = Math.acos(2 * azar(i + 1e5) - 1), l = 3 + azar(i + 2e5) * 22; f.p.set([Math.sin(b) * Math.cos(a) * l * 1.5, Math.cos(b) * l * 0.8, Math.sin(b) * Math.sin(a) * l * 0.7, 0], i * 4); }
  const t0 = tex(f), U = sim.uniforms; U.pA.value = U.pB.value = t0.p; U.cA.value = U.cB.value = t0.c; U.rapido.value = 1; U.tP.value = B.textures[0]; U.tV.value = B.textures[1]; U.tC.value = B.textures[2]; r.setRenderTarget(A); r.render(eSim, cSim); r.setRenderTarget(null); U.rapido.value = 0; }
(async () => { // el resto se calcula mientras ya se ve la portada
  await pausa(); ZONAS[1] = tex(fTunel()); await pausa(); ZONAS[2] = tex(await fAvatar()); await pausa(); ZONAS[3] = tex(await fIconos());
  for (const [i, p] of d.proyectos.entries()) { await pausa(); ZONAS[4 + i] = tex(await fProyecto(p, i)); }
  const dias = await actividad(); await pausa(); ZONAS[10] = tex(fCiudad(dias)); await pausa(); ZONAS[11] = tex(fHelice()); await pausa(); ZONAS[12] = tex(fAgujero());
  if (dias) { total.innerHTML = `<p class="gordo">${dias.reduce((s, x) => s + x.n, 0)} contribuciones en el último año.</p><p>Cada edificio es un día.</p>`; let a = ""; dias.forEach((x, k) => { const me = x.fecha.slice(0, 7); if (me !== a && k > 6) pon(`<p class="mes">${new Date(x.fecha + "T00:00Z").toLocaleDateString("es", { month: "long", timeZone: "UTC" })}</p>`, [0, -2.4, -334 - k / 7 * 1.44], { ancho: 300, u: 16, lejos: 19, cerca: 6, clase: "c" }); a = me; }); }
  document.documentElement.dataset.listo = "1";
})();

// ---------- entrada
let sy = aS(0), mx = 0, my = 0, tx = 0, ty = 0, F = 0, V = 0, bal = 0, hon = 9; const ray = new T.Raycaster(), v2 = new T.Vector2(), pA = new T.Vector3(), pM = new T.Vector3(), tmp = new T.Vector3();
const mueve = (e) => { tx = e.clientX / innerWidth * 2 - 1; ty = 1 - e.clientY / innerHeight * 2; F = Math.min(1, F + 0.25); }; addEventListener("pointermove", mueve, { passive: true });
addEventListener("pointerdown", (e) => { if (e.target.closest("a,.selector")) return; mueve(e); v2.set(tx, ty); ray.setFromCamera(v2, cam); sim.uniforms.oc.value.copy(ray.ray.origin).addScaledVector(ray.ray.direction, 11); hon = 0; });
const ir = (u, s = "smooth") => scrollTo({ top: aS(u) * innerHeight, behavior: calma.matches ? "auto" : s });
document.addEventListener("click", (e) => { const a = e.target.closest("[data-u]"); if (a) { e.preventDefault(); ir(+a.dataset.u, "instant"); } });
$("#mundo").addEventListener("focusin", (e) => { const t = textos.find((x) => x.e.contains(e.target)); if (t && t.a < 0.6) ir(t.u, "instant"); });

const cal = calidad(1, 0.5, (x) => { q = x; talla(); }), barra = $(".barra"); let uA = 0, tono = "";
bucle((t, dt) => {
  cal(dt); const s = 1 - Math.exp(-dt * (calma.matches ? 999 : 4.2)), so = clamp(scrollY / innerHeight, 0, LARGO); const an = sy;
  // los saltos largos viajan rápido, pero viajan
  sy = calma.matches ? so : an + clamp((so - an) * s, -dt * 9, dt * 9); V = lerp(V, Math.min(1, Math.abs(sy - an) / Math.max(dt, 0.004) / 5), 0.1);
  const u = aU(sy); uA = u; mx = lerp(mx, tx, 1 - Math.exp(-dt * 5)); my = lerp(my, ty, 1 - Math.exp(-dt * 5)); F *= Math.exp(-dt * 1.6); hon += dt;
  cP.getPoint(u / TRAMOS, pA); cM.getPoint(u / TRAMOS, pM); const vx = cP.getTangent(u / TRAMOS, tmp).x; bal = lerp(bal, clamp(vx * -0.35, -0.16, 0.16) * (0.3 + V), 0.06);
  cam.position.copy(pA); cam.position.x += mx * 0.55; cam.position.y += my * 0.35; cam.lookAt(pM); cam.rotateZ(bal); cam.updateMatrixWorld();
  let z = 0; while (z < HORA.length - 1 && u >= HORA[z + 1][0]) z++; const za = ZONAS[Math.max(0, z - 1)] ?? ZONAS[0], zb = ZONAS[z] ?? za, P = z ? clamp((u - HORA[z][0]) / (HORA[z][1] - HORA[z][0])) : 1;
  const U = sim.uniforms; v2.set(mx, my); ray.setFromCamera(v2, cam);
  U.pA.value = za.p; U.pB.value = zb.p; U.cA.value = za.c; U.cB.value = zb.c; U.P.value = P; U.t.value = t % 500; U.ro.value.copy(ray.ray.origin); U.rd.value.copy(ray.ray.direction); U.F.value = F; U.V.value = V; U.on.value = hon; U.rapido.value = calma.matches ? 1 : 0;
  const pasos = dt > 0.022 ? 2 : 1; U.dt.value = Math.min(dt, 0.04) / pasos;
  for (let k = 0; k < pasos; k++) { U.tP.value = A.textures[0]; U.tV.value = A.textures[1]; U.tC.value = A.textures[2]; r.setRenderTarget(B); r.render(eSim, cSim); [A, B] = [B, A]; } r.setRenderTarget(null);
  const n = noche(u); fondo.lerpColors(PAPEL, NOCHE, n); tinta.lerpColors(TIN, LUZ, n); g2.clearColor(fondo.r, fondo.g, fondo.b, 1); g2.clear(g2.COLOR_BUFFER_BIT);
  const M = mat.uniforms; M.tP.value = A.textures[0]; M.tV.value = A.textures[1]; M.tC.value = A.textures[2]; M.tinta.value.copy(tinta); M.tam.value = lerp(za.tam, zb.tam, P); M.op.value = lerp(za.op, zb.op, P); M.foco.value = pA.distanceTo(pM); r.render(escena, cam);
  const to = n > 0.5 ? "noche" : "papel"; if (to !== tono) document.documentElement.dataset.tono = tono = to;
  for (const x of textos) { const l = tmp.copy(x.o.position).applyMatrix4(cam.matrixWorldInverse), D = -l.z, a = suave(x.cerca * 0.55, x.cerca, D) * (1 - suave(x.lejos * 0.78, x.lejos, D)), b = Math.round(a * 50) / 50; if (b !== x.a) { x.a = b; x.e.style.opacity = b; x.o.visible = b > 0; x.e.style.pointerEvents = b > 0.5 ? "auto" : "none"; } }
  dom.render(escenaDom, cam);
});
