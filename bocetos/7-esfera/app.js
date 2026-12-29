import { $, $$, d, icono, rico, fuera, actividad, bucle, programa, calidad, selector, clamp, lerp, calma } from "../comun/base.js";

// Todo el portfolio está pegado a una bola hueca que no se acaba nunca. Se lanza, gira en cualquier dirección y se entra en cada pieza.
const ALTO = innerHeight > innerWidth, NC = 9, NF = 10, CEL = ALTO ? 300 : 400;
const BG = "#ff5a36", TI = "#170c14", CL = "#fff4ef", AZ = "#2a35e8", RO = "#ffc2dc", ex = d.experiencia;
const COL = { js: "#f0c419", vue: "#2fae72", react: "#119cc4", node: "#4f9130", mongo: "#2f9a4c", go: "#0f9fc4", git: "#e2401f", firebase: "#f58a07", postgres: "#336791", python: "#2f6da3", java: "#c9500e", cpp: "#2a5db0" };
const X = (f) => f, B = [];
const pieza = (x, y, w, h, c, f, g, pinta, o = {}) => B.push({ x, y, w, h, c, f, g, pinta, ...o });

// ---------- pintado de cada pieza sobre el muro
const muro = document.createElement("canvas"); muro.width = NC * CEL; muro.height = NF * CEL; const m = muro.getContext("2d");
const letra = (t, peso = 800, an = 100) => { m.font = `${peso} ${t}px Anybody`; m.fontStretch = { 75: "condensed", 100: "normal", 125: "expanded", 150: "ultra-expanded" }[an]; m.letterSpacing = `${-t * 0.025}px`; };
function parrafo(t, x, y, an, tam, { peso = 700, st = 100, il = 1.12, max = 99 } = {}) {
  letra(tam, peso, st); const la = Math.max(...t.split(" ").map((p) => m.measureText(p).width)); if (la > an) letra(tam *= an / la, peso, st); let l = "", n = 0; const s = []; for (const p of t.split(" ")) { if (l && m.measureText(l + " " + p).width > an) { s.push(l); l = p; } else l = l ? l + " " + p : p; } s.push(l);
  for (const q of s.slice(0, max)) { m.fillText(q, x, y + tam * 0.8 + n * tam * il); n++; } return y + n * tam * il;
}
function cabe(t, x, y, an, al, st = 150, peso = 900) { letra(100, peso, st); const r = m.measureText(t), k = Math.min(an / r.width, al / r.actualBoundingBoxAscent) * 100; letra(k, peso, st); const q = m.measureText(t); m.fillText(t, x, y + q.actualBoundingBoxAscent); return y + q.actualBoundingBoxAscent; }
const M = CEL * 0.052, U = CEL / 400; // hueco entre piezas y unidad
function pieza2(b) { const x = b.x * CEL + M, y = b.y * CEL + M, w = b.w * CEL - 2 * M, h = b.h * CEL - 2 * M; m.save(); m.clearRect(x - 1, y - 1, w + 2, h + 2); m.beginPath(); m.roundRect(x, y, w, h, 34 * U); m.fillStyle = b.c; m.fill(); m.clip(); m.translate(x, y); m.fillStyle = b.f; b.pinta(w, h, b); m.restore(); }
const P = 34 * U, img = {};
const carga = (s) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = s; });

