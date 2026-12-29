/*=================================================================================================
                                    Alejandro Jimenez Brundin
                                    brundindev@gmail.com
                                    https://brundindev-portfolio.vercel.app
=================================================================================================*/
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { actividad } from "./actividad";
import { canonica, PAGINAS } from "./seo";
import Textos from "./Textos";
import { despega } from "./vuelo/motor";
import { LARGO, SECCIONES, seccionDe } from "./vuelo/ruta";

const calma = matchMedia("(prefers-reduced-motion: reduce)"), bajo = matchMedia("(max-height: 459px)");
const escucha = (fn) => { calma.addEventListener("change", fn); bajo.addEventListener("change", fn); return () => { calma.removeEventListener("change", fn); bajo.removeEventListener("change", fn); }; };
history.scrollRestoration = "manual";

function apunta(s, empuja) {
  document.title = PAGINAS[s.ruta].titulo; document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonica(s.ruta));
  if (location.pathname !== s.ruta) history[empuja ? "pushState" : "replaceState"](null, "", s.ruta);
}

export default function App() {
  // Con movimiento reducido, pantallas muy bajas o sin WebGL2, el mismo contenido se lee como una página normal
  const quieto = useSyncExternalStore(escucha, () => calma.matches || bajo.matches);
  const [roto, setRoto] = useState(false), [vez, setVez] = useState(0), [dias, setDias] = useState(), [sec, setSec] = useState(() => seccionDe(location.pathname));
  const lienzo = useRef(null), capa = useRef(null), motor = useRef(null), nav = useRef(null), ahora = useRef(sec), datos = useRef();
  const lectura = quieto || roto;

  useEffect(() => apunta(ahora.current), []);
  useEffect(() => { let vivo = true; actividad().then((l) => vivo && setDias(l)); return () => { vivo = false; }; }, []);

  useEffect(() => {
    const raiz = document.documentElement; raiz.dataset.modo = lectura ? "lectura" : "vuelo";
    const cambia = (s) => { ahora.current = s; setSec(s); apunta(s); };
    if (lectura) {
      raiz.dataset.tono = "papel"; if (ahora.current.id !== "inicio") document.getElementById(ahora.current.id)?.scrollIntoView();
      const io = new IntersectionObserver((l) => l.forEach((e) => e.isIntersecting && cambia(SECCIONES.find((s) => s.id === e.target.id))), { rootMargin: "-45% 0px -50%" });
      document.querySelectorAll("main section").forEach((s) => io.observe(s)); return () => io.disconnect();
    }
    let m, rescate;
    try {
      m = motor.current = despega({
        lienzo: lienzo.current, capa: capa.current, u0: ahora.current.u,
        alCambiar(s, tono) { raiz.dataset.tono = tono; document.querySelector('meta[name="theme-color"]').content = tono === "noche" ? "#0a0c1c" : "#e7ebf3"; if (s.id !== ahora.current.id) cambia(s); },
        alFallar() { setRoto(true); },
        alPerder() { rescate = setTimeout(() => setVez((v) => (v < 2 ? v + 1 : (setRoto(true), v))), 400); },
      });
      if (datos.current !== undefined) m.datos(datos.current);
    } catch { queueMicrotask(() => setRoto(true)); }
    return () => { clearTimeout(rescate); m?.aterriza(); motor.current = null; };
  }, [lectura, vez]);

  useEffect(() => { datos.current = dias; if (dias !== undefined) motor.current?.datos(dias); }, [dias]);

  const ve = (s, empuja) => { ahora.current = s; setSec(s); apunta(s, empuja); if (motor.current) motor.current.ir(s.u); else document.getElementById(s.id).scrollIntoView(); };
  useEffect(() => { const atras = () => ve(seccionDe(location.pathname), false); addEventListener("popstate", atras); return () => removeEventListener("popstate", atras); }, []);
  // En móvil el menú se desplaza solo hasta la sección en la que estás
  useEffect(() => { const n = nav.current, a = n.querySelector("[aria-current]"); n.scrollTo({ left: a ? a.offsetLeft - n.clientWidth / 2 + a.offsetWidth / 2 : 0, behavior: "smooth" }); }, [sec]);
  const enlace = (s, texto) => (
    <a key={s.id} href={s.ruta} aria-current={sec.id === s.id ? "location" : undefined} onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); ve(s, true); }}>{texto}</a>
  );

  return (
    <>
      <header className="barra">
        {enlace(SECCIONES[0], "brundindev")}
        <nav ref={nav} aria-label="Principal">{SECCIONES.slice(1).map((s) => enlace(s, s.nombre))}</nav>
      </header>
      {!lectura && <canvas key={vez} ref={lienzo} aria-hidden="true" />}
      <main ref={capa}><Textos dias={dias} lectura={lectura} /></main>
      {!lectura && <div className="viaje" style={{ height: `${((LARGO + 1) * 100).toFixed(1)}lvh` }} />}
    </>
  );
}
/*=================================================================================================
                                    Alejandro Jimenez Brundin
                                    brundindev@gmail.com
                                    https://brundindev-portfolio.vercel.app
=================================================================================================*/
