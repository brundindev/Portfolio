import { $, $$, d, icono, rico, fuera, actividad, bucle, programa, calidad, selector, clamp, lerp, calma } from "../comun/base.js";

// Una sola sustancia. No hay secciones ni scroll: el líquido se parte, se junta y se convierte en cada cosa.
const ORDEN = [["inicio", "Inicio"], ["presentacion", "Presentación"], ["yo", "Sobre mí"], ["habilidades", "Habilidades"], ["proyectos", "Proyectos"], ["dias", "Actividad"], ["cv", "Currículum"], ["contacto", "Contacto"]];
const TITULO = { inicio: ["BRUNDINDEV"], presentacion: ["Permíteme", "presentarme"], yo: ["Conoce", "quien soy"], habilidades: ["Habilidades", "profesionales"], proyectos: ["Mis proyectos", "recientes"], dias: ["Días que", "codifico"], cv: ["Currículum"], contacto: ["Encuéntrame", "en"] };
const ex = d.experiencia;
$("#app").innerHTML = `<canvas id="gl" aria-hidden="true"></canvas>
<nav class="menu" aria-label="Principal">${ORDEN.map(([k, t]) => `<button data-ir="${k}">${t}</button>`).join("")}</nav>
<main>
<section data-e="inicio"><h1 class="hola"><span class="oculto">¡Hola! Soy BRUNDINDEV</span><span aria-hidden="true">¡Hola! 👋🏻 Soy</span></h1><ul class="roles">${d.roles.map((r) => `<li>${r}</li>`).join("")}</ul></section>
<section data-e="presentacion"><h2 class="oculto">Permíteme presentarme</h2><div class="col grande">${d.presentacion.map((p) => `<p>${rico(p)}</p>`).join("")}</div></section>
<section data-e="yo"><h2 class="oculto">Conoce quien soy</h2><div class="col grande">${d.sobreMi.map((p) => `<p>${rico(p)}</p>`).join("")}<p>${d.aficionesIntro}</p><blockquote>“${d.cita}”<footer>brundindev</footer></blockquote></div></section>
<section data-e="habilidades"><h2 class="oculto">Habilidades profesionales</h2><p class="nota uso">Herramientas que uso</p><p class="nota pie-n">Coge una gota y lánzala.</p></section>
<section data-e="proyectos"><h2 class="oculto">Mis proyectos recientes</h2><p class="nota pro">Aquí hay algunos proyectos en los que he trabajado recientemente. Toca una gota.</p><div class="ficha" aria-live="polite"></div></section>
<section data-e="dias"><h2 class="oculto">Días que codifico</h2><p class="total">Mi actividad en GitHub</p></section>
<section data-e="cv"><h2 class="oculto">Currículum</h2><div class="col largo" tabindex="0"><p><a class="btn" href="${d.cv}" download>Descargar CV</a></p>
 <div data-g="0"><h3>Experiencia laboral</h3><h4>${ex.empresa}</h4><p>${ex.puesto}. ${ex.fecha}. ${ex.lugar}</p><p>${ex.texto}</p><h4>Conocimientos adquiridos</h4><ul class="lista">${ex.aprendido.map((x) => `<li>${x}</li>`).join("")}</ul><p>${ex.cierre}</p></div>
 <div data-g="1"><h3>Educación</h3>${d.educacion.map(([c, t, f, l]) => `<div class="e"><h4>${c}</h4><p>${t}<br>${f}. ${l}</p></div>`).join("")}</div>
 <div data-g="2"><h3>Skills técnicas</h3><dl>${d.tecnicas.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl></div></div></section>
<section data-e="contacto"><h2 class="oculto">Encuéntrame en</h2><p class="nota con">Siéntete libre de conectar conmigo</p><p class="pie"><span>Designed and Developed by @brundindev</span><a href="${d.repo}" ${fuera}>Código de esta web</a><span>Copyright © ${new Date().getFullYear()} BD</span></p></section>
</main><div id="etiquetas"></div>`;
selector(6);

