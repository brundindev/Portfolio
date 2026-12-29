import { anillos, CIUDAD, NOMBRE } from "./ruta";

// Dónde se lee cada texto. Se define en píxeles de pantalla en el momento de leerlo (parada u, a distancia D),
// y de ahí sale su sitio en el espacio: así el diseño es exacto en cualquier pantalla.
export function sitio(id, i, m, r) {
  const { W, H, alto, F } = m, mar = Math.max(20, W * (alto ? 0.055 : 0.045)), arriba = alto ? 104 : 84, abajo = alto ? Math.max(28, H - document.documentElement.clientHeight + 24) : 40, maxH = H - arriba - abajo, centro = arriba + maxH / 2;
  const anc = (NOMBRE.ancho(alto) * F) / r.z0, media = anc * 0.066;
  switch (id) {
    case "saludo": return { u: 0, D: r.z0 - 0.5, izq: W / 2 - anc / 2, bajo: H / 2 - media - (alto ? 14 : 20), lejos: 3 };
    case "oficios": return { u: 0, D: r.z0 - 0.5, izq: W / 2 - anc / 2, techo: H / 2 + media + (alto ? 26 : 44), ancho: alto ? 0 : anc, lejos: 3 };
    case "titulo": return { u: 1.2, D: 8, lejos: 1.4 };
    case "presentacion": return { u: 1.75 + i * 0.48, D: 8.5, dx: alto ? 0 : (i % 2 ? 1 : -1) * Math.min(W * 0.17, 280), giro: alto ? 0 : i % 2 ? -0.2 : 0.2, lejos: 1.55 };
    case "yo": return alto ? { u: 5, D: 13, izq: mar, techo: H * 0.5 + Math.min(0.26 * W, 0.115 * H) + 14, maxH: H * 0.5 - Math.min(0.26 * W, 0.115 * H) - 14 - abajo } : { u: 5, D: 13, izq: mar, giro: 0.26, maxH };
    case "aficiones": return alto ? { u: 5, D: 13, izq: mar, techo: arriba, maxH: H * 0.5 - Math.min(0.26 * W, 0.115 * H) - arriba - 22 } : { u: 5, D: 13, der: mar, giro: -0.26, maxH };
    case "cita": return { u: 6.05, D: 8.5, lejos: 1.9, cerca: 0.8 };
    case "habilidades": return { u: 7, D: 14, cerca: 0.5, lejos: 1.35 };
    case "herramientas": return { u: 8, D: 11, cerca: 0.5, lejos: 1.25 };
    case "icono": { const [x, y, z, s] = anillos(m)[i]; return { mundo: [x, y - s * 0.68, z], k: (i < 12 ? 13 : 10) / F, cerca: 3, lejos: i < 12 ? 22 : 13 }; }
    case "proyecto": return alto ? { u: 9 + i, D: r.dP - 1, techo: arriba + r.altoCaptura + 22, izq: mar, maxH: H - arriba - r.altoCaptura - 22 - abajo, lejos: 1.35 }
      : { u: 9 + i, D: r.dP - 1.5, [i % 2 ? "der" : "izq"]: mar, giro: i % 2 ? -0.14 : 0.14, maxH, lejos: 1.45 };
    case "actividad": return { u: 15.3, D: 21, techo: H * 0.17, lejos: 1.5 };
    case "mes": return { mundo: [0, -2.4, CIUDAD.z - (i / 7) * CIUDAD.paso], k: 0.0125, cerca: 6, lejos: 19 };
    case "total": return { u: 17, D: 18, techo: H * 0.2, lejos: 1.7 };
    case "cv": return { u: 18.1, D: 9, dx: alto ? 0 : -W * 0.17, lejos: 1.5 };
    case "experiencia": case "aprendido": case "educacion": case "tecnicas": return { u: { experiencia: 18.8, aprendido: 19.33, educacion: 19.95, tecnicas: 20.44 }[id], D: 8, izq: mar, giro: alto ? 0 : 0.1, maxH, centro, lejos: 1.6 };
    case "contacto": return { u: 22, D: 12, bajo: H * (alto ? 0.44 : 0.41), maxH: H * 0.41 - arriba + 24, lejos: 2 };
    case "pie": return { u: 22, D: 12, bajo: H - (alto ? abajo : 36), lejos: 2 };
  }
}
