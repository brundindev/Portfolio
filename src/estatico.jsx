// Solo se usa al compilar: escribe en HTML el contenido de cada dirección, para buscadores y para quien no tenga JavaScript.
import { renderToStaticMarkup } from "react-dom/server";
import Textos from "./Textos";
import * as d from "./contenido";
import { ORIGEN, PAGINAS } from "./seo";
import { SECCIONES } from "./vuelo/ruta";

const PARTES = { "/about": ["yo"], "/project": ["proyectos"], "/resume": ["cv"] };
export const cuerpo = (ruta) => renderToStaticMarkup(
  <>
    <header className="barra">
      <a href="/">brundindev</a>
      <nav aria-label="Principal">{SECCIONES.slice(1).map((s) => <a key={s.id} href={s.ruta} aria-current={s.ruta === ruta ? "location" : undefined}>{s.nombre}</a>)}</nav>
    </header>
    <main><Textos lectura solo={PARTES[ruta]} titulo={PARTES[ruta] && PAGINAS[ruta].titulo.split(" | ")[0]} /></main>
  </>
);

const YO = `${ORIGEN}/#brundindev`, nombre = "Alejandro Jimenez Brundin";
const persona = {
  "@type": "Person", "@id": YO, name: nombre, alternateName: "brundindev", url: `${ORIGEN}/`, image: `${ORIGEN}/icon-512.png`, jobTitle: "Desarrollador Full Stack", description: PAGINAS["/"].texto,
  address: { "@type": "PostalAddress", addressLocality: "Alicante", addressCountry: "ES" }, sameAs: d.redes.map((r) => r[2]),
  knowsAbout: [...new Set(["Desarrollo web", "Desarrollo de aplicaciones multiplataforma", ...d.habilidades.map((h) => h[1]), "Spring Boot"])],
  alumniOf: { "@type": "EducationalOrganization", name: "Escuela FP FEMPA" },
};
const obra = (p) => ({ "@type": "SoftwareSourceCode", name: p.titulo, description: p.texto, codeRepository: p.github, url: p.demo, author: { "@id": YO }, inLanguage: "es" });
export function datos(ruta) {
  const url = ORIGEN + ruta, pagina = PAGINAS[ruta];
  const web = { "@type": "WebSite", "@id": `${ORIGEN}/#web`, url: `${ORIGEN}/`, name: "brundindev", inLanguage: "es", author: { "@id": YO } };
  const base = { "@id": url, url, name: pagina.titulo, description: pagina.texto, inLanguage: "es", isPartOf: { "@id": web["@id"] } };
  const hoja = ruta === "/project" ? { "@type": "CollectionPage", ...base, mainEntity: { "@type": "ItemList", itemListElement: d.proyectos.map((p, i) => ({ "@type": "ListItem", position: i + 1, item: obra(p) })) } }
    : { "@type": ruta === "/resume" ? "WebPage" : "ProfilePage", ...base, [ruta === "/resume" ? "about" : "mainEntity"]: { "@id": YO } };
  return { "@context": "https://schema.org", "@graph": [web, persona, hoja] };
}
