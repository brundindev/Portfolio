import { $, $$, d, icono, rico, fuera, actividad, bucle, selector, clamp, lerp, calma } from "../comun/base.js";

const filasTec = [d.habilidades.slice(0, 4), d.habilidades.slice(4, 8), d.habilidades.slice(8)];
const goma = (f) => `<ul class="goma">${f.map(([i, n]) => `<li>${icono(i)}<span>${n}</span></li>`).join("")}</ul>`;
$("#app").innerHTML = `
<header class="barra"><a href="#inicio">brundindev</a><nav aria-label="Principal"><a href="#proyectos">Proyectos</a><a href="#sobre-mi">Sobre mí</a><a href="#curriculum">Currículum</a><a href="#contacto">Contacto</a></nav></header>
<main>
  <section id="inicio"><div class="fijo">
    <h1><span class="oculto">¡Hola! Soy BRUNDINDEV</span><svg class="letras" aria-hidden="true"></svg></h1>
    <p class="linea"><span aria-hidden="true">¡Hola! 👋🏻 Soy brundindev</span><span class="oculto">${d.roles.join(", ")}</span><span class="rol" aria-hidden="true"><i>${d.roles[0]}</i></span></p>
  </div></section>

  <section id="presentacion"><h2>Permíteme presentarme</h2>${d.presentacion.map((p) => `<p>${rico(p)}</p>`).join("")}</section>

  <section id="proyectos"><div class="cab"><h2>Mis proyectos recientes</h2><p>Aquí hay algunos proyectos en los que he trabajado recientemente.</p></div>
    <div class="fuelle">${d.proyectos.map((p, i) => `<article class="${i ? "" : "abierto"}">
      <h3><button aria-expanded="${!i}" aria-controls="p${i}"><span>${p.titulo}</span></button></h3>
      <div class="dentro" id="p${i}"${i ? " inert" : ""}><img src="${p.img}" alt="Captura de ${p.titulo}" width="500" height="500" loading="lazy" decoding="async">
        <div><p class="tit" aria-hidden="true">${p.titulo}</p><p>${p.texto}</p><p class="acc"><a href="${p.demo}" ${fuera}>Demo</a><a href="${p.github}" ${fuera}>GitHub</a></p></div></div></article>`).join("")}</div></section>

  <section id="sobre-mi"><h2>Conoce quien soy</h2>
    <div class="dos"><div class="grande">${d.sobreMi.map((p) => `<p>${rico(p)}</p>`).join("")}</div><div><p>${d.aficionesIntro}</p><ul class="afi">${d.aficiones.map((a) => `<li>${a}</li>`).join("")}</ul></div></div>
    <blockquote>“${d.cita}”<footer>brundindev</footer></blockquote></section>

  <section id="habilidades"><h2>Habilidades profesionales</h2>${filasTec.map(goma).join("")}<h2 class="seg">Herramientas que uso</h2>${goma(d.herramientas)}</section>

  <section id="dias" hidden><h2>Días que codifico</h2><div class="barras" role="img"></div><p class="total"></p></section>

  <section id="curriculum"><div class="cab"><h2>Currículum</h2><a class="cta" href="${d.cv}" download>Descargar CV</a></div>
    <h3>Experiencia laboral</h3>
    <div class="fila"><div><h4>${d.experiencia.empresa}</h4><p>${d.experiencia.puesto}</p><p>${d.experiencia.fecha}</p><p>${d.experiencia.lugar}</p></div><div><p>${d.experiencia.texto}</p><h5>Conocimientos adquiridos</h5><ul>${d.experiencia.aprendido.map((x) => `<li>${x}</li>`).join("")}</ul><p>${d.experiencia.cierre}</p></div></div>
    <h3>Educación</h3>${d.educacion.map(([c, t, f, l]) => `<div class="fila"><div><p>${f}</p><p>${l}</p></div><div><h4>${c}</h4><p>${t}</p></div></div>`).join("")}
    <h3>Skills técnicas</h3>${d.tecnicas.map(([a, b]) => `<div class="fila"><h4>${a}</h4><p>${b}</p></div>`).join("")}</section>

  <section id="contacto"><div class="cab"><h2>Encuéntrame en</h2><p>Siéntete libre de conectar conmigo</p></div>
    <ul class="redes">${d.redes.map(([, n, u]) => `<li><a href="${u}" ${fuera} aria-label="${n}"><svg aria-hidden="true" preserveAspectRatio="none"><text y="0">${n}</text></svg></a></li>`).join("")}</ul>
    <footer class="pie"><span>Designed and Developed by @brundindev</span><a href="${d.repo}" ${fuera}>Código de esta web</a><span>Copyright © ${new Date().getFullYear()} BD</span></footer></section>
</main>`;
selector(3);

