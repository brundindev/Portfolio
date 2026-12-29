import { menu, $, $$, d, icono, rico, fuera, actividad, bucle, programa, calidad, selector, clamp, lerp, calma } from "../comun/base.js";

$("#app").innerHTML = `
<header class="barra"><a href="#inicio">brundindev</a><nav aria-label="Principal"><a href="#sobre-mi">Sobre mí</a><a href="#proyectos">Proyectos</a><a href="#curriculum">Currículum</a><a href="#contacto">Contacto</a></nav></header>
<main>
  <section id="inicio" data-s="nombre"><h1><span class="oculto">¡Hola! Soy BRUNDINDEV</span><span aria-hidden="true">¡Hola! 👋🏻 Soy</span></h1>
    <ul class="roles">${d.roles.map((r) => `<li>${r}</li>`).join("")}</ul></section>
  <section id="presentacion" class="izq" data-s="avatar"><div class="t"><h2>Permíteme presentarme</h2>${d.presentacion.map((p) => `<p>${rico(p)}</p>`).join("")}</div></section>
  <section id="sobre-mi" class="der" data-s="codigo"><div class="t"><h2>Conoce quien soy</h2>${d.sobreMi.map((p) => `<p>${rico(p)}</p>`).join("")}<p>${d.aficionesIntro}</p><ul class="afi">${d.aficiones.map((a) => `<li>${a}</li>`).join("")}</ul>
    <h3>Habilidades profesionales</h3><ul class="tec">${d.habilidades.map(([i, n]) => `<li>${icono(i)}${n}</li>`).join("")}</ul>
    <h3>Herramientas que uso</h3><ul class="tec">${d.herramientas.map(([i, n]) => `<li>${icono(i)}${n}</li>`).join("")}</ul></div></section>
  <div id="proyectos">${d.proyectos.map((p, i) => `<section class="${i % 2 ? "der" : "izq"} proy" data-s="p${i}"><div class="t">${i ? "" : `<h2>Mis proyectos recientes</h2><p class="intro">Aquí hay algunos proyectos en los que he trabajado recientemente.</p>`}
    <h3>${p.titulo}</h3><p>${p.texto}</p><p class="acc"><a class="btn" href="${p.demo}" ${fuera}>Demo</a><a href="${p.github}" ${fuera}>${icono("github")} GitHub</a></p></div></section>`).join("")}</div>
  <section id="dias" class="centro" data-s="ciudad"><div class="t"><h2>Días que codifico</h2><p class="total">Mi actividad en GitHub</p></div></section>
  <section id="curriculum" class="der" data-s="cv"><div class="t"><h2>Currículum</h2><p class="acc"><a class="btn" href="${d.cv}" download>Descargar CV</a></p>
    <h3>Experiencia laboral</h3><h4>${d.experiencia.empresa}</h4><p>${d.experiencia.puesto}. ${d.experiencia.fecha}. ${d.experiencia.lugar}</p><p>${d.experiencia.texto}</p><h4>Conocimientos adquiridos</h4><ul class="lista">${d.experiencia.aprendido.map((x) => `<li>${x}</li>`).join("")}</ul><p>${d.experiencia.cierre}</p>
    <h3>Educación</h3>${d.educacion.map(([c, t, f, l]) => `<div class="e"><h4>${c}</h4><p>${t}</p><p>${f}. ${l}</p></div>`).join("")}
    <h3>Skills técnicas</h3><dl>${d.tecnicas.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl></div></section>
  <section id="contacto" class="izq" data-s="mano"><div class="t"><blockquote>“${d.cita}”<footer>brundindev</footer></blockquote><h2>Encuéntrame en</h2><p>Siéntete libre de conectar conmigo</p>
    <ul class="redes">${d.redes.map(([i, n, u]) => `<li><a href="${u}" ${fuera}>${icono(i)}${n}</a></li>`).join("")}</ul></div></section>
</main>
<footer class="pie"><span>Designed and Developed by @brundindev</span><a href="${d.repo}" ${fuera}>Código de esta web</a><span>Copyright © ${new Date().getFullYear()} BD</span></footer>`;
selector(4); menu($(".barra"));

const movil = innerWidth < 900, N = movil ? 13000 : 26000;
const TINTA = [22, 26, 58], ROJO = [240, 58, 30];
const azar = (i) => { const r = Math.sin(i * 127.1 + 11.7) * 43758.5453; return r - Math.floor(r); };