pieza(0, 0, 4, 2, TI, CL, "presentacion", (w, h) => { m.fillStyle = RO; letra(92 * U, 800, 125); m.fillText("¡Hola! Soy", P, P + 80 * U); m.fillStyle = CL; cabe("BRUNDIN", P, h * 0.27, w - 2 * P, h * 0.3); m.fillStyle = BG; cabe("DEV", P, h * 0.63, w - 2 * P, h * 0.3); });
pieza(4, 0, 2, 2, RO, TI, "yo", (w, h) => { const i = img.avatar; if (i) m.drawImage(i, w * 0.06, h * 0.1, w * 0.88, w * 0.88 * 237 / 217); });
pieza(0, 2, 2, 1, AZ, CL, "presentacion", (w, h, b) => { letra(38 * U, 600); m.fillText("Soy", P, P + 34 * U); parrafo(d.roles[b.rol ?? 0], P, h * 0.36, w - 2 * P, 74 * U, { peso: 900, st: 125, il: 1 }); });
pieza(7, 2, 2, 2, CL, TI, "presentacion", (w, h) => { const y = parrafo("Permíteme presentarme", P, P, w - 2 * P, 84 * U, { peso: 900, st: 125, il: 0.98 }); parrafo(d.presentacion[0].replace(/<[^>]+>|\*\*/g, ""), P, Math.max(y + 40 * U, h * 0.55), w - 2 * P, 46 * U, { peso: 550 }); });
pieza(0, 4, 2, 2, TI, RO, "yo", (w, h) => { parrafo(`“${d.cita}”`, P, P, w - 2 * P, 88 * U, { peso: 900, st: 125, il: 1.02 }); letra(36 * U, 600); m.fillText("brundindev", P, h - P); });
pieza(2, 3, 2, 2, AZ, CL, "dias", (w, h, b) => { letra(54 * U, 900, 125); m.fillText("Días que codifico", P, P + 46 * U); const n = 14, t = (w - 2 * P) / n, l = b.dias; for (let k = 0; k < n * 11; k++) { const q = l?.[l.length - n * 11 + k]; m.fillStyle = ["rgb(255 244 239 / .16)", "#ffc2dc", "#ff9d85", BG, "#ffd84a"][q?.nivel ?? 0]; m.beginPath(); m.roundRect(P + (k % n) * t + 3, h - P - (11 - Math.floor(k / n)) * t + 3, t - 6 * U, t - 6 * U, 9 * U); m.fill(); } });
pieza(4, 5, 2, 1, RO, TI, "experiencia", (w, h) => { letra(36 * U, 650); m.fillText("Experiencia laboral", P, P + 32 * U); parrafo(ex.empresa, P, h * 0.36, w - 2 * P, 80 * U, { peso: 900, st: 125, il: 0.98 }); });
pieza(3, 6, 2, 1, CL, TI, "educacion", (w, h) => { cabe("Educación", P, h * 0.16, w - 2 * P, h * 0.3); parrafo(d.educacion[0][0] + ", " + d.educacion[0][1], P, h * 0.56, w - 2 * P, 38 * U, { peso: 550 }); });
pieza(6, 8, 2, 1, TI, CL, "tecnicas", (w, h) => { cabe("Skills técnicas", P, h * 0.16, w - 2 * P, h * 0.3); parrafo(d.tecnicas.map((x) => x[0]).join(", "), P, h * 0.56, w - 2 * P, 38 * U, { peso: 550, max: 3 }); });
pieza(1, 8, 2, 2, "#ffd84a", TI, "cv", (w, h) => { cabe("CV", P, P * 1.4, w - 2 * P, h * 0.56); letra(62 * U, 800, 125); m.fillText("Descargar", P, h - P * 1.4); });
[[6, 0], [4, 2], [6, 4], [0, 6], [5, 6], [3, 8]].forEach(([x, y], i) => { const p = d.proyectos[i]; pieza(x, y, 3, 2, i % 2 ? TI : CL, i % 2 ? CL : TI, "p" + i, (w, h) => { const im = img["p" + i], H = h - 118 * U; if (im) { m.imageSmoothingQuality = "high"; const e = Math.min(332, 200 * w / H); m.drawImage(im, 84 + (332 - e) / 2, 142, e, 200, 0, 0, w, H); m.fillRect(0, H - 1, w, 5 * U); m.fillStyle = i % 2 ? TI : CL; m.fillRect(0, H, w, h); m.fillStyle = i % 2 ? CL : TI; } letra(66 * U, 900, 125); const an = m.measureText(p.titulo).width; if (an > w - 2 * P) letra(66 * U * (w - 2 * P) / an, 900, 125); m.fillText(p.titulo, P, h - 38 * U); }); });
[[2, 2], [3, 2], [0, 3], [1, 3], [4, 4], [5, 4], [2, 5], [3, 5], [8, 6], [3, 7], [4, 7], [8, 7]].forEach(([x, y], i) => { const [id, n] = d.habilidades[i], osc = i % 3 === 1; pieza(x, y, 1, 1, osc ? COL[id] ?? AZ : i % 3 ? RO : CL, osc && id !== "js" ? CL : TI, "habilidades", (w, h, b) => { const im = img[id + (osc ? "1" : "")]; if (im) m.drawImage(im, w * 0.24, h * 0.13, w * 0.52, h * 0.52); letra(42 * U, 750); m.fillText(n, (w - m.measureText(n).width) / 2, h - P * 1.1); }, { ico: id }); });
pieza(0, 8, 1, 1, AZ, CL, "herramientas", (w, h) => { parrafo("Herramientas que uso", P * 0.8, P, w - P * 1.4, 46 * U, { peso: 900, il: 1.05 }); d.herramientas.forEach(([id], i) => { const im = img[id + "1"], s = w * 0.2; if (im) m.drawImage(im, P * 0.8 + (i % 3) * s * 1.35, h - P * 0.8 - s * (i < 3 ? 2.2 : 1), s, s); }); });
pieza(0, 9, 1, 1, RO, TI, "yo", (w) => { d.aficiones.reduce((y, a) => parrafo(a, P * 0.8, y, w - P * 1.4, 46 * U, { peso: 900, il: 1.02 }) + 18 * U, P); });
[[6, 9], [7, 9], [8, 9], [8, 8]].forEach(([x, y], i) => { const [id, n] = d.redes[i]; pieza(x, y, 1, 1, i % 2 ? AZ : TI, CL, "contacto", (w, h) => { const im = img[id + "1"]; if (im) m.drawImage(im, w * 0.25, h * 0.14, w * 0.5, h * 0.5); letra(44 * U, 800); m.fillText(n, (w - m.measureText(n).width) / 2, h - P * 1.1); }, { u: d.redes[i][2] }); });