// ---------- alfabeto elástico: el grosor no cambia, solo la anchura
const rr = (a, b, c, e, r) => `M${a} ${b}H${c - r}Q${c} ${b} ${c} ${b + r}V${e - r}Q${c} ${e} ${c - r} ${e}H${a}Z`;
function letra(L, X, Y, w, h, s) {
  const a = X + s / 2, b = Y + s / 2, c = X + w - s / 2, e = Y + h - s / 2, m = (b + e) / 2, F = Y + h;
  const r = Math.max(0, Math.min((c - a) * 0.62, (e - b) / 4)), R = Math.max(0, Math.min((c - a) * 0.7, (e - b) / 2.3));
  switch (L) {
    case "B": return rr(a, b, c - w * 0.03, m, r) + rr(a, m, c, e, r);
    case "D": return rr(a, b, c, e, R);
    case "R": return rr(a, b, c, m, r) + `M${a} ${m}V${F}M${a} ${m}H${c - r}Q${c} ${m} ${c} ${m + r}V${F}`;
    case "U": { const u = Math.min(R, (c - a) / 2); return `M${a} ${Y}V${e - u}Q${a} ${e} ${a + u} ${e}H${c - u}Q${c} ${e} ${c} ${e - u}V${Y}`; }
    case "N": return `M${a} ${F}V${b}H${c - R}Q${c} ${b} ${c} ${b + R}V${F}`;
    case "E": return `M${X + w} ${b}H${a}V${e}H${X + w}M${a} ${m}H${X + w * 0.93}`;
  }
}
const svg = $(".letras"), NS = "http://www.w3.org/2000/svg";
let filas = [], W = 0, H = 0, celdas = [];
function monta() {
  W = svg.clientWidth; H = svg.clientHeight; svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  const f = W / H < 0.95 ? ["BRUN", "DIN", "DEV"] : ["BRUNDIN", "DEV"];
  if (f.join() === filas.map((q) => q.t).join()) return;
  svg.replaceChildren(); celdas = [];
  filas = f.map((t, j) => ({ t, k: 1, v: 0, l: [...t].map((L, i) => { const p = document.createElementNS(NS, "path"); if (L === "I" || L === "V") p.classList.add("lleno"); svg.append(p); const c = { L, p, w: 1, v: 0, i, j }; celdas.push(c); return c; }) }));
}
let mx = 0.3, my = 0.3, quieto = 9, enVista = true;
$("#inicio").addEventListener("pointermove", (e) => { mx = e.clientX / innerWidth; my = (e.clientY - svg.getBoundingClientRect().top) / H; quieto = 0; }, { passive: true });
const muelle = (o, k, meta, dt) => { o.v += ((meta - o[k]) * 130 - o.v * 11) * dt; o[k] += o.v * dt; };
monta(); addEventListener("resize", monta);
new IntersectionObserver(([e]) => { enVista = e.isIntersecting; }).observe($("#inicio"));
bucle((t, dt) => {
  if (!enVista) return;
  quieto += dt;
  const auto = quieto > 2.2, X = auto ? 0.5 + 0.46 * Math.sin(t * 0.8) : mx, Y = auto ? 0.5 + 0.42 * Math.sin(t * 0.53) : my;
  const p = clamp(scrollY / (innerHeight * 0.9)), alto = H * (1 - p * 0.86), g = Math.max(5, W * 0.008);
  const n = filas.length, pasos = calma.matches ? 60 : 2;
  for (let z = 0; z < pasos; z++) filas.forEach((f, j) => {
    muelle(f, "k", 1 + 1.15 * Math.exp(-Math.pow((Y - (j + 0.5) / n) * n * 0.9, 2)), dt / (calma.matches ? 30 : 2));
    f.l.forEach((c, i) => muelle(c, "w", (c.L === "I" ? 0.12 : 1) * (1 + 2.5 * Math.exp(-Math.pow((X - (i + 0.5) / f.l.length) * f.l.length * 0.62, 2))), dt / (calma.matches ? 30 : 2)));
  });
  const sk = filas.reduce((s, f) => s + f.k, 0); let y = H - alto;
  const alturas = filas.map((f) => (alto - g * (n - 1)) * f.k / sk);
  const s = Math.min(W * (n === 3 ? 0.075 : 0.042), Math.min(...alturas) * 0.24);
  svg.style.strokeWidth = s;
  filas.forEach((f, j) => {
    const h = alturas[j], min = (c) => s * (c.L === "I" ? 1.05 : 2.15), resto = W - g * (f.l.length - 1) - f.l.reduce((q, c) => q + min(c), 0), sw = f.l.reduce((q, c) => q + Math.max(0.03, c.w), 0); let x = 0;
    for (const c of f.l) {
      const w = min(c) + resto * Math.max(0.03, c.w) / sw;
      const D = c.L === "I" ? `M${x} ${y}h${w}v${h}h${-w}Z` : c.L === "V" ? `M${x} ${y}h${s * 1.04}L${x + w / 2} ${y + h - s * 1.7}L${x + w - s * 1.04} ${y}h${s * 1.04}L${x + w / 2 + s * 0.62} ${y + h}h${-s * 1.24}Z` : letra(c.L, x, y, w, h, s);
      c.p.setAttribute("d", D); x += w + g;
    }
    y += h + g;
  });
});

