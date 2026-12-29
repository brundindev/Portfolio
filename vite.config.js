import { readFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// `npm run preview` sirve la web con las mismas cabeceras de seguridad que producción.
const { headers, rewrites } = JSON.parse(readFileSync(new URL("./vercel.json", import.meta.url)));
const global = Object.fromEntries(
  headers.find((h) => h.source === "/(.*)").headers.map((h) => [h.key, h.value])
);
// En local no hay HTTPS.
global["Content-Security-Policy"] = global["Content-Security-Policy"].replace("; upgrade-insecure-requests", "");
delete global["Strict-Transport-Security"];

// Misma ruta que en Vercel, con caché: la API limita el número de peticiones.
const api = rewrites.find((r) => r.source === "/api/contributions").destination;
let cache = { at: 0, body: "" };
async function contributions(req, res, next) {
  if (req.url.split("?")[0] !== "/api/contributions") return next();
  if (Date.now() - cache.at > 36e5) {
    const r = await fetch(api).catch(() => null);
    if (r?.ok) cache = { at: Date.now(), body: await r.text() };
  }
  res.statusCode = cache.body ? 200 : 502;
  res.setHeader("Content-Type", "application/json");
  res.end(cache.body || "{}");
}
const apiPlugin = {
  name: "contributions",
  configureServer: (s) => void s.middlewares.use(contributions),
  configurePreviewServer: (s) => void s.middlewares.use(contributions),
};

export default defineConfig({
  plugins: [react(), apiPlugin],
  build: { sourcemap: false, assetsInlineLimit: 0, modulePreload: { polyfill: false } },
  server: { host: "127.0.0.1" },
  preview: { host: "127.0.0.1", headers: global },
});
