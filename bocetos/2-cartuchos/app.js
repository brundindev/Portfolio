import { $, $$, d, icono, rico, fuera, actividad, bucle, selector, clamp, lerp, calma } from "../comun/base.js";

$("#app").innerHTML = `
<header class="barra"><a class="marca" href="#inicio">brundindev</a>
  <nav aria-label="Principal"><a href="#presentacion">Presentación</a><a href="#sobre-mi">Sobre mí</a><a href="#curriculum">Currículum</a><a href="#contacto">Contacto</a></nav></header>
<main>
  <section id="inicio">
    <div class="info" aria-live="polite">
      <div class="saludo">
        <h1>¡Hola! 👋🏻<br>Soy <strong>BRUNDINDEV</strong></h1>
        <p class="rol"><span class="oculto">${d.roles.join(", ")}</span><span class="tecleo" aria-hidden="true"></span></p>
      </div>
      <div class="ficha" hidden></div>
    </div>
    <div class="mesa">
      <div class="consola" tabindex="0" role="group" aria-label="Consola: usa las flechas para cambiar de proyecto y espacio para saltar">
        <div class="hueco"></div>
        <div class="cuerpo">
          <div class="cruceta"><button data-t="izq" aria-label="Proyecto anterior"></button><button data-t="der" aria-label="Proyecto siguiente"></button><i></i></div>
          <div class="marco"><canvas width="640" height="400" role="img" aria-label="Pantalla de la consola"></canvas><span class="luz"></span></div>
          <div class="ab"><button data-t="b" aria-label="B: sacar el cartucho">B</button><button data-t="a" aria-label="A: saltar">A</button></div>
          <div class="altavoz" aria-hidden="true">${"<i></i>".repeat(5)}</div>
        </div>
      </div>
    </div>
    <div class="estante"><h2>Mis proyectos recientes</h2><p>Aquí hay algunos proyectos en los que he trabajado recientemente. Mete un cartucho en la consola.</p>
      <ul>${d.proyectos.map((p, i) => `<li><button class="cart" data-i="${i}" style="--c:${p.color}" aria-pressed="false"><span>${p.titulo}</span></button></li>`).join("")}</ul></div>
  </section>

  <section id="presentacion"><h2>Permíteme presentarme</h2>
    <div class="paginas">${d.presentacion.map((p) => `<p>${rico(p)}</p>`).join("")}</div></section>

  <section id="sobre-mi">
    <div class="jugador"><img src="${d.avatar}" alt="Avatar de brundindev" width="300" height="300">
      <div><h2>Conoce quien soy</h2>${d.sobreMi.map((p) => `<p>${rico(p)}</p>`).join("")}<p>${d.aficionesIntro}</p><ul>${d.aficiones.map((a) => `<li>${a}</li>`).join("")}</ul></div></div>
    <blockquote>“${d.cita}” <footer>brundindev</footer></blockquote>
    <div class="inventario"><div><h3>Habilidades profesionales</h3><ul>${d.habilidades.map(([i, n]) => `<li>${icono(i)}<span>${n}</span></li>`).join("")}</ul></div>
      <div><h3>Herramientas que uso</h3><ul>${d.herramientas.map(([i, n]) => `<li>${icono(i)}<span>${n}</span></li>`).join("")}</ul></div></div>
    <div class="dias" hidden><h3>Días que codifico</h3><div class="rejilla" role="img" tabindex="0"></div><p></p></div>
  </section>

  <section id="curriculum"><div class="cab"><h2>Currículum</h2><a class="tecla" href="${d.cv}" download>Descargar CV</a></div>
    <h3>Experiencia laboral</h3>
    <div class="ranura larga"><div><h4>${d.experiencia.empresa}</h4><p>${d.experiencia.puesto}</p><p>${d.experiencia.fecha}</p><p>${d.experiencia.lugar}</p></div>
      <div><p>${d.experiencia.texto}</p><h5>Conocimientos adquiridos</h5><ul>${d.experiencia.aprendido.map((x) => `<li>${x}</li>`).join("")}</ul><p>${d.experiencia.cierre}</p></div></div>
    <h3>Educación</h3>
    <div class="ranuras">${d.educacion.map(([c, t, f, l]) => `<div class="ranura"><p class="lcd">${f}</p><h4>${c}</h4><p>${t}</p><p>${l}</p></div>`).join("")}</div>
    <h3>Skills técnicas</h3>
    <dl>${d.tecnicas.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl></section>

  <section id="contacto"><h2>Encuéntrame en</h2><p>Siéntete libre de conectar conmigo</p>
    <ul>${d.redes.map(([i, n, u]) => `<li><a class="boton" href="${u}" ${fuera}>${icono(i)}<span>${n}</span></a></li>`).join("")}</ul>
    <footer class="pie"><span>Designed and Developed by @brundindev</span><a href="${d.repo}" ${fuera}>Código de esta web</a><span>Copyright © ${new Date().getFullYear()} BD</span></footer></section>
</main>`;
selector(2);

