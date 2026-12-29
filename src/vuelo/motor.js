import { clamp, curva, formaEn, HORAS, LARGO, lerp, medidas, noche, paradaEn, paradas, scrollDe, seccionEn, suave } from "./ruta";
import { CIUDAD_N, FORMAS } from "./formas";
import { COLOR, FISICA, PANTALLA, PUNTO } from "./sombreadores";
import { sitio } from "./sitios";

const PAPEL = [231, 235, 243], NOCHE = [10, 12, 28], TINTA = [22, 26, 58], LUZ = [170, 180, 230];
const mezcla = (a, b, t) => a.map((v, i) => lerp(v, b[i], t) / 255), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norma = (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

// La gráfica compila en segundo plano; `remata` se llama cuando ya ha terminado
function programa(gl, vs, fs) {
  const p = gl.createProgram();
  for (const [tipo, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const s = gl.createShader(tipo); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); gl.deleteShader(s); }
  gl.linkProgram(p); return p;
}
function remata(gl, p) {
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? "WebGL");
  const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const { name } = gl.getActiveUniform(p, i); u[name] = gl.getUniformLocation(p, name); }
  return { p, u };
}

// Arranca el vuelo sobre un lienzo y una capa de textos. Lanza un error si el equipo no puede.
export function despega({ lienzo, capa, u0, alCambiar, alPerder, alFallar }) {
  const gl = lienzo.getContext("webgl2", { alpha: false, antialias: false, depth: false, powerPreference: "high-performance" });
  if (!gl || gl.isContextLost() || !gl.getExtension("EXT_color_buffer_float")) throw new Error("Sin WebGL2");
  let m = medidas(lienzo.clientWidth, lienzo.clientHeight), r = paradas(m); const tactil = matchMedia("(pointer: coarse)").matches;
  const LADO = tactil || m.W < 820 ? 256 : 512, N = LADO * LADO, vida = new AbortController(), oye = { signal: vida.signal, passive: true };

  const textura = (interno, tipo, datos) => { const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); gl.texImage2D(gl.TEXTURE_2D, 0, interno, LADO, LADO, 0, gl.RGBA, tipo, datos); return x; };
  const estado = () => { const f = gl.createFramebuffer(), t = [0, 1].map(() => textura(gl.RGBA32F, gl.FLOAT, null)); t.push(textura(gl.RGBA8, gl.UNSIGNED_BYTE, null)); gl.bindFramebuffer(gl.FRAMEBUFFER, f); t.forEach((x, i) => gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, x, 0)); gl.drawBuffers([0, 1, 2].map((i) => gl.COLOR_ATTACHMENT0 + i)); if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error("Sin texturas flotantes"); return { f, t }; };
  const vao = gl.createVertexArray(); gl.bindVertexArray(vao); gl.disable(gl.DEPTH_TEST);
  const pFis = programa(gl, PANTALLA, FISICA), pPun = programa(gl, PUNTO, COLOR), enParalelo = gl.getExtension("KHR_parallel_shader_compile"); let fis, pun, A = estado(), B = estado();
  const compilado = () => !enParalelo || [pFis, pPun].every((p) => gl.getProgramParameter(p, enParalelo.COMPLETION_STATUS_KHR));
  const prepara = () => { fis = remata(gl, pFis); pun = remata(gl, pPun); gl.useProgram(fis.p); ["tP", "tV", "tC", "pA", "pB", "cA", "cB"].forEach((k, i) => gl.uniform1i(fis.u[k], i)); gl.useProgram(pun.p); ["tP", "tV", "tC"].forEach((k, i) => gl.uniform1i(pun.u[k], i)); gl.uniform1i(pun.u.lado, LADO); };
  const pon = (i, x) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); };

  // ---------- resolución: baja sola si el equipo no llega, y vuelve a subir si bajarla no sirve de nada
  let q = 1, cada = 1, suma = 0, cuenta = -30, previa = 0, fija = false;
  const talla = () => { const e = Math.min(devicePixelRatio || 1, tactil ? 2 : 1.75) * q; lienzo.width = Math.round(m.W * e); lienzo.height = Math.round(m.H * e); };
  function calidad(dt) {
    if (fija || dt > 0.2) return; if (++cuenta <= 0) return; suma += dt; if (cuenta < 45) return;
    const media = suma / cuenta; suma = 0; cuenta = -5;
    if (previa && media > previa * 0.93) { q = 1; cada = 1; fija = true; talla(); return; }
    previa = 0; if (media < 0.0205) return; if (q > 0.55) { q *= 0.8; talla(); previa = media; } else if (cada < 2) { cada = 2; previa = media; } else fija = true;
  }

  // ---------- textos: son DOM de verdad, colocados en el espacio con matrices CSS
  let textos = [];
  const camara = (u, mx = 0, my = 0, giro = 0) => {
    const P = curva(r.p, 0, u, [0, 0, 0]), M = curva(r.p, 1, u, [0, 0, 0]), foco = Math.hypot(M[0] - P[0], M[1] - P[1], M[2] - P[2]); P[0] += mx * 0.55; P[1] += my * 0.35;
    const f = norma([M[0] - P[0], M[1] - P[1], M[2] - P[2]]), a = norma(cruz(f, [0, 1, 0])), b = cruz(a, f), c = Math.cos(giro), s = Math.sin(giro);
    return { P, f, foco, r: a.map((v, i) => v * c + b[i] * s), u: b.map((v, i) => v * c - a[i] * s) };
  };
  function coloca() {
    capa.style.perspective = `${m.F}px`; const l = [...capa.querySelectorAll("[data-t]")];
    for (const e of l) { const { ancho } = sitio(e.dataset.t, +(e.dataset.i ?? 0), m, r); if (ancho != null) e.style.width = ancho ? `${ancho}px` : ""; }
    // En móviles bajos, un texto que no cabe se ensancha antes de encogerse: así la letra queda lo más grande posible
    if (m.alto) for (const e of l) { const s = sitio(e.dataset.t, +(e.dataset.i ?? 0), m, r); if (s.izq == null || !s.maxH) continue; e.style.width = ""; const w = e.offsetWidth; let k = 1; for (let j = 0; j < 4 && e.offsetHeight * k > s.maxH; j++) { k = Math.sqrt(k * (s.maxH / e.offsetHeight)); e.style.width = `${w / k}px`; } }
    const tam = l.map((e) => [e.offsetWidth, e.offsetHeight]);
    textos = l.map((e, j) => {
      const s = sitio(e.dataset.t, +(e.dataset.i ?? 0), m, r); let [w, h] = tam[j];
      if (s.mundo) return { e, u: e.dataset.t === "icono" ? (+e.dataset.i < 12 ? 7 : 8) : 16, o: s.mundo, k: s.k, ex: [1, 0, 0], ey: [0, 1, 0], cerca: s.cerca, lejos: s.lejos, a: -1 };
      const esc = Math.min(1, (s.maxH ?? m.H * 0.8) / h, m.alto && s.izq != null ? (m.W - 2 * s.izq) / w : 1), D = s.D, k = D / m.F; w *= esc; h *= esc;
      const x = s.izq != null ? s.izq + w / 2 - m.W / 2 : s.der != null ? m.W / 2 - s.der - w / 2 : s.dx ?? 0, y = s.techo != null ? m.H / 2 - s.techo - h / 2 : s.bajo != null ? m.H / 2 - s.bajo + h / 2 : s.centro != null ? m.H / 2 - s.centro : 0;
      const c = camara(s.u), g = s.giro ?? 0, cg = Math.cos(g), sg = Math.sin(g);
      return { e, u: s.u, o: c.P.map((v, i) => v + c.f[i] * D + c.r[i] * x * k + c.u[i] * y * k), k: k * esc, ex: c.r.map((v, i) => v * cg + c.f[i] * sg), ey: c.u, cerca: D * (s.cerca ?? 0.38), lejos: D * (s.lejos ?? 1.6), a: -1 };
    });
  }
  function pintaTextos(c, ver) {
    for (const x of textos) {
      const w = [x.o[0] - c.P[0], x.o[1] - c.P[1], x.o[2] - c.P[2]], D = dot(w, c.f), a = Math.round(ver * suave(x.cerca * 0.55, x.cerca, D) * (1 - suave(x.lejos * 0.78, x.lejos, D)) * 50) / 50, st = x.e.style;
      if (a !== x.a) { if (!a !== !x.a || x.a < 0) x.e.classList.toggle("lejos", !a); if (a > 0.5 !== x.a > 0.5 || x.a < 0) st.pointerEvents = a > 0.5 ? "auto" : "none"; x.a = a; st.opacity = a; if (!a) st.transform = "none"; }
      if (!a) continue;
      const e = m.F / D, k = e * x.k, n = (v) => v.toFixed(5);
      st.transform = `matrix3d(${n(dot(x.ex, c.r) * k)},${n(-dot(x.ex, c.u) * k)},${n(-dot(x.ex, c.f) * k)},0,${n(-dot(x.ey, c.r) * k)},${n(dot(x.ey, c.u) * k)},${n(dot(x.ey, c.f) * k)},0,0,0,1,0,${(dot(w, c.r) * e).toFixed(2)},${(-dot(w, c.u) * e).toFixed(2)},0,1) translate(-50%,-50%)`;
    }
  }

  // ---------- formas: primero la que hace falta, luego el resto
  const formas = []; let dias, obra = 0;
  async function construye() {
    const yo = ++obra, z = formaEn(u), orden = FORMAS.map((_, i) => i).sort((a, b) => Math.abs(a - z - 0.1) - Math.abs(b - z - 0.1));
    for (const i of orden) { if (i === CIUDAD_N && dias === undefined) continue; if (formas[i]) continue; const f = await FORMAS[i](N, m, dias); if (yo !== obra || vida.signal.aborted) return; formas[i] = { p: textura(gl.RGBA32F, gl.FLOAT, f.p), c: textura(gl.RGBA8, gl.UNSIGNED_BYTE, f.c), tam: f.tam, op: f.op }; await new Promise((ok) => setTimeout(ok)); }
  }
  const tira = () => { for (const f of formas) if (f) { gl.deleteTexture(f.p); gl.deleteTexture(f.c); } formas.length = 0; };

  // ---------- movimiento
  let sy = scrollDe(u0), u = u0, mx = 0, my = 0, tx = 0, ty = 0, F = 0, V = 0, bal = 0, onda = 9, oc = [0, 0, 0], wk = 1, fase = 0, brinco = null, espera = 0.55, sec = "", tono = "", cam = camara(u), id = 0, antes = 0, ultima = null;
  const H = () => m.H, alScroll = (s) => scrollTo({ top: s * H(), behavior: "instant" });
  const ir = (d) => { const a = scrollDe(d); alScroll(a); if (Math.abs(a - sy) < 1.6) return; brinco = { de: sy, a, t: 0, y: null }; };
  addEventListener("pointermove", (e) => { tx = (e.clientX / m.W) * 2 - 1; ty = 1 - (e.clientY / m.H) * 2; if (e.pointerType === "mouse") F = Math.min(1, F + 0.25); }, oye);
  addEventListener("pointerdown", (e) => { if (e.target.closest?.("a,button")) return; const X = (e.clientX / m.W) * 2 - 1, Y = 1 - (e.clientY / m.H) * 2, d = rayo(X, Y); oc = cam.P.map((v, i) => v + d[i] * 11); onda = 0; }, oye);
  const rayo = (X, Y) => norma(cam.f.map((v, i) => v + cam.r[i] * X * m.T * m.asp + cam.u[i] * Y * m.T));
  capa.addEventListener("focusin", (e) => { const x = textos.find((t) => t.e.contains(e.target)); if (x && x.a < 0.6) ir(x.u); }, oye);

  function cuadro(ms) {
    id = requestAnimationFrame(cuadro); const real = (ms - antes) / 1000; antes = ms; const dt = clamp(real, 0.001, 0.04), i1 = (k) => 1 - Math.exp(-dt * k); calidad(real);
    const so = clamp(scrollY / m.H, 0, LARGO), an = sy; espera = Math.max(0, espera - dt);
    if (brinco) { // salto desde el menú: hiperespacio hasta el destino
      brinco.t += dt / 1.1; const t = clamp(brinco.t), e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(2 - 2 * t, 3) / 2; sy = lerp(brinco.de, brinco.a, e); brinco.y ??= so;
      if (t >= 1 || Math.abs(so - brinco.y) > 0.02) brinco = null;
    } else sy = an + clamp((so - an) * i1(4.2), -dt * 9, dt * 9);
    u = paradaEn(sy); V = lerp(V, Math.min(1, Math.abs(sy - an) / dt / 5), 0.1); mx = lerp(mx, tx, i1(5)); my = lerp(my, ty, i1(5)); F *= Math.exp(-dt * 1.6); onda += dt; fase = (fase + dt * 0.55) % 1;
    const des = curva(r.p, 0, Math.min(u + 0.02, HORAS.length + 9), [0, 0, 0])[0] - curva(r.p, 0, u, [0, 0, 0])[0]; bal = lerp(bal, brinco ? 0 : clamp(-des * 4, -0.14, 0.14) * V, 0.06);
    cam = camara(u, mx, my, bal);
    const z = brinco ? formaEn(paradaEn(brinco.a)) : formaEn(u), fb = formas[z], fa = brinco ? fb : formas[Math.max(0, z - 1)] ?? fb, volando = !fb || espera > 0 || (brinco && brinco.t < 0.62);
    wk = clamp(wk + (volando ? dt / 0.22 : -dt / 0.4)); if (fb) ultima = [fa, fb]; const [a, b] = ultima ?? [], P = brinco ? 1 : z ? clamp((u - HORAS[z][0]) / (HORAS[z][1] - HORAS[z][0])) : 1;

    gl.useProgram(fis.p); const U = fis.u, d = rayo(mx, my), v3 = (k, v) => gl.uniform3f(k, v[0], v[1], v[2]);
    gl.disable(gl.BLEND); gl.viewport(0, 0, LADO, LADO); if (b) { pon(3, a.p); pon(4, b.p); pon(5, a.c); pon(6, b.c); } else for (const i of [3, 4]) pon(i, null);
    gl.uniform1f(U.P, P); gl.uniform1f(U.t, (ms / 1000) % 500); gl.uniform1f(U.F, F); gl.uniform1f(U.V, V); gl.uniform1f(U.onda, onda); gl.uniform1f(U.salto, wk); gl.uniform1f(U.fase, fase); v3(U.ro, cam.P); v3(U.rd, d); v3(U.oc, oc); v3(U.cP, cam.P); v3(U.cR, cam.r); v3(U.cU, cam.u); v3(U.cF, cam.f);
    const pasos = dt > 0.022 ? 2 : 1; gl.uniform1f(U.dt, dt / pasos);
    for (let k = 0; k < pasos; k++) { A.t.forEach((x, i) => pon(i, x)); gl.bindFramebuffer(gl.FRAMEBUFFER, B.f); gl.drawArrays(gl.TRIANGLES, 0, 3); [A, B] = [B, A]; }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, lienzo.width, lienzo.height);
    const n = noche(u), fondo = mezcla(PAPEL, NOCHE, n); gl.clearColor(...fondo, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(pun.p); const O = pun.u; A.t.forEach((x, i) => pon(i, x)); v3(O.tinta, mezcla(TINTA, LUZ, n)); v3(O.cP, cam.P); v3(O.cR, cam.r); v3(O.cU, cam.u); v3(O.cF, cam.f);
    gl.uniform1i(O.cada, cada); gl.uniform1f(O.asp, m.asp); gl.uniform1f(O.T, m.T); gl.uniform1f(O.H, (m.F * lienzo.height) / m.H); gl.uniform1f(O.tam, (a ? lerp(a.tam, b.tam, P) : 0.026) * (cada > 1 ? 1.35 : 1)); gl.uniform1f(O.op, a ? lerp(a.op, b.op, P) : 0.8); gl.uniform1f(O.foco, cam.foco);
    gl.drawArrays(gl.POINTS, 0, Math.floor(N / cada));

    pintaTextos(cam, brinco ? suave(0.8, 1, brinco.t) : 1);
    const to = n > 0.5 ? "noche" : "papel", s = brinco ? seccionEn(paradaEn(brinco.a)) : seccionEn(u); if (to !== tono || s.id !== sec) { tono = to; sec = s.id; alCambiar(s, tono); }
  }

  // ---------- vida
  const mira = new ResizeObserver(() => {
    const W = lienzo.clientWidth, Hn = lienzo.clientHeight; if (!W || !Hn || (W === m.W && Hn === m.H)) return;
    const nueva = medidas(W, Hn), rehaz = nueva.alto !== m.alto || (nueva.alto && Math.abs(nueva.asp - m.asp) > 0.12); m = nueva; r = paradas(m); talla(); coloca(); brinco = null; alScroll(sy); if (rehaz) { ultima = null; tira(); construye(); }
  });
  lienzo.addEventListener("webglcontextlost", (e) => { e.preventDefault(); alPerder(); }, { signal: vida.signal });
  talla(); coloca(); mira.observe(lienzo); alScroll(sy); document.fonts.ready.then(() => !vida.signal.aborted && coloca()); pintaTextos(cam, 1); gl.clearColor(...mezcla(PAPEL, NOCHE, noche(u)), 1); gl.clear(gl.COLOR_BUFFER_BIT);
  id = requestAnimationFrame(function espera(t) { if (!compilado()) { id = requestAnimationFrame(espera); return; } try { prepara(); } catch { alFallar(); return; } construye(); antes = t; cuadro(t + 16); });

  return {
    ir,
    datos(l) { dias = l; coloca(); if (fis) construye(); },
    aterriza() { cancelAnimationFrame(id); vida.abort(); mira.disconnect(); tira(); for (const e of [A, B]) { gl.deleteFramebuffer(e.f); e.t.forEach((x) => gl.deleteTexture(x)); } gl.deleteProgram(pFis); gl.deleteProgram(pPun); gl.deleteVertexArray(vao); for (const x of textos) { x.e.removeAttribute("style"); x.e.classList.remove("lejos"); } },
  };
}