// Convierte cualquier dibujo en una trama de N puntos. x va de -1 a 1.
function trama(dibuja, an, al, { fondo = 0, color = null } = {}) {
  const c = document.createElement("canvas"); c.width = an; c.height = al;
  const x = c.getContext("2d", { willReadFrequently: true }); dibuja(x, an, al);
  const px = x.getImageData(0, 0, an, al).data, en = (X, Y) => ((Y | 0) * an + (X | 0)) * 4;
  let area = 0; for (let i = 3; i < px.length; i += 16) area += px[i] > 110; area *= 4;
  let g = Math.sqrt(area / N) || 1, pts;
  for (let k = 0; k < 12; k++) { pts = []; for (let Y = g / 2; Y < al; Y += g) for (let X = g / 2; X < an; X += g) if (px[en(X, Y) + 3] > 110) pts.push(X, Y); if (pts.length / 2 <= N) break; g *= 1.012; }
  const pos = new Float32Array(N * 3), col = new Uint8Array(N * 4), n = pts.length / 2;
  // paso primo con n para repartir los puntos sin repetir
  for (let i = 0; i < N; i++) {
    const j = (i * 7919) % n, X = pts[j * 2], Y = pts[j * 2 + 1], o = en(X, Y);
    pos[i * 3] = X / an * 2 - 1; pos[i * 3 + 1] = (al / 2 - Y) / an * 2; pos[i * 3 + 2] = fondo ? (azar(i) - 0.5) * fondo : 0;
    const q = color ? color(X / an, Y / al, i) : [px[o], px[o + 1], px[o + 2]];
    col.set([q[0], q[1], q[2], 255], i * 4);
  }
  return { pos, col, alto: al / an, paso: g / an * 2 };
}
const letras = (t, peso, op) => {
  const m = document.createElement("canvas").getContext("2d"); m.font = `${peso} 300px Hanken`; m.letterSpacing = "-8px";
  const q = m.measureText(t), an = Math.ceil(q.width) + 12, al = Math.ceil(q.actualBoundingBoxAscent + q.actualBoundingBoxDescent) + 8;
  return trama((x) => { x.font = `${peso} 300px Hanken`; x.letterSpacing = "-8px"; x.fillStyle = "#000"; x.fillText(t, 6, q.actualBoundingBoxAscent + 4); }, an, al, { color: () => TINTA, ...op });
};
const carga = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });

function ciudad(dias) {
  const S = 53, off = dias ? new Date(dias[0].fecha + "T00:00Z").getUTCDay() : 0, torre = [];
  for (let k = 0; k < S * 7; k++) { const q = dias?.[k - off]; torre.push({ x: Math.floor(k / 7), z: k % 7, h: q?.n ? 0.05 + Math.min(1, Math.sqrt(q.n) / 4.2) * 0.42 : 0.004, n: q?.nivel ?? 0 }); }
  const u = 2 / S, l = u * 0.8, peso = torre.map((t) => l * l + 4 * l * t.h), sum = peso.reduce((a, b) => a + b, 0);
  const pos = new Float32Array(N * 3), col = new Uint8Array(N * 4); let i = 0, ac = 0;
  torre.forEach((t, k) => {
    ac += peso[k]; const hasta = k === torre.length - 1 ? N : Math.round(ac / sum * N);
    for (; i < hasta; i++) {
      const a = azar(i), b = azar(i + 9e4), cara = azar(i + 2e5) * peso[k]; let X = a * l, Y = t.h, Z = b * l;
      if (cara > l * l) { Y = b * t.h; const c = Math.floor((cara - l * l) / (l * t.h)); if (c < 2) { X = a * l; Z = c ? l : 0; } else { Z = a * l; X = c > 2 ? l : 0; } }
      pos.set([t.x * u - 1 + X, Y - 0.12, (t.z - 3.5) * u * 1.6 + Z * 1.5], i * 3);
      const f = t.h < 0.01 ? [150, 158, 182] : t.n >= 2 ? ROJO : TINTA; col.set([...f, 255], i * 4);
    }
  });
  return { pos, col, alto: 0.3, paso: movil ? 0.013 : 0.0085, giro: [0.55, 0.62], vaiven: 0.16 };
}