// ---------- roles tecleados
{
  const el = $(".tecleo"); let r = 0, n = 0, borra = false;
  if (calma.matches) el.textContent = d.roles[0];
  else (function tic() {
    const t = d.roles[r]; n += borra ? -1 : 1; el.textContent = t.slice(0, n);
    let e = borra ? 24 : 55;
    if (!borra && n === t.length) { borra = true; e = 1600; } else if (borra && n === 0) { borra = false; r = (r + 1) % d.roles.length; e = 250; }
    setTimeout(tic, e);
  })();
}

// ---------- pantalla
const consola = $(".consola"), lienzo = $("canvas", consola), x = lienzo.getContext("2d"), E = 4;
const BG = "#c9dc9a", TINTA = "#1d3322", MEDIO = "#7f9a5e";
const YO = ["..####..", ".######.", ".#.##.#.", ".######.", "..####..", ".######.", "#.####.#", "..####..", "..#..#..", ".##..##."];
const BUG = ["#..##..#", ".######.", "##.##.##", "########", ".######.", "#.#..#.#"];
const px = (m, X, Y, c) => { x.fillStyle = c; m.forEach((f, j) => { for (let i = 0; i < f.length; i++) if (f[i] === "#") x.fillRect((X + i) * E, (Y + j) * E, E, E); }); };
const texto = (t, X, Y, s = 10, al = "center") => { x.fillStyle = TINTA; x.font = `500 ${s * E}px Pixel`; x.textAlign = al; x.fillText(t, X * E, Y * E); };
let juego = { fase: "inicio", y: 0, v: 0, bugs: [], pts: 0, max: 0, sig: 1 }, activo = -1, foto = null, carga = 0, visible = true, ocupado = false;
document.fonts.load('500 40px "Pixel"');

function saltar() {
  if (activo >= 0) return;
  if (juego.fase !== "juega") { juego = { fase: "juega", y: 0, v: 0, bugs: [], pts: 0, max: juego.max, sig: 0.9 }; return; }
  if (juego.y === 0) juego.v = 118;
}
function pintaJuego(t, dt) {
  const j = juego, vel = 62 + j.pts * 1.3;
  if (j.fase === "juega") {
    j.v -= 330 * dt; j.y = Math.max(0, j.y + j.v * dt); if (j.y === 0) j.v = 0;
    j.pts += dt * 6; j.sig -= dt;
    if (j.sig <= 0) { j.bugs.push({ x: 164 }); j.sig = 0.95 + Math.random() * 1.1 - Math.min(0.35, j.pts / 400); }
    for (const b of j.bugs) { b.x -= vel * dt; if (b.x < 26 && b.x > 13 && j.y < 5) { j.fase = "fin"; j.max = Math.max(j.max, Math.floor(j.pts)); } }
    j.bugs = j.bugs.filter((b) => b.x > -10);
  }
  x.fillStyle = BG; x.fillRect(0, 0, 640, 400);
  x.fillStyle = MEDIO; for (let i = 0; i < 6; i++) { const X = ((i * 34 - (j.fase === "juega" ? t * 9 : 0)) % 204 + 204) % 204 - 30, h = 14 + (i * 13) % 22; x.fillRect(Math.round(X) * E, (82 - h) * E, 22 * E, h * E); }
  x.fillStyle = TINTA; x.fillRect(0, 82 * E, 640, E);
  for (let i = 0; i < 12; i++) x.fillRect(Math.round(((i * 17 - (j.fase === "juega" ? t * vel : 0)) % 204 + 204) % 204 - 10) * E, (86 + (i % 3) * 3) * E, 5 * E, E);
  px(YO, 18, Math.round(72 - j.y - (j.fase === "juega" && j.y === 0 ? Math.floor(t * 10) % 2 : 0)), TINTA);
  for (const b of j.bugs) px(BUG, Math.round(b.x), 76, TINTA);
  if (j.fase === "inicio") { texto("BRUNDINDEV", 80, 34, 18); if (Math.floor(t * 1.6) % 2 || calma.matches) texto("Pulsa A para esquivar bugs", 80, 50, 8); }
  else texto(String(Math.floor(j.pts)).padStart(4, "0"), 154, 13, 10, "right");
  if (j.fase === "fin") { texto("¡Te pilló un bug!", 80, 34, 13); texto(`Récord ${j.max}. A para reintentar`, 80, 48, 8); }
}
const mini = document.createElement("canvas"), mx = mini.getContext("2d");
function pintaFoto(dt) {
  if (carga >= 1 && foto.lista) return; carga = calma.matches ? 1 : Math.min(1, carga + dt / 0.9);
  const pasos = [10, 20, 40, 80, 160, 640], n = pasos[Math.min(5, Math.floor(carga * 6))];
  mini.width = n; mini.height = Math.round(n * 0.625);
  mx.drawImage(foto, 72, 132, 356, 222, 0, 0, mini.width, mini.height);
  x.imageSmoothingEnabled = n === 640; x.drawImage(mini, 0, 0, 640, 400); foto.lista = carga >= 1;
}

