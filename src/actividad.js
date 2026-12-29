// Actividad real de GitHub, con los datos validados. Devuelve null si falla.
export async function actividad() {
  try {
    const r = await fetch("/api/contributions", { credentials: "omit", signal: AbortSignal.timeout(8000) });
    if (!r.ok) return null;
    const { contributions } = await r.json();
    const dias = contributions.slice(0, 371).map((c) => ({
      fecha: String(c.date),
      n: Math.max(0, Math.trunc(Number(c.count)) || 0),
      nivel: Math.min(4, Math.max(0, Math.trunc(Number(c.level)) || 0)),
    }));
    return dias.length && dias.every((d) => /^\d{4}-\d\d-\d\d$/.test(d.fecha)) ? dias : null;
  } catch {
    return null;
  }
}