// ---------- imágenes que viven dentro de las gotas (atlas de 6×5)
const LA = 6, TA = 340, atlas = document.createElement("canvas"); atlas.width = LA * TA; atlas.height = 5 * TA; const ax = atlas.getContext("2d");
const celda = (i) => [(i % LA) * TA, Math.floor(i / LA) * TA], carga = (s) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = s; });
const T_PRO = 0, T_YO = 6, T_ICO = 7, ICONOS = [...d.habilidades, ...d.herramientas, ...d.redes].map((x) => x[0]);
const COL = { js: "#f0c419", vue: "#2fae72", react: "#119cc4", node: "#5a9a37", mongo: "#2f9a4c", go: "#10a3c7", git: "#ea4a2a", firebase: "#f58a07", postgres: "#336791", python: "#2f6da3", java: "#d9601a", cpp: "#2a5db0", vscode: "#1c7fd0", postman: "#f2622e" };
async function llenaAtlas() {
  const doc = new DOMParser().parseFromString(await (await fetch(new URL("../comun/iconos.svg", import.meta.url))).text(), "image/svg+xml");
  await Promise.all([
    ...d.proyectos.map(async (p, i) => { const im = await carga(p.img), [x, y] = celda(T_PRO + i); if (im) { ax.imageSmoothingQuality = "high"; ax.drawImage(im, 150, 142, 200, 200, x, y, TA, TA); } }),
    (async () => { const im = await carga(d.avatar), [x, y] = celda(T_YO); if (im) ax.drawImage(im, x + TA * 0.042, y, TA * 0.916, TA); })(),
    ...ICONOS.map(async (id, i) => { const s = doc.getElementById(id), [x, y] = celda(T_ICO + i), c = COL[id] ?? "#101114"; ax.clearRect(x, y, TA, TA);
      const im = await carga("data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="${s.getAttribute("viewBox")}" fill="${s.getAttribute("fill") === "none" ? "none" : c}" stroke="${s.getAttribute("stroke") === "currentColor" ? c : "none"}" stroke-width="${s.getAttribute("stroke-width") ?? 0}" color="${c}">${s.innerHTML}</svg>`));
      if (im) ax.drawImage(im, x + 85, y + 85, 170, 170); }),
  ]); subeAtlas();
}

// ---------- estados: dónde va cada gota. x en alturas de pantalla desde el centro, y hacia arriba
let AR = innerWidth / innerHeight, semanas = null, abierto = -1, paso = 0; const alto = () => AR < 0.95;
const E = {
  inicio: (t) => Array.from({ length: 7 }, (_, i) => { const a = t * (0.23 + i * 0.035) + i * 1.9; return { x: Math.cos(a) * AR * (0.13 + 0.035 * i), y: Math.sin(a * 1.31) * (alto() ? 0.1 : 0.15) + (alto() ? 0.03 : 0), r: (alto() ? 0.018 : 0.075) + (alto() ? 0.008 : 0.02) * Math.sin(i * 2.4 + t * 0.5) + (i ? 0 : alto() ? 0.02 : 0.045) }; }),
  presentacion: (t) => { const p = Math.pow(Math.max(0, Math.sin(t * 3.1)), 8) * 0.09 + Math.pow(Math.max(0, Math.sin(t * 3.1 - 0.7)), 10) * 0.05, s = (alto() ? 0.0062 : 0.0142) * (1 + p), cx = alto() ? 0.13 * AR : AR * 0.27, cy = alto() ? 0.185 : 0;
    return Array.from({ length: 28 }, (_, i) => { const fu = i < 20, a = (fu ? i / 20 : (i - 20) / 8) * 6.2832, k = fu ? 0.93 : 0.5; return { x: cx + 16 * Math.pow(Math.sin(a), 3) * s * k, y: cy + (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * s * k, r: s * (fu ? 3.1 : 4.6) }; }); },
  yo: (t) => { const c = alto() ? [0.2 * AR, 0.15, 0.092] : [AR * 0.2, 0.02, 0.25], f = alto() ? 0.045 : 0.082; return [{ x: c[0], y: c[1], r: c[2], t: T_YO }, ...d.aficiones.map((n, i) => { const a = alto() ? [2.55, 3.2, 3.85][i] : [0.75, -0.15, -1.05][i], R = alto() ? 0.155 : 0.35 + 0.012 * Math.sin(t + i * 2); return { x: c[0] + Math.cos(a) * R * (alto() ? 0.95 : 1), y: c[1] + Math.sin(a) * R, r: f, n, k: "in" }; })]; },
  habilidades: (t) => [...d.habilidades.map(([, n], i) => { const cl = alto() ? 4 : 6, x = i % cl, y = Math.floor(i / cl); return { x: ((x + 0.5) / cl - 0.5) * AR * (alto() ? 0.94 : 0.74) + (alto() ? 0 : -AR * 0.08 + (y % 2) * 0.05), y: (alto() ? 0.17 - y * 0.125 : 0.07 - y * 0.27) + 0.012 * Math.sin(t * 0.9 + i * 1.7), r: alto() ? 0.043 : 0.092, t: T_ICO + i, n, k: "ba", suelto: 1 }; }),
    ...d.herramientas.map(([, n], i) => ({ x: alto() ? ((i + 0.5) / 5 - 0.5) * AR * 0.95 : AR * 0.41 + (i % 2) * 0.09 - 0.045, y: (alto() ? -0.29 : 0.285 - i * 0.16) + 0.01 * Math.sin(t + i * 2.1), r: alto() ? 0.036 : 0.066, t: T_ICO + 12 + i, n, k: "ba", suelto: 1 }))],
  proyectos: (t) => d.proyectos.map((p, i) => { const o = { t: T_PRO + i, n: p.titulo, k: "ba", i, boton: 1 };
    if (abierto < 0) return alto() ? { ...o, x: (i % 2 - 0.5) * AR * 0.48, y: 0.14 - Math.floor(i / 2) * 0.2 + (i % 2) * 0.02 + 0.006 * Math.sin(t + i), r: 0.078 } : { ...o, x: (i > 2 ? [-0.375, -0.15, 0.075] : [-0.05, 0.17, 0.385])[i % 3] * AR, y: (i > 2 ? [-0.17, -0.22, -0.215] : [0.12, 0.13, 0.14])[i % 3] + 0.012 * Math.sin(t * 0.8 + i * 1.3), r: 0.14 + (i % 2) * 0.01 };
    if (i === abierto) return alto() ? { ...o, n: "", x: 0, y: 0.145, r: 0.15 } : { ...o, n: "", x: -AR * 0.25, y: -0.135, r: 0.29 };
    const j = i > abierto ? i - 1 : i; return alto() ? { ...o, n: "", x: ((j + 0.5) / 5 - 0.5) * AR * 0.86, y: -0.334, r: 0.027 } : { ...o, n: "", x: AR * 0.08 + j * 0.135, y: -0.36, r: 0.05 }; }),
  dias: (t) => { const s = semanas ?? Array(53).fill(0), mx = Math.max(1, ...s); return s.map((n, i) => { const v = Math.sqrt(n / mx), a = (i + 0.5) / s.length - 0.5; return { x: a * AR * 0.93, y: (alto() ? -0.03 : -0.13) + Math.sin(i * 0.34 + t * 0.9) * (0.035 + 0.05 * v), r: Math.min(alto() ? 0.03 : 0.1, 0.008 + v * (alto() ? 0.028 : 0.088)) }; }); },
  cv: (t) => Array.from({ length: 9 }, (_, i) => { const g = Math.floor(i / 3), on = g === paso; return alto() ? { x: (g - 1) * 0.12 + (i % 3 - 1) * 0.02, y: 0.24 + 0.008 * Math.sin(t * 1.4 + i * 2), r: on ? 0.036 : 0.014 } : { x: -AR * 0.29 + Math.sin(t * 0.7 + i * 2.1) * (on ? 0.075 : 0.015), y: 0.1 - g * 0.21 + Math.cos(t * 0.8 + i * 2.1) * (on ? 0.06 : 0.012), r: on ? 0.09 : 0.026 }; }),
  contacto: (t) => d.redes.map(([, n, u], i) => ({ x: alto() ? (i % 2 - 0.5) * AR * 0.46 : (i - 1.5) * AR * 0.225, y: (alto() ? 0.12 - Math.floor(i / 2) * 0.235 : -0.1 + (i % 2) * 0.05) + 0.012 * Math.sin(t + i * 1.6), r: alto() ? 0.092 : 0.165, t: T_ICO + 17 + i, n, u, k: "ba" })),
};

// ---------- física
const MAX = 60, gotas = []; let estado = "", etiq = [], mx = 0, my = -0.2, cx = 0, cy = -0.2, pr = 0, agarrada = null, ax0 = 0, ay0 = 0;
const caja = $("#etiquetas");
function cambia(k, forzar) {
  if (!E[k] || (k === estado && !forzar)) return; if (k !== "proyectos" || !forzar) abierto = -1;
  const antes = estado; estado = k; $$("main section").forEach((s) => { const si = s.dataset.e === k; s.classList.toggle("on", si); s.inert = !si; }); $$("[data-ir]").forEach((b) => { b.toggleAttribute("aria-current", b.dataset.ir === k); if (b.dataset.ir === k) b.parentElement.scrollTo({ left: b.offsetLeft - innerWidth / 2 + b.offsetWidth / 2, behavior: "smooth" }); }); document.documentElement.dataset.e = k; delete document.documentElement.dataset.ab;
  if (antes !== k) { titulo(k); history.replaceState(null, "", k === "inicio" ? "#" : "#" + k); }
  const m = E[k](performance.now() / 1000);
  // las gotas que faltan nacen de la más cercana; las que sobran se funden con otra
  m.forEach((o, i) => { if (!gotas[i]) { const c = gotas.length ? gotas.reduce((a, b) => (Math.hypot(b.x - o.x, b.y - o.y) < Math.hypot(a.x - o.x, a.y - o.y) && b.r > 0.02 ? b : a)) : { x: 0, y: 0 }; gotas[i] = { x: c.x, y: c.y, vx: 0, vy: 0, r: 0.004, tx: -1, a: 0 }; } });
  caja.replaceChildren(); etiq = m.map((o, i) => { if (!o.n && !o.boton) return null; const e = document.createElement(o.u ? "a" : o.boton ? "button" : "span"); e.className = "et " + (o.k ?? ""); if (o.u) { e.href = o.u; e.target = "_blank"; e.rel = "noopener noreferrer"; } e.innerHTML = `<b>${d.proyectos[o.i]?.titulo ?? o.n}</b>`; if (o.boton) e.onclick = () => abre(o.i); caja.append(e); return e; });
}
function abre(i) {
  abierto = abierto === i ? -1 : i; const p = d.proyectos[abierto]; document.documentElement.toggleAttribute("data-ab", !!p);
  if (p) { $(".ficha").innerHTML = `<h3>${p.titulo}</h3><p>${p.texto}</p><p class="acc"><a class="btn" href="${p.demo}" ${fuera}>Demo</a><a href="${p.github}" ${fuera}>${icono("github")} GitHub</a><button class="vol">Volver</button></p>`; $(".vol").onclick = () => abre(abierto); }
}
$$("[data-ir]").forEach((b) => (b.onclick = () => cambia(b.dataset.ir)));
const aPlano = (e) => [(e.clientX / innerWidth - 0.5) * AR, 0.5 - e.clientY / innerHeight];
addEventListener("pointermove", (e) => { [mx, my] = aPlano(e); pr = 1; if (agarrada) agarrada.mov += Math.abs(e.movementX) + Math.abs(e.movementY); }, { passive: true });
addEventListener("pointerdown", (e) => { if (e.target.closest(".menu,.selector,.col,.ficha a,.vol")) return; [mx, my] = aPlano(e); let b = null, D = 9; gotas.forEach((g, i) => { const l = Math.hypot(g.x - mx, g.y - my) - g.r; if (g.r > 0.02 && l < 0.012 && l < D) { D = l; b = i; } }); if (b != null) { agarrada = { i: b, mov: 0 }; document.documentElement.classList.add("cogida"); } else { for (const g of gotas) { const x = g.x - mx, y = g.y - my, l = Math.hypot(x, y) + 0.05, f = 0.16 / l; g.vx += x / l * f; g.vy += y / l * f; } } });
addEventListener("pointerup", () => { document.documentElement.classList.remove("cogida"); if (agarrada && agarrada.mov < 6) { const o = E[estado](0)[agarrada.i]; if (o?.boton) abre(o.i); else if (o?.u) etiq[agarrada.i]?.click(); } agarrada = null; }); addEventListener("pointercancel", () => { agarrada = null; });
// evita el doble disparo cuando se pulsa la propia etiqueta
caja.addEventListener("pointerdown", (e) => e.stopPropagation());
let rueda = 0; const mueve = (n) => { const i = ORDEN.findIndex((o) => o[0] === estado); cambia(ORDEN[clamp(i + n, 0, ORDEN.length - 1)][0]); };
addEventListener("wheel", (e) => { const l = e.target.closest(".col"); if (l && l.scrollHeight > l.clientHeight + 4 && !(e.deltaY < 0 ? l.scrollTop <= 0 : l.scrollTop + l.clientHeight >= l.scrollHeight - 2)) return; const t = performance.now(); if (t - rueda < 850 || Math.abs(e.deltaY) < 14) return; rueda = t; mueve(Math.sign(e.deltaY)); }, { passive: true });
addEventListener("keydown", (e) => { if (e.key === "Escape" && abierto >= 0) abre(abierto); else if (!e.target.closest(".largo") && ["ArrowRight", "ArrowDown", "PageDown"].includes(e.key)) mueve(1); else if (!e.target.closest(".largo") && ["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key)) mueve(-1); });
let toque = null; addEventListener("touchstart", (e) => { toque = e.target.closest(".col,.menu") || agarrada ? null : [e.touches[0].clientX, e.touches[0].clientY]; }, { passive: true }); addEventListener("touchend", (e) => { if (!toque || agarrada?.mov > 6) return; const y = e.changedTouches[0].clientY - toque[1]; if (Math.abs(y) > 90) mueve(-Math.sign(y)); }, { passive: true });
$(".largo").addEventListener("scroll", (e) => { const c = e.currentTarget, y = c.getBoundingClientRect().top + c.clientHeight * 0.4; paso = c.scrollTop + c.clientHeight > c.scrollHeight - 8 ? 2 : $$("[data-g]", c).filter((x) => x.getBoundingClientRect().top < y).length - 1; paso = Math.max(0, paso); }, { passive: true });

// ---------- pintura
const lienzo = $("#gl"), gl = lienzo.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" });
const FS = `#version 300 es
precision highp float;out vec4 o;uniform vec2 R;uniform float T,K,X;uniform int N;uniform vec4 B[${MAX}];uniform vec2 C[${MAX}];uniform sampler2D W1,W2,S;
vec3 papel(vec2 p){vec2 u=vec2(p.x/(R.x/R.y)+.5,p.y+.5);vec3 c=mix(vec3(.905,.918,.940),vec3(.955,.960,.972),smoothstep(-.5,.6,p.y+p.x*.25));float a=mix(texture(W1,u).a,texture(W2,u).a,X);return mix(c,vec3(.072,.078,.110),a);}
vec3 esp(float t){return .5+.5*cos(6.2832*(t+vec3(.02,.36,.62)));}
void main(){vec2 p=(gl_FragCoord.xy-.5*R)/R.y;float s=0.,m=0.,rm=0.;vec2 g=vec2(0.);int b=0;
 for(int i=0;i<N;i++){vec2 v=p-B[i].xy;float l=length(v)+1e-5;float w=exp(-K*(l-B[i].z));s+=w;g+=w*v/l;rm+=w*B[i].z;if(w>m){m=w;b=i;}}
 float D=-log(s+1e-30)/K;g/=s;rm/=s;float px=1./R.y;
 vec3 c=papel(p);c*=1.-.20*exp(-max(D+.012,0.)*22.)*smoothstep(-.02,.0,D+.02);
 c*=1.-.10*exp(-max(D,0.)*70.);
 if(D<px*1.5){
  float h=clamp(-D/(rm*.95+.004),0.,1.),k=sqrt(max(0.,1.-(1.-h)*(1.-h)));vec3 n=normalize(vec3(g*(1.-h)*1.02,k+.03));
  float fr=pow(1.-n.z,2.6);vec2 q=n.xy*(.16+.55*rm)*(1.-.35*k);
  vec3 v=vec3(papel(p-q*.92).r,papel(p-q).g,papel(p-q*1.09).b);
  float te=n.x*.38+n.y*.55+h*.55+T*.035+p.x*.35;vec3 ir=esp(te);
  v=mix(v,v*(.62+.55*ir),.30+.45*fr);v+=ir*fr*.34;
  float ti=C[b].x;if(ti>-.5){float pu=smoothstep(.45,.92,m/s)*C[b].y;vec2 e=(p-B[b].xy)/B[b].z;float r2=dot(e,e);e*=(.80+.20*r2);vec2 uv=clamp(e*.5+.5,.006,.994);vec2 ce=vec2(mod(ti,6.),floor(ti/6.));vec4 t=texture(S,(ce+vec2(uv.x,1.-uv.y))/vec2(6.,5.));v=mix(v,t.rgb/max(t.a,.01),t.a*pu*(1.-.55*fr));}
  vec3 lu=normalize(vec3(-.45,.75,.62));float sp=pow(max(dot(reflect(vec3(0.,0.,-1.),n),lu),0.),46.);float cu=smoothstep(.62,.70,n.y)*smoothstep(.96,.80,n.y)*smoothstep(.55,.25,abs(n.x+.1));
  v+=sp*1.1+cu*.42;v-=.20*smoothstep(-.35,-.95,n.y)*(1.-fr);v=mix(v,vec3(.10,.10,.16),.42*smoothstep(.80,1.,1.-n.z));v+=vec3(1.,.96,.9)*.30*smoothstep(-.55,-.9,n.y)*h*4.*(1.-h);
  c=mix(c,v,smoothstep(px*1.2,-px*1.2,D));}
 o=vec4(c,1.);}`;
let u, q = 1, W = [], cara = 0, X = 1;
const textura = (i, src) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, W[i] ??= gl.createTexture()); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, i < 2); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); };
const subeAtlas = () => textura(2, atlas);
function dibuja(k) {
  const e = Math.min(devicePixelRatio || 1, 2), c = document.createElement("canvas"), w = c.width = innerWidth * e, h = c.height = innerHeight * e, x = c.getContext("2d"), L = TITULO[k], v = h > w * 1.05; x.fillStyle = "#000";
  const f = (t) => { x.font = `900 ${t}px Mona`; x.fontStretch = "expanded"; x.letterSpacing = `${-t * 0.04}px`; }; f(100); const an = Math.max(...L.map((l) => x.measureText(l).width));
  if (k === "inicio") { const t = 100 * w * 0.955 / an; f(t); const m = x.measureText(L[0]); x.fillText(L[0], (w - m.width) / 2, h * (v ? 0.47 : 0.5) + m.actualBoundingBoxAscent / 2); }
  else { const t = Math.min(100 * w * (v ? 0.88 : 0.47) / an, h * (v ? 0.062 : 0.118)); f(t); L.forEach((l, i) => x.fillText(l, w * (v ? 0.05 : 0.032), h * (v ? 0.085 : 0.095) + t * (0.72 + i * 0.94))); }
  return c;
}
function titulo(k) { if (!u) return; cara = 1 - cara; textura(cara, dibuja(k)); X = 0; }
const talla = () => { const e = Math.min(devicePixelRatio || 1, 1.6) * q; lienzo.width = innerWidth * e; lienzo.height = innerHeight * e; gl.viewport(0, 0, lienzo.width, lienzo.height); AR = innerWidth / innerHeight; };
({ u } = programa(gl, "#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0.,1.);}", FS)); gl.bindVertexArray(gl.createVertexArray());
talla(); await document.fonts.load('900 100px "Mona"'); const vacio = document.createElement("canvas"); vacio.width = vacio.height = 2; [0, 1, 2].forEach((i) => textura(i, vacio)); gl.uniform1i(u.S, 2);
cambia(E[location.hash.slice(1)] ? location.hash.slice(1) : "inicio"); llenaAtlas();
let esp; addEventListener("resize", () => { talla(); clearTimeout(esp); esp = setTimeout(() => textura(cara, dibuja(estado)), 120); });
actividad().then((dias) => { if (!dias) return; const o = new Date(dias[0].fecha + "T00:00Z").getUTCDay(), s = []; dias.forEach((x, i) => { const k = Math.floor((i + o) / 7); s[k] = (s[k] ?? 0) + x.n; }); semanas = s.slice(0, 53); $(".total").innerHTML = `<b>${dias.reduce((a, x) => a + x.n, 0)}</b> contribuciones en el último año. Cada gota es una semana.`; });

const B = new Float32Array(MAX * 4), C = new Float32Array(MAX * 2), cal = calidad(1, 0.45, (x) => { q = x; talla(); }); let K = 26;
bucle((t, dt) => {
  cal(dt); X = Math.min(1, X + dt / 0.55); const obj = E[estado](t), n = obj.length, pasos = calma.matches ? 40 : 2, h = Math.min(dt, 0.033) / 2;
  for (let z = 0; z < pasos; z++) {
    cx = lerp(cx, mx, 1 - Math.exp(-h * 9)); cy = lerp(cy, my, 1 - Math.exp(-h * 9)); pr = Math.max(0, pr - h * 0.35);
    gotas.forEach((g, i) => {
      const o = obj[i] ?? { ...obj[i % n], r: 0, t: undefined, sobra: 1 }, rig = agarrada?.i === i; let ex = o.x, ey = o.y, k = 34, a = 6.2;
      if (rig) { ex = mx; ey = my; k = 190; a = 16; }
      let fx = (ex - g.x) * k, fy = (ey - g.y) * k;
      if (!rig && !o.sobra) { const x = g.x - cx, y = g.y - cy, l = Math.hypot(x, y) + 1e-4, al = g.r + 0.11; if (l < al && !agarrada && estado !== "inicio") { const f = (1 - l / al) * pr * (estado === "dias" ? 26 : 9); fx += x / l * f; fy += y / l * f; } }
      if (o.suelto) for (let j = 0; j < n; j++) if (j !== i) { const x = g.x - gotas[j].x, y = g.y - gotas[j].y, l = Math.hypot(x, y) + 1e-4, su = g.r + gotas[j].r; if (l < su) { fx += x / l * (su - l) * 520; fy += y / l * (su - l) * 520; } }
      g.vx = (g.vx + fx * h) * Math.exp(-a * h); g.vy = (g.vy + fy * h) * Math.exp(-a * h); g.x += g.vx * h; g.y += g.vy * h;
      const enc = !rig && Math.hypot(g.x - mx, g.y - my) < g.r && pr > 0.2 && (o.boton || o.u) ? 1.07 : 1; g.r = lerp(g.r, o.r * enc, 1 - Math.exp(-h * 6));
      if (o.t != null) { if (g.tx !== o.t) { g.a -= h * 5; if (g.a <= 0) { g.tx = o.t; g.a = 0; } } else g.a = Math.min(1, g.a + h * 2.4); } else g.a = Math.max(0, g.a - h * 5);
    });
    for (let i = gotas.length - 1; i >= n; i--) if (gotas[i].r < 0.003) gotas.pop(); else break;
  }
  K = lerp(K, { inicio: alto() ? 46 : 24, presentacion: 62, habilidades: 90, proyectos: 64, dias: 70, contacto: 60, yo: 50, cv: 34 }[estado], 1 - Math.exp(-dt * 2.2));
  let c = 0; for (const g of gotas) { if (c >= MAX - 1) break; const v = Math.hypot(g.vx, g.vy); B.set([g.x, g.y, g.r, v], c * 4); C.set([g.tx, g.a], c * 2); c++; }
  if (pr > 0.01 && !agarrada && matchMedia("(hover:hover)").matches) { B.set([cx, cy, 0.036 * Math.min(1, pr * 3), 0], c * 4); C.set([-1, 0], c * 2); c++; }
  gl.uniform2f(u.R, lienzo.width, lienzo.height); gl.uniform1f(u.T, t % 1000); gl.uniform1f(u.K, K); gl.uniform1i(u.N, c); gl.uniform4fv(u.B, B); gl.uniform2fv(u.C, C); gl.uniform1i(u.W1, 1 - cara); gl.uniform1i(u.W2, cara); gl.uniform1f(u.X, X * X * (3 - 2 * X)); gl.drawArrays(gl.TRIANGLES, 0, 3);
  etiq.forEach((e, i) => { if (!e) return; const g = gotas[i], o = obj[i]; const y = o.k === "ba" ? g.y - g.r - (alto() ? 0.006 : 0.012) : g.y; e.style.transform = `translate3d(${((g.x / AR + 0.5) * innerWidth).toFixed(1)}px,${((0.5 - y) * innerHeight).toFixed(1)}px,0) translate(-50%,${o.k === "ba" ? 0 : -50}%)`; e.classList.toggle("nada", !o.n); });
});