const lienzo = $("#puntos"), gl = lienzo.getContext("webgl", { antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: "high-performance" });
const VS = `attribute vec3 a,b;attribute vec4 ca,cb;attribute vec3 r;
uniform float P,T,A,Q,V;uniform vec4 oa,ob;uniform vec3 ga,gb;uniform vec2 M;uniform vec2 S;varying vec4 c;varying float z;
vec3 gira(vec3 p,vec3 g){float s=sin(g.y),k=cos(g.y);p.xz=mat2(k,-s,s,k)*p.xz;s=sin(g.x);k=cos(g.x);p.yz=mat2(k,s,-s,k)*p.yz;s=sin(g.z);k=cos(g.z);p.xy=mat2(k,s,-s,k)*p.xy;return p;}
void main(){
 float e=clamp(P*1.55-r.x*.55,0.,1.);e=e*e*(3.-2.*e);
 vec3 p=mix(gira(a,ga)*oa.z+vec3(oa.xy,0.),gira(b,gb)*ob.z+vec3(ob.xy,0.),e);
 float h=sin(e*3.14159);
 p+=h*vec3(sin(p.y*3.1+r.y*6.3+T*.5),cos(p.x*2.7+r.z*6.3+T*.4),sin(r.y*9.))*vec3(.26,.30,.5)*(.35+r.z);
 p.xy+=vec2(sin(T*.9+r.y*6.3),cos(T*.8+r.z*6.3))*.0016;
 vec2 dm=p.xy-M;float l=length(dm);p.xy+=dm/(l+.001)*.13*V*exp(-l*l*26.)*(.4+r.y);
 float k=1./(1.-p.z*.28);z=e;
 gl_Position=vec4(p.x*k/A,p.y*k,0.,1.);
 gl_PointSize=max(1.,mix(S.x,S.y,e)*Q*k*(1.-.35*h));c=mix(ca,cb,e);}`;
const FS = `precision mediump float;varying vec4 c;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.40,d);if(a<.02)discard;gl_FragColor=vec4(c.rgb*a,a);}`;