// ---------- fichas
const li = (l) => l.map(([i, n]) => `<li>${icono(i)}<span>${n}</span></li>`).join("");
const F = {
  presentacion: ["Permíteme presentarme", d.presentacion.map((p) => `<p>${rico(p)}</p>`).join("") + `<ul class="lista">${d.roles.map((r) => `<li>${r}</li>`).join("")}</ul>`],
  yo: ["Conoce quien soy", d.sobreMi.map((p) => `<p>${rico(p)}</p>`).join("") + `<p>${d.aficionesIntro}</p><ul class="lista">${d.aficiones.map((r) => `<li>${r}</li>`).join("")}</ul><blockquote>“${d.cita}”<footer>brundindev</footer></blockquote>`],
  habilidades: ["Habilidades profesionales", `<ul class="icos">${li(d.habilidades)}</ul>`], herramientas: ["Herramientas que uso", `<ul class="icos">${li(d.herramientas)}</ul>`],
  ...Object.fromEntries(d.proyectos.map((p, i) => ["p" + i, [p.titulo, `<p>${p.texto}</p><p class="acc"><a class="btn" href="${p.demo}" ${fuera}>Demo</a><a href="${p.github}" ${fuera}>${icono("github")} GitHub</a></p>`]])),
  dias: ["Días que codifico", `<p class="total">Mi actividad en GitHub</p><div class="cal" aria-hidden="true"></div>`],
  experiencia: ["Experiencia laboral", `<h3>${ex.empresa}</h3><p>${ex.puesto}. ${ex.fecha}. ${ex.lugar}</p><p>${ex.texto}</p><h3>Conocimientos adquiridos</h3><ul class="lista">${ex.aprendido.map((x) => `<li>${x}</li>`).join("")}</ul><p>${ex.cierre}</p>`],
  educacion: ["Educación", d.educacion.map(([c, t, f, l]) => `<h3>${c}</h3><p>${t}<br>${f}. ${l}</p>`).join("")], tecnicas: ["Skills técnicas", d.tecnicas.map(([a, b]) => `<h3>${a}</h3><p>${b}</p>`).join("")],
  cv: ["Currículum", `<p class="acc"><a class="btn" href="${d.cv}" download>Descargar CV</a></p><p class="acc"><button data-ir="experiencia">Experiencia laboral</button><button data-ir="educacion">Educación</button><button data-ir="tecnicas">Skills técnicas</button></p>`],
  contacto: ["Encuéntrame en", `<p>Siéntete libre de conectar conmigo</p><ul class="icos">${d.redes.map(([i, n, u]) => `<li><a href="${u}" ${fuera}>${icono(i)}<span>${n}</span></a></li>`).join("")}</ul><p>Designed and Developed by @brundindev. <a href="${d.repo}" ${fuera}>Código de esta web</a>. Copyright © ${new Date().getFullYear()} BD</p>`],
};
const MENU = [["presentacion", "Presentación"], ["yo", "Sobre mí"], ["habilidades", "Habilidades"], ["p0", "Proyectos"], ["dias", "Actividad"], ["cv", "Currículum"], ["contacto", "Contacto"]], VUELTA = ["presentacion", "yo", "habilidades", "herramientas", "p0", "p1", "p2", "p3", "p4", "p5", "dias", "cv", "experiencia", "educacion", "tecnicas", "contacto"];
$("#app").innerHTML = `<h1 class="oculto">¡Hola! Soy BRUNDINDEV</h1><canvas id="gl" aria-hidden="true"></canvas><header><button class="logo">brundindev</button><nav aria-label="Principal">${MENU.map(([k, t]) => `<button data-ir="${k}">${t}</button>`).join("")}</nav></header><p class="hola" aria-hidden="true">¡Hola! Soy<br>BRUNDINDEV</p><p class="pista">Arrastra para girar. Toca una pieza para entrar.</p>
<article class="ficha" aria-live="polite" inert><div class="dentro"></div><p class="pasos"><button data-n="-1">Anterior</button><button data-n="1">Siguiente</button><button class="cierra">Volver a la bola</button></p></article>`;
selector(7);
const ficha = $(".ficha"), dentro = $(".dentro"); let calHtml = "", totTxt = "";

