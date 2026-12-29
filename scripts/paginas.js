// Después de compilar: una página HTML por dirección, con su contenido, sus metadatos y sus datos estructurados.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
const { cuerpo, datos } = await import("../dist-ssr/estatico.js");
const { ORIGEN, PAGINAS, canonica } = await import("../src/seo.js");

const plantilla = readFileSync("dist/index.html", "utf8"), letra = readdirSync("dist/assets").find((f) => /^hanken.*\.woff2$/.test(f));
const limpia = (t) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const cambia = (html, busca, pon) => { if (!busca.test(html)) throw new Error(`Falta en index.html: ${busca}`); return html.replace(busca, () => pon); };
const meta = (html, tipo, clave, valor) => cambia(html, new RegExp(`<meta ${tipo}="${clave}" content="[^"]*" />`), `<meta ${tipo}="${clave}" content="${limpia(valor)}" />`);

function pagina(ruta, robots) {
  const p = PAGINAS[ruta], texto = p.texto ?? PAGINAS["/"].texto; let h = plantilla;
  h = cambia(h, /<title>[^<]*<\/title>/, `<title>${limpia(p.titulo)}</title>`);
  h = cambia(h, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${canonica(ruta)}" />\n  <link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/${letra}" />`);
  for (const [t, k, v] of [["name", "description", texto], ["name", "robots", robots], ["property", "og:url", canonica(ruta)], ["property", "og:title", p.titulo], ["property", "og:description", texto]]) h = meta(h, t, k, v);
  if (p.indexa) h = cambia(h, /<\/head>/, `  <script type="application/ld+json">${JSON.stringify(datos(ruta)).replace(/</g, "\\u003c")}</script>\n</head>`);
  return cambia(h, /<div id="root"><\/div>/, `<div id="root">${cuerpo(ruta)}</div>`);
}
const abierta = "index, follow, max-image-preview:large, max-snippet:-1";
for (const ruta of Object.keys(PAGINAS)) { mkdirSync(`dist${ruta}`, { recursive: true }); writeFileSync(`dist${ruta === "/" ? "" : ruta}/index.html`, pagina(ruta, abierta)); }
writeFileSync("dist/404.html", pagina("/", "noindex").replace(/\n? *<script type="application\/ld\+json">.*?<\/script>/, ""));

const hoy = new Date().toISOString().slice(0, 10), indexadas = Object.keys(PAGINAS).filter((r) => PAGINAS[r].indexa);
writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexadas.map((r) => `  <url><loc>${ORIGEN}${r}</loc><lastmod>${hoy}</lastmod></url>`).join("\n")}\n</urlset>\n`);
rmSync("dist-ssr", { recursive: true });
console.log(`✓ ${Object.keys(PAGINAS).length} páginas, 404 y sitemap`);