if (gl) {
  const { p: prog, u } = programa(gl, VS, FS), at = Object.fromEntries(["a", "b", "ca", "cb", "r"].map((n) => [n, gl.getAttribLocation(prog, n)]));
  const bufer = (x) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, x, gl.STATIC_DRAW); return b; };
  bufer(Float32Array.from({ length: N * 3 }, (_, i) => azar(i + 5e5))); gl.enableVertexAttribArray(at.r); gl.vertexAttribPointer(at.r, 3, gl.FLOAT, false, 0, 0);
  for (const k of ["a", "b", "ca", "cb"]) gl.enableVertexAttribArray(at[k]);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 0);

  const F = {}, sube = (k, f) => { F[k] = { ...f, bp: bufer(f.pos), bc: bufer(f.col), pos: null, col: null }; };
  await document.fonts.load('900 300px "Hanken"');
  sube("nombre", { ...letras("BRUNDINDEV", 900), denso: 1.32 });
  const nube = new Float32Array(N * 3); for (let i = 0; i < N; i++) nube.set([(azar(i) * 2 - 1) * 1.6, (azar(i + 1e5) * 2 - 1) * 1.2, azar(i + 2e5) - 0.5], i * 3);
  const gris = new Uint8Array(N * 4); for (let i = 0; i < N; i++) gris.set([...TINTA, 255], i * 4);
  sube("nube", { pos: nube, col: gris, alto: 0.6, paso: 0.006 });

  const pasos = $$("[data-s]"); let marcas = [], AR = 1, q = 1, px = 1;
  const medir = () => { const vh = innerHeight; marcas = pasos.map((s) => { const r = s.getBoundingClientRect(), y = r.top + scrollY; return { k: s.dataset.s, lado: s.className, ini: y - vh * 0.22, fin: Math.max(y - vh * 0.2, y + r.height - vh * 0.92) }; }); marcas[0].ini = -1e9; };
  const talla = () => { px = Math.min(devicePixelRatio || 1, 2) * q; lienzo.width = Math.round(innerWidth * px); lienzo.height = Math.round(lienzo.clientHeight * px); AR = lienzo.width / lienzo.height; gl.viewport(0, 0, lienzo.width, lienzo.height); medir(); };
  talla(); addEventListener("resize", talla); new ResizeObserver(medir).observe($("#app"));

  // el resto de formas se prepara sin bloquear la portada
  (async () => {
    const pausa = () => new Promise((ok) => (window.requestIdleCallback ?? setTimeout)(ok, { timeout: 200 }));
    const av = await carga(d.avatar); if (av) sube("avatar", trama((x, w, h) => x.drawImage(av, 0, 0, w, h), 700, 700)); await pausa();
    sube("codigo", { ...letras("</>", 800, { fondo: 0.22, color: (X) => (X > 0.36 && X < 0.64 ? ROJO : TINTA) }), giro: [0.12, -0.35], vaiven: 0.35 }); await pausa();
    for (const [i, p] of d.proyectos.entries()) { const im = await carga(p.img); if (im) sube("p" + i, { ...trama((x, w, h) => x.drawImage(im, 84, 142, 332, 200, 0, 0, w, h), 712, 429), giro: [0, i % 2 ? 0.2 : -0.2], vaiven: 0.06 }); await pausa(); }
    sube("cv", { ...letras("CV", 900), denso: 1.32 }); await pausa();
    sube("mano", { ...trama((x, w, h) => { x.font = "560px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#161a3a"; x.fillText("👋🏻", w / 2, h / 2 + 30); }, 720, 720), saluda: 1 });
    const dias = await actividad(); sube("ciudad", ciudad(dias));
    if (dias) $(".total").textContent = `${dias.reduce((s, x) => s + x.n, 0)} contribuciones en GitHub en el último año. Cada torre es un día.`;
  })();

  const coloca = (m, f) => {
    if (innerWidth < 900) { const s = Math.min(AR * 0.9, 0.4 / f.alto); return m.k === "nombre" ? [0, 0.05, AR * 0.92] : [0, 0.42, s]; }
    if (m.k === "nombre") return [0, 0.02, AR * 0.945]; if (m.lado === "centro") return [0, -0.12, AR * 0.8];
    return [AR * (m.lado.includes("der") ? -0.47 : 0.47), 0, Math.min(AR * 0.43, 0.74 / f.alto)];
  };
  const giro = (f, t, n) => { const [a, b] = f.giro ?? [0, 0]; gl.uniform3f(n, a, b + Math.sin(t * 0.5) * (f.vaiven ?? 0) + (f.giro ? rx * 0.25 : 0), f.saluda ? Math.sin(t * 5) * 0.16 * Math.max(0, Math.sin(t * 0.9 + 0.6)) : 0); };
  const usa = (f, a, c) => { gl.bindBuffer(gl.ARRAY_BUFFER, f.bp); gl.vertexAttribPointer(a, 3, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ARRAY_BUFFER, f.bc); gl.vertexAttribPointer(c, 4, gl.UNSIGNED_BYTE, true, 0, 0); };
  let sy = scrollY, mx = 9, my = 9, tx = 9, ty = 9, v = 0, rx = 0; const nace = performance.now() / 1000;
  addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse") return; if (tx === 9) { mx = tx; } tx = (e.clientX / innerWidth * 2 - 1) * AR; ty = 1 - e.clientY / innerHeight * 2; if (mx === 9) { mx = tx; my = ty; } v = 1; }, { passive: true });
  const cal = calidad(1, 0.5, (x) => { q = x; talla(); });
  bucle((t, dt) => {
    cal(dt); const s = 1 - Math.exp(-dt * 10); sy = calma.matches ? scrollY : lerp(sy, scrollY, s); mx = lerp(mx, tx, s); my = lerp(my, ty, s); v *= Math.exp(-dt * 0.7); rx = lerp(rx, tx === 9 ? 0 : tx / AR, s);
    let i = 0; while (i < marcas.length - 1 && sy >= marcas[i + 1].ini) i++;
    let A = marcas[i], B = marcas[Math.min(i + 1, marcas.length - 1)], P = A === B ? 0 : clamp((sy - A.fin) / Math.max(1, B.ini - A.fin));
    const n = calma.matches ? 1 : clamp((t - nace) / 2.2);
    let fa = F[A.k] ?? F.nube, fb = F[B.k] ?? F.nube, oa = coloca(A, fa), ob = coloca(B, fb);
    if (i === 0 && P === 0 && n < 1) { fb = fa; ob = oa; fa = F.nube; oa = [0, 0, AR]; P = n; }
    usa(fa, at.a, at.ca); usa(fb, at.b, at.cb);
    const tam = (f, o) => f.paso * o[2] * lienzo.height / 2 * (f.denso ?? 1);
    gl.uniform4f(u.oa, ...oa, 0); gl.uniform4f(u.ob, ...ob, 0); giro(fa, t, u.ga); giro(fb, t, u.gb);
    gl.uniform2f(u.S, tam(fa, oa), tam(fb, ob)); gl.uniform1f(u.Q, 1); gl.uniform1f(u.P, P); gl.uniform1f(u.T, t % 1000); gl.uniform1f(u.A, AR); gl.uniform2f(u.M, mx, my); gl.uniform1f(u.V, v);
    gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.POINTS, 0, N);
  });
}