// ---------- roles
{ const caja = $(".rol"); let r = 0;
  if (!calma.matches) setInterval(() => { r = (r + 1) % d.roles.length; const v = caja.lastElementChild, n = document.createElement("i"); n.textContent = d.roles[r]; caja.append(n);
    const o = { duration: 620, easing: "cubic-bezier(.3,1.35,.5,1)" };
    v.animate([{ transform: "none" }, { transform: "scaleY(0)" }], { duration: 260, easing: "ease-in", fill: "forwards" }).finished.then(() => v.remove());
    n.animate([{ transform: "scaleY(0)" }, { transform: "none" }], { ...o, delay: 170, fill: "backwards" }); }, 2600); }

// ---------- fuelle de proyectos
const fuelle = $(".fuelle"), arts = $$("article", fuelle);
function abre(a) { for (const o of arts) { const s = o === a; o.classList.toggle("abierto", s); $("button", o).setAttribute("aria-expanded", s); $(".dentro", o).inert = !s; } }
let espera;
arts.forEach((a) => { $("button", a).addEventListener("click", () => abre(a));
  a.addEventListener("pointerenter", (e) => { if (e.pointerType !== "mouse" || innerWidth < 900) return; clearTimeout(espera); espera = setTimeout(() => abre(a), 90); }); });
fuelle.addEventListener("pointerleave", () => clearTimeout(espera));
const mide = () => { const w = fuelle.clientWidth; fuelle.style.setProperty("--ancho", innerWidth < 900 ? w + "px" : w - 5 * Math.max(64, w * 0.062) + "px"); };
mide(); addEventListener("resize", mide);

// ---------- barras por semana
actividad().then((dias) => {
  if (!dias) return; const sem = []; const off = new Date(dias[0].fecha + "T00:00Z").getUTCDay();
  dias.forEach((q, i) => { const k = Math.floor((i + off) / 7); (sem[k] ??= { n: 0, f: q.fecha }).n += q.n; });
  const max = Math.max(1, ...sem.map((q) => q.n)), total = sem.reduce((s, q) => s + q.n, 0);
  $(".barras").innerHTML = sem.map((q, i) => `<i style="--h:${Math.max(0.02, Math.sqrt(q.n / max)).toFixed(3)};--i:${i}" title="Semana del ${q.f}: ${q.n}"></i>`).join("");
  $(".barras").setAttribute("aria-label", `${total} contribuciones en GitHub en el último año, por semanas`); $(".total").textContent = `${total} contribuciones en el último año, semana a semana`; $("#dias").hidden = false;
});

// ---------- redes: el texto se estira hasta llenar su fila
document.fonts.load('800 100px "Anybody"').then(() => $$(".redes svg").forEach((s) => { const b = $("text", s), w = b.getComputedTextLength(); s.setAttribute("viewBox", `2 -73 ${w - 5} 75`); }));

const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("ve"), io.unobserve(e.target))), { rootMargin: "0px 0px -15% 0px" });
$$("#presentacion p,.goma,#dias,blockquote").forEach((e) => { e.classList.add("est"); io.observe(e); });
