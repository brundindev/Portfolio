import * as d from "./datos.js";

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const calma = matchMedia("(prefers-reduced-motion: reduce)");
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;

const sprite = new URL("./iconos.svg", import.meta.url).href;
export const icono = (n) => `<svg class="ico" aria-hidden="true"><use href="${sprite}#${n}"/></svg>`;
export const rico = (t) => t.replace(/\*([^*]+)\*/g, "<b>$1</b>");
export const fuera = `target="_blank" rel="noopener noreferrer"`;

// Actividad real de GitHub, con los datos validados. Devuelve null si falla.
export async function actividad() {
  try {
    const r = await fetch("/api/contributions", { credentials: "omit" });
    if (!r.ok) throw 0;
    const { contributions } = await r.json();
    return contributions.slice(0, 371).map((c) => ({
      fecha: String(c.date).replace(/[^\d-]/g, ""),
      n: Math.max(0, Number(c.count) || 0),
      nivel: clamp(Number(c.level) || 0, 0, 4),
    }));
  } catch {
    return null;
  }
}

// Un solo requestAnimationFrame por página; se para con la pestaña oculta o en movimiento reducido.
export function bucle(fn) {
  let id = 0, antes = 0;
  const paso = (t) => { fn(t / 1000, Math.min(0.05, (t - antes) / 1000)); antes = t; id = requestAnimationFrame(paso); };
  const arranca = () => {
    cancelAnimationFrame(id);
    if (calma.matches) { fn(8, 1); return; }
    if (!document.hidden) { antes = performance.now(); id = requestAnimationFrame(paso); }
  };
  document.addEventListener("visibilitychange", arranca);
  calma.addEventListener("change", arranca);
  addEventListener("scroll", () => calma.matches && fn(8, 1), { passive: true });
  addEventListener("resize", () => calma.matches && fn(8, 1));
  arranca();
}

export function programa(gl, vs, fs) {
  const p = gl.createProgram();
  for (const [tipo, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
    const s = gl.createShader(tipo);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    gl.attachShader(p, s);
  }
  gl.linkProgram(p); gl.useProgram(p);
  const u = {};
  for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) {
    const { name } = gl.getActiveUniform(p, i);
    u[name.replace("[0]", "")] = gl.getUniformLocation(p, name);
  }
  return { p, u };
}

// Baja la resolución sola si el equipo no llega a 60 fps
export function calidad(max, min, aplicar) {
  let q = max, suma = 0, n = 0;
  return (dt) => {
    suma += dt; if (++n < 45) return;
    const media = suma / n; suma = n = 0;
    if (media > 0.0205 && q > min) { q = Math.max(min, q * 0.8); aplicar(q); }
  };
}

// El menú se aparta al bajar y vuelve al subir
export function menu(el) {
  let y = scrollY;
  addEventListener("scroll", () => { const d = scrollY - y; if (Math.abs(d) < 6) return; el.classList.toggle("fuera", d > 0 && scrollY > 120); y = scrollY; }, { passive: true });
  el.addEventListener("focusin", () => el.classList.remove("fuera"));
}

// Barra para saltar entre bocetos (no forma parte del diseño)
const BOCETOS = [["litoral", "Litoral"], ["cartuchos", "Cartuchos"], ["elastica", "Elástica"], ["puntos", "Puntos"], ["enjambre", "Enjambre"], ["liquido", "Líquido"], ["esfera", "Esfera"]];
export function selector(actual) {
  const n = document.createElement("nav");
  n.className = "selector"; n.setAttribute("aria-label", "Bocetos");
  n.innerHTML = BOCETOS.map(([r, t], i) => `<a href="../${i + 1}-${r}/"${i + 1 === actual ? ' aria-current="page"' : ""} aria-label="Boceto ${i + 1}, ${t}"><b>${i + 1}</b><span> ${t}</span></a>`).join("");
  document.body.append(n);
}
export { d };