// ---------- cartuchos
const carts = $$(".cart"), ficha = $(".ficha"), saludo = $(".saludo"), hueco = $(".hueco");
const muelle = "cubic-bezier(.2,.8,.2,1)";
async function vuela(i, dentro) {
  const c = carts[i], a = c.getBoundingClientRect(), b = hueco.getBoundingClientRect();
  if (calma.matches || a.width === 0) return;
  const k = c.cloneNode(true); k.className = "cart vuelo"; k.tabIndex = -1; k.setAttribute("aria-hidden", "true");
  const base = $("#inicio").getBoundingClientRect(), esc = b.width / a.width;
  Object.assign(k.style, { left: a.left - base.left + "px", top: a.top - base.top + "px", width: a.width + "px", height: a.height + "px" });
  $("#inicio").append(k);
  const X = b.left + b.width / 2 - a.left - a.width / 2, Y = b.top + a.height * esc / 2 - a.top - a.height / 2, alto = Y - a.height * esc * 0.95;
  const F = [{ transform: "none" }, { transform: `translate(${X * 0.5}px,${Math.min(alto, 0) * 0.75 - 30}px) rotate(-14deg) scale(${(1 + esc) / 2 * 1.08})`, offset: 0.5 }, { transform: `translate(${X}px,${alto}px) scale(${esc})` }];
  const G = [{ transform: `translate(${X}px,${alto}px) scale(${esc})` }, { transform: `translate(${X}px,${Y}px) scale(${esc})` }];
  if (dentro) { k.style.zIndex = 6; await k.animate(F, { duration: 560, easing: "cubic-bezier(.4,0,.2,1)" }).finished; k.style.zIndex = 1; await k.animate(G, { duration: 190, easing: "cubic-bezier(.6,0,1,.6)" }).finished; }
  else { k.style.zIndex = 1; await k.animate(G.reverse(), { duration: 170, easing: "ease-out" }).finished; k.style.zIndex = 6; await k.animate(F.map((f) => ({ transform: f.transform })).reverse(), { duration: 420, easing: "cubic-bezier(.4,0,.2,1)" }).finished; }
  k.remove();
}
function muestra(el, oculta) {
  oculta.hidden = true; el.hidden = false;
  if (!calma.matches) [...el.children].forEach((h, i) => h.animate([{ opacity: 0, transform: "translateX(-40px)" }, { opacity: 1, transform: "none" }], { duration: 520, delay: i * 60, easing: muelle, fill: "backwards" }));
}
async function sacar(ver = true) {
  if (activo < 0) return; const i = activo; activo = -1; hueco.replaceChildren(); consola.classList.remove("on");
  if (ver) muestra(saludo, ficha);
  await vuela(i, false); carts[i].setAttribute("aria-pressed", "false");
}
async function meter(i) {
  if (ocupado) return; ocupado = true;
  try {
    if (activo === i) return await sacar();
    if (activo >= 0) await sacar(false);
    const p = d.proyectos[i], im = new Image(); im.src = p.img; const listo = im.decode().catch(() => {});
    carts[i].setAttribute("aria-pressed", "true"); await vuela(i, true); await listo;
    const c = carts[i].cloneNode(true); c.removeAttribute("aria-pressed"); c.removeAttribute("data-i"); c.tabIndex = -1; c.setAttribute("aria-hidden", "true"); hueco.replaceChildren(c);
    foto = im; carga = 0; activo = i; consola.classList.add("on");
    if (!calma.matches) consola.animate([{ translate: "0 0" }, { translate: "0 14px" }, { translate: "0 -5px" }, { translate: "0 0" }], { duration: 380, easing: "ease-out" });
    ficha.innerHTML = `<h2>${p.titulo}</h2><p>${p.texto}</p><p class="acciones"><a class="tecla" href="${p.demo}" ${fuera}>Demo</a><a class="tecla gris" href="${p.github}" ${fuera}>${icono("github")} GitHub</a></p>`;
    muestra(ficha, saludo);
    if (innerWidth < 900) consola.scrollIntoView({ behavior: calma.matches ? "auto" : "smooth", block: "center" });
  } finally { ocupado = false; }
}
carts.forEach((c, i) => c.addEventListener("click", () => meter(i)));
const accion = { a: saltar, b: () => !ocupado && sacar(), izq: () => meter((activo + 5 + (activo < 0)) % 6), der: () => meter((activo + 1) % 6) };
$$("[data-t]").forEach((b) => b.addEventListener("pointerdown", (e) => { if (e.button) return; if (b.dataset.t === "a") saltar(); }));
$$("[data-t]").forEach((b) => b.addEventListener("click", (e) => { if (b.dataset.t !== "a" || e.detail === 0) accion[b.dataset.t](); }));
lienzo.addEventListener("pointerdown", saltar);
consola.addEventListener("keydown", (e) => {
  if (e.target !== consola) return;
  const t = { ArrowLeft: "izq", ArrowRight: "der", " ": "a", Escape: "b" }[e.key]; if (!t || e.repeat) return;
  e.preventDefault(); accion[t]();
});