// ---------- estado y movimiento
const Q = ALTO ? 0.6 : 0.42, REPO = ALTO ? 0.33 : 0.62; // tamaño de celda respecto al radio, y radio en reposo
let ox = -14, oy = 9, vx = 9, vy = -5, R = 0.02, K = 50, c = 0.01, Fo = 0, ab = null, grupo = "", tx = null, ty = 0, suelta = 1, px = 0, py = 0, dx = 0, dy = 0, hk = 0, hov = null, hact = null, ultimo = 0, sx = 0, sy = 0, hint = 0;
const bolaEn = (X0, Y0) => { let x = (X0 - innerWidth / 2) / innerHeight - dx, y = (Y0 - innerHeight / 2) / innerHeight - dy; const r = Math.hypot(x, y), s = r * K; if (s >= 1) return null; const a = r < 1e-5 ? 1 / c : Math.asin(s) / (r * K * c); return [x * a + ox, y * a + oy]; };
const mod = (a, n) => ((a % n) + n) % n;
function piezaEn(q) { if (!q) return null; const X = mod(q[0], NC), Y = mod(q[1], NF), b = B.find((b) => X >= b.x && X < b.x + b.w && Y >= b.y && Y < b.y + b.h); return b && { b, cx: q[0] - X + b.x + b.w / 2, cy: q[1] - Y + b.y + b.h / 2 }; }
const cercana = (b) => { const x = b.x + b.w / 2, y = b.y + b.h / 2; return { b, cx: x + Math.round((ox - x) / NC) * NC, cy: y + Math.round((oy - y) / NF) * NF }; };
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
let colF = hex(TI), fuga = 0;
function abre(p, saltar) {
  const antes = ab; ab = p; grupo = p.b.g; hact = p; hint ||= 1; document.documentElement.dataset.ab = ""; ficha.inert = false; ficha.classList.remove("on"); clearTimeout(fuga);
  // de una pieza a otra: se aleja, gira y vuelve a entrar
  tx = p.cx; ty = p.cy; suelta = antes || saltar ? 0 : 1; if (antes || saltar) setTimeout(() => (suelta = 1), calma.matches ? 0 : 620);
  fuga = setTimeout(() => { colF = hex(p.b.c); const [t, h] = F[grupo]; dentro.innerHTML = `<h2 tabindex="-1">${t}</h2>${h}`; if (grupo === "dias") { $(".cal", dentro).innerHTML = calHtml; if (totTxt) $(".total", dentro).textContent = totTxt; } ficha.scrollTop = 0; document.documentElement.style.setProperty("--fo", p.b.c); document.documentElement.style.setProperty("--fg", p.b.f); $$("[data-ir]", dentro).forEach(enlaza); ficha.classList.add("on"); $("h2", dentro).focus({ preventScroll: true }); }, calma.matches ? 0 : antes || saltar ? 900 : 380);
  history.replaceState(null, "", "#" + grupo);
}
function cierra() { clearTimeout(fuga); ab = null; tx = null; suelta = 1; ficha.classList.remove("on"); ficha.inert = true; delete document.documentElement.dataset.ab; vx = 0.6; vy = -0.35; history.replaceState(null, "", "#"); }
const ir = (g) => { const b = B.find((b) => b.g === g); if (b) abre(cercana(b), true); }, enlaza = (b) => (b.onclick = () => ir(b.dataset.ir));
$$("[data-ir]").forEach(enlaza); $(".cierra").onclick = cierra; $(".logo").onclick = cierra; $$("[data-n]").forEach((b) => (b.onclick = () => ir(VUELTA[mod(VUELTA.indexOf(grupo) + +b.dataset.n, VUELTA.length)])));
addEventListener("keydown", (e) => { if (e.key === "Escape" && ab) return cierra(); if (ab) return; const k = { ArrowLeft: [-7, 0], ArrowRight: [7, 0], ArrowUp: [0, -7], ArrowDown: [0, 7] }[e.key]; if (k) { vx += k[0]; vy += k[1]; e.preventDefault(); } });
const lz = $("#gl"); let ar = null;
lz.addEventListener("pointerdown", (e) => { if (ab) { ar = { fin: 1 }; return; } lz.setPointerCapture(e.pointerId); ar = { x: e.clientX, y: e.clientY, mov: 0, t: performance.now() }; vx = vy = 0; hov = bolaEn(e.clientX, e.clientY); document.documentElement.classList.add("cogida"); });
lz.addEventListener("pointermove", (e) => { sx = e.clientX; sy = e.clientY; if (!ar || ar.fin) return; const X = e.clientX - ar.x, Y = e.clientY - ar.y, t = performance.now(), h = Math.max(0.008, (t - ar.t) / 1000); ar.x = e.clientX; ar.y = e.clientY; ar.t = t; ar.mov += Math.abs(X) + Math.abs(Y); const k = 1 / (innerHeight * c); ox -= X * k; oy -= Y * k; vx = lerp(vx, clamp(-X * k / h, -34, 34), 0.45); vy = lerp(vy, clamp(-Y * k / h, -34, 34), 0.45); hint ||= 1; });
const fin = (e) => { document.documentElement.classList.remove("cogida"); if (!ar) return; const a = ar; ar = null; if (a.fin) return cierra(); if (e.type === "pointerup" && a.mov < 7) { const p = piezaEn(bolaEn(e.clientX, e.clientY)); if (p) abre(p); } else if (performance.now() - a.t > 90) vx = vy = 0; }; lz.addEventListener("pointerup", fin); lz.addEventListener("pointercancel", fin);
lz.addEventListener("wheel", (e) => { e.preventDefault(); if (ab) { if (Math.abs(e.deltaY) > 30 && performance.now() - ultimo > 700) { ultimo = performance.now(); cierra(); } return; } vx += clamp(e.deltaX, -90, 90) * 0.05; vy += clamp(e.deltaY, -90, 90) * 0.05; hint ||= 1; }, { passive: false });

