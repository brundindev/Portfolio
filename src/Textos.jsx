import { Fragment, memo } from "react";
import iconos from "./iconos";
import * as d from "./contenido";

export function Icono({ id }) {
  const { caja, trazos } = iconos[id];
  return (
    <svg className="ico" viewBox={caja.join(" ")} aria-hidden="true">
      {trazos.map(([t, regla, lleno, linea], i) => (
        <path key={i} d={t} fillRule={regla} fill={lleno ? "currentColor" : "none"} stroke={linea ? "currentColor" : "none"} strokeWidth={linea} strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  );
}
const Fuera = (p) => <a target="_blank" rel="noopener noreferrer" {...p} />;
const Rico = ({ children }) =>
  children.split(/(\*[^*]+\*|VUE-3)/).map((t, i) => (t[0] === "*" ? <b key={i}>{t.slice(1, -1)}</b> : t === "VUE-3" ? <span key={i} className="junto">{t}</span> : t));
// Cada T es un texto con un sitio en el espacio (ver vuelo/sitios.js)
const T = ({ de, i, c = "", children }) => <div data-t={de} data-i={i} className={`txt ${c}`}>{children}</div>;
const mes = (f) => new Date(`${f}T00:00Z`).toLocaleDateString("es", { month: "long", timeZone: "UTC" });

// `solo` y `titulo` son para el HTML estático: cada página lleva su parte y su propio título principal
function Textos({ dias, lectura, solo, titulo }) {
  const ex = d.experiencia, meses = [];
  dias?.forEach((x, k) => { if (k > 6 && x.fecha.slice(0, 7) !== dias[k - 1].fecha.slice(0, 7)) meses.push([k, mes(x.fecha)]); });
  const partes = {
    inicio: (
      <section id="inicio" aria-label="Inicio">
        <T de="saludo"><h1><span className="oculto">¡Hola! Soy BRUNDINDEV</span><span aria-hidden="true">¡Hola! <span className="mano">👋🏻</span> Soy{lectura && <><br />BRUNDINDEV</>}</span></h1></T>
        <T de="oficios"><ul className="oficios">{d.roles.map((r) => <li key={r}>{r}</li>)}</ul></T>
      </section>
    ),
    presentacion: (
      <section id="presentacion" aria-label="Presentación">
        <T de="titulo" c="c"><h2>Permíteme presentarme</h2></T>
        {d.presentacion.map((p, i) => <T key={i} de="presentacion" i={i}><p className="gordo"><Rico>{p}</Rico></p></T>)}
      </section>
    ),
    yo: (
      <section id="yo" aria-label="Sobre mí">
        {lectura && <img className="retrato" src={d.avatar} alt="Avatar de brundindev" width="217" height="237" />}
        <T de="yo"><h2>Conoce quien soy</h2>{d.sobreMi.map((p) => <p key={p}><Rico>{p}</Rico></p>)}</T>
        <T de="aficiones"><p>{d.aficionesIntro}</p><ul className="aficiones">{d.aficiones.map((a) => <li key={a}>{a}</li>)}</ul></T>
        <T de="cita" c="c"><blockquote><p>“{d.cita}”</p><footer>brundindev</footer></blockquote></T>
        <T de="habilidades" c="c"><h2>Habilidades <br />profesionales</h2></T>
        <div className="iconos" role="list">{d.habilidades.map(([id, n], i) => <div role="listitem" key={id} data-t="icono" data-i={i} className="txt nombre">{lectura && <Icono id={id} />}{n}</div>)}</div>
        <T de="herramientas" c="c"><h2>Herramientas <br />que uso</h2></T>
        <div className="iconos" role="list">{d.herramientas.map(([id, n], i) => <div role="listitem" key={id} data-t="icono" data-i={12 + i} className="txt nombre">{lectura && <Icono id={id} />}{n}</div>)}</div>
      </section>
    ),
    proyectos: (
      <section id="proyectos" aria-label="Proyectos">
        {d.proyectos.map((p, i) => (
          <T key={p.id} de="proyecto" i={i} c="proyecto">
            {!i && <p className="previo"><b>Mis proyectos recientes.</b> Aquí hay algunos proyectos en los que he trabajado recientemente.</p>}
            {lectura && <img src={p.img} alt="" width="500" height="500" loading="lazy" />}
            <h2>{p.titulo}</h2>
            <p><Rico>{p.texto}</Rico></p>
            <p className="acciones"><Fuera className="boton" href={p.demo} aria-label={`Demo de ${p.titulo}`}>Demo</Fuera><Fuera href={p.github} aria-label={`${p.titulo} en GitHub`}><Icono id="github" />GitHub</Fuera></p>
          </T>
        ))}
      </section>
    ),
    actividad: (
      <section id="actividad" aria-label="Actividad">
        <T de="actividad" c="c"><h2>Días que codifico</h2></T>
        {!lectura && meses.map(([k, n]) => <div key={k} data-t="mes" data-i={k} className="txt mes" aria-hidden="true">{n}</div>)}
        <T de="total" c="c">{dias ? <><p className="gordo">{dias.reduce((s, x) => s + x.n, 0)} contribuciones en el último año.</p>{!lectura && <p>Cada edificio es un día.</p>}</> : <p className="gordo">Mi actividad en GitHub</p>}</T>
      </section>
    ),
    cv: (
      <section id="cv" aria-label="Currículum">
        <T de="cv" c="c"><h2>Currículum</h2><p className="acciones centro"><a className="boton" href={d.cv} download="brundindev_curriculum.pdf">Descargar CV</a></p></T>
        <T de="experiencia" c="ancho"><h3>Experiencia laboral</h3><h4>{ex.empresa}</h4><p>{ex.puesto}. {ex.fecha}. {ex.lugar}</p><p>{ex.texto}</p></T>
        <T de="aprendido" c="ancho"><h3>Conocimientos adquiridos</h3><ul className="lista">{ex.aprendido.map((x) => <li key={x}>{x}</li>)}</ul><p>{ex.cierre}</p></T>
        <T de="educacion" c="ancho"><h3>Educación</h3><div>{d.educacion.map(([c, t, f, l]) => <div className="estudio" key={c}><h4>{c}</h4><p>{t}<br />{f}. {l}</p></div>)}</div></T>
        <T de="tecnicas" c="ancho"><h3>Skills técnicas</h3><dl>{d.tecnicas.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></T>
      </section>
    ),
    contacto: (
      <section id="contacto" aria-label="Contacto">
        <T de="contacto" c="c"><h2>Encuéntrame en</h2><p>Siéntete libre de conectar conmigo</p><ul className="redes">{d.redes.map(([id, n, u]) => <li key={id}><Fuera href={u}><Icono id={id} />{n}</Fuera></li>)}</ul></T>
        <T de="pie" c="c"><footer className="pie"><span>Designed and Developed by @brundindev</span><Fuera href={d.repo}>Código de esta web</Fuera><span>Copyright © {new Date().getFullYear()} BD</span></footer></T>
      </section>
    ),
  };
  return (
    <>
      {titulo && <h1 className="txt titular">{titulo}</h1>}
      {Object.keys(partes).filter((k) => !solo || solo.includes(k)).map((k) => <Fragment key={k}>{partes[k]}</Fragment>)}
    </>
  );
}
export default memo(Textos);