// ---------- inclinación 3D
let tx = 0, ty = 0, ax = 0, ay = 0;
const cuerpo3d = $(".mesa"); new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(consola);
addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") { tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5; } }, { passive: true });
bucle((t, dt) => {
  if (!visible) return;
  const s = 1 - Math.exp(-dt * 7); ax = lerp(ax, tx, s); ay = lerp(ay, ty, s);
  cuerpo3d.style.transform = `perspective(1400px) rotateX(${(8 - ay * 16).toFixed(2)}deg) rotateY(${(ax * 20 - 5).toFixed(2)}deg) rotateZ(${(-2 + ax * 2).toFixed(2)}deg)`;
  if (activo >= 0) pintaFoto(dt); else pintaJuego(t, dt);
});

// ---------- actividad
actividad().then((dias) => {
  if (!dias) return; const total = dias.reduce((s, q) => s + q.n, 0), off = new Date(dias[0].fecha + "T00:00Z").getUTCDay(), g = $(".rejilla");
  g.setAttribute("aria-label", `${total} contribuciones en GitHub en el último año`);
  g.innerHTML = dias.map((q, i) => `<i class="n${q.nivel}" title="${q.fecha}: ${q.n}" style="${i ? "" : `grid-row-start:${off + 1};`}--d:${Math.floor((i + off) / 7)}"></i>`).join("");
  $(".dias p").textContent = `${total} contribuciones en el último año`; $(".dias").hidden = false;
});
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("ve"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -12% 0px" });
$$(".paginas p,.jugador,.inventario li,.dias,.ranura,#contacto li").forEach((e, i) => { e.style.setProperty("--n", i % 6); e.classList.add("entra"); io.observe(e); });