// ---------- la bola: se calcula entera en cada píxel, por eso no tiene polos ni costuras
const gl = lz.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" });
const FS = `#version 300 es
precision highp float;out vec4 o;uniform vec2 RS,D,O,V,SZ;uniform float K,c,F,HK,T;uniform vec3 BG,CF;uniform vec4 H,FC;uniform sampler2D W;
vec4 toma(vec2 q,vec2 gx,vec2 gy){vec4 t=textureGrad(W,q/SZ,gx/SZ,gy/SZ);
 if(HK>.002){vec2 h=(q-H.xy)/(1.+.075*HK);vec2 L=H.zw;bool dentro=all(lessThan(abs(h),L));bool era=all(lessThan(abs(q-H.xy),L));if(dentro)t=textureGrad(W,(H.xy+h)/SZ,gx/SZ,gy/SZ);else if(era)t=vec4(0.);}
 if(F>.002){vec2 f=abs(q-FC.xy)-FC.zw;t*=mix(1.,step(max(f.x,f.y),0.),F);}return t;}
void main(){vec2 p=(gl_FragCoord.xy-.5*RS)/RS.y;p.y=-p.y;p-=D;float r=length(p)+1e-6;vec2 u=p/r;float px=1./RS.y;
 vec3 fon=mix(BG,CF,F);float hal=exp(-max(r-1./K,0.)*7.);vec3 col=fon*(1.-.16*hal*(1.-F));
 float x0=r*K;if(x0<1.){float a=asin(x0),co=max(sqrt(1.-x0*x0),.07);
  float dentroB=smoothstep(0.,px*1.5*K,1.-x0);
  // interior: la cara de atrás, vista por los huecos
  float ab=3.14159-a;vec2 qb=u*ab/(K*c)+O;float ra=1./co,ta=min(ab/x0,30.);vec2 J1=vec2(ra*u.x*u.x+ta*u.y*u.y,(ra-ta)*u.x*u.y),J2=vec2(J1.y,ra*u.y*u.y+ta*u.x*u.x);
  float s=px/c;vec3 hon=fon*mix(.50,.30,x0);vec4 tb=toma(qb,J1*s,J2*s);vec3 at=mix(hon,hon*.35+tb.rgb*.30,tb.a);
  // canto de las piezas: varias capas hacia dentro
  vec3 z=at;float g=.011;for(int i=6;i>=1;i--){float e=1.-g*float(i),x=x0/e;if(x>=1.)continue;float A=asin(x);vec4 t=toma(u*A/(K*c)+O,J1*s*.6,J2*s*.6);z=mix(z,(t.a>.01?t.rgb/t.a:vec3(0.))*mix(.30,.52,1.-float(i)/6.),t.a);}
  ta=a/x0;J1=vec2(ra*u.x*u.x+ta*u.y*u.y,(ra-ta)*u.x*u.y);J2=vec2(J1.y,ra*u.y*u.y+ta*u.x*u.x);vec2 q=u*a/(K*c)+O;
  vec4 t=toma(q,J1*s,J2*s);if(dot(V,V)>1e-5){t.r=toma(q+V,J1*s,J2*s).r;t.b=toma(q-V,J1*s,J2*s).b;}
  vec3 n=vec3(u*x0,co);float lu=.80+.26*max(0.,dot(n,normalize(vec3(-.45,-.6,.8))));float br=pow(max(0.,dot(reflect(vec3(0.,0.,-1.),n),normalize(vec3(-.5,-.75,.55)))),14.)*.20;float fr=pow(1.-co,3.)*.30;
  float curv=smoothstep(.02,.5,K*.3);lu=mix(1.,lu,curv);
  z=t.rgb*lu+(br+fr)*t.a*curv+z*(1.-t.a);
  // cuando se entra en una pieza, el resto de la bola se disuelve en su color
  float cu=max(t.a,1.-F);z=mix(mix(fon,z,cu),t.rgb+fon*(1.-t.a),F);col=mix(col,z,dentroB);}
 o=vec4(col,1.);}`;
const { u } = programa(gl, "#version 300 es\nvoid main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}", FS); gl.bindVertexArray(gl.createVertexArray());
const te = gl.createTexture(), an = gl.getExtension("EXT_texture_filter_anisotropic"); gl.bindTexture(gl.TEXTURE_2D, te); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); if (an) gl.texParameteri(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8); gl.texStorage2D(gl.TEXTURE_2D, 11, gl.RGBA8, muro.width, muro.height);
let sucio = true; const pintaTodo = () => { B.forEach(pieza2); sucio = true; };
let q = 1; const talla = () => { const e = Math.min(devicePixelRatio || 1, 2) * q; lz.width = innerWidth * e; lz.height = innerHeight * e; gl.viewport(0, 0, lz.width, lz.height); }; talla(); addEventListener("resize", talla);
await document.fonts.load('900 100px "Anybody"'); pintaTodo();
(async () => { // iconos y capturas
  const doc = new DOMParser().parseFromString(await (await fetch(new URL("../comun/iconos.svg", import.meta.url))).text(), "image/svg+xml");
  const svg = (id, k) => { const s = doc.getElementById(id); return carga("data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="${s.getAttribute("viewBox")}" fill="${s.getAttribute("fill") === "none" ? "none" : k}" stroke="${s.getAttribute("stroke") === "currentColor" ? k : "none"}" stroke-width="${s.getAttribute("stroke-width") ?? 0}" color="${k}">${s.innerHTML}</svg>`)); };
  const ids = [...new Set([...d.habilidades, ...d.herramientas, ...d.redes].map((x) => x[0]))];
  await Promise.all([carga(d.avatar).then((i) => (img.avatar = i)), ...d.proyectos.map((p, i) => carga(p.img).then((x) => (img["p" + i] = x))), ...ids.flatMap((id) => [svg(id, COL[id] ?? TI).then((i) => (img[id] = i)), svg(id, id === "js" ? TI : CL).then((i) => (img[id + "1"] = i))])]);
  pintaTodo(); document.documentElement.dataset.listo = "1"; if (F[location.hash.slice(1)]) setTimeout(() => ir(location.hash.slice(1)), 900);
})();
actividad().then((l) => { if (!l) return; const b = B.find((b) => b.g === "dias"); b.dias = l; pieza2(b); sucio = true; totTxt = `${l.reduce((s, x) => s + x.n, 0)} contribuciones en el último año`; const f = new Date(l[0].fecha + "T00:00Z").getUTCDay(); calHtml = `<i class="v"></i>`.repeat(f) + l.map((x) => `<i data-v="${x.nivel}"></i>`).join(""); });
// el oficio de la pieza azul va cambiando: solo se sube ese trozo de textura
setInterval(() => { const b = B[2]; if (document.hidden || calma.matches || ab || sucio) return; b.rol = ((b.rol ?? 0) + 1) % d.roles.length; pieza2(b); sucio = true; }, 2600);

const cal = calidad(1, 0.5, (x) => { q = x; talla(); }); let t0 = 0, rapida = 0, intro = 1; tx = ALTO ? 5 : 2; ty = 1;
bucle((t, dt) => {
  cal(dt); t0 += dt; const h = clamp(dt, 0.001, 0.04), i1 = (k) => 1 - Math.exp(-h * k); const AR = innerWidth / innerHeight, alto = AR < 0.95;
  if (sucio) { gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, muro); gl.generateMipmap(gl.TEXTURE_2D); sucio = false; }
  const an0 = ox, an1 = oy; let v; if (intro && (t0 > 3.4 || ar || ab || hint)) { intro = 0; if (!ab) { tx = null; vx = vy = 0; } }
  if (tx != null) { const k = intro ? 1.9 : suelta ? 7 : 4.2, a = i1(k); ox = lerp(ox, tx, a); oy = lerp(oy, ty, a); vx = (ox - an0) / h; vy = (oy - an1) / h; }
  else if (!ar) { const re = calma.matches ? 0 : 1; vx = lerp(vx, 0.16 * re, i1(1.9)); vy = lerp(vy, -0.07 * re, i1(1.9)); ox += vx * h; oy += vy * h; }
  v = Math.hypot(vx, vy); rapida = lerp(rapida, Math.min(1, v / 9), i1(v / 9 > rapida ? 6 : 1.6));
  const den = ab && suelta, b = ab?.b, reposo = alto ? REPO : REPO * Math.min(1.12, Math.max(0.8, AR / 1.6));
  // al ir deprisa se aleja y se ve la bola entera; al parar se acerca
  const Rt = den ? 9 : lerp(reposo, alto ? 0.215 : 0.40, Math.max(rapida, ab ? 0.9 : 0)), ct = den ? (alto ? Math.min(0.86 * AR / b.w, 0.33 / b.h) : Math.min(0.43 * AR / b.w, 0.6 / b.h)) : Rt * Q;
  const s = calma.matches ? 1 : i1(den ? 5.2 : t0 < 2.2 ? 2.1 : 3.4); R = 1 / K; K = lerp(K, 1 / Rt, s); c = lerp(c, ct, s); Fo = lerp(Fo, den ? 1 : 0, i1(den ? 5 : 8)); const S = i1(5); dx = lerp(dx, den && !alto ? -0.245 * AR : 0, calma.matches ? 1 : S); dy = lerp(dy, den && alto ? -0.235 : alto ? 0.02 : 0, calma.matches ? 1 : S);
  if (!ab) { const p = !ar && matchMedia("(hover:hover)").matches ? piezaEn(bolaEn(sx, sy)) : ar ? piezaEn(hov) : null; if (p && v < 3) { if (!hact || hact.cx !== p.cx || hact.cy !== p.cy) { hk = lerp(hk, 0, i1(22)); if (hk < 0.15) hact = p; } else hk = lerp(hk, 1, i1(10)); } else hk = lerp(hk, 0, i1(8)); lz.style.cursor = ar ? "grabbing" : p ? "pointer" : "grab"; } else { hk = lerp(hk, 0, i1(8)); lz.style.cursor = "zoom-out"; }
  const H = hact ?? { cx: 0, cy: 0, b: B[0] }, fc = ab ?? H, kv = v > 1.2 ? 0.0011 : 0;
  gl.uniform2f(u.RS, lz.width, lz.height); gl.uniform2f(u.D, dx, dy); gl.uniform2f(u.O, ox, oy); gl.uniform2f(u.V, clamp(vx * kv, -0.02, 0.02), clamp(vy * kv, -0.02, 0.02)); gl.uniform2f(u.SZ, NC, NF); gl.uniform1f(u.K, K); gl.uniform1f(u.c, c); gl.uniform1f(u.F, Fo < 0.003 ? 0 : Fo); gl.uniform1f(u.HK, hk);
  gl.uniform3fv(u.BG, hex(BG)); gl.uniform3fv(u.CF, colF); gl.uniform4f(u.H, H.cx, H.cy, H.b.w / 2, H.b.h / 2); gl.uniform4f(u.FC, fc.cx, fc.cy, fc.b.w / 2, fc.b.h / 2); gl.drawArrays(gl.TRIANGLES, 0, 3);
  if (hint === 1) { hint = 2; $(".pista").classList.add("fuera"); $(".hola").classList.add("fuera"); }
});
