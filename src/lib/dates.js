// Fechas relativas al mes actual para los ejemplos de facturas recurrentes.
// El sitio es estático: el HTML sale con las fechas del día de compilación y
// src/scripts/live-dates.js las vuelve a calcular en el navegador con la fecha
// del visitante, para que nunca se vean desactualizadas.

const MONTHS = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

/**
 * Rellena una plantilla con el mes que está `offset` meses después del actual
 * (0 = este mes, 1 = el próximo, -1 = el anterior).
 *   {mes} → "diciembre" · {Mes} → "Diciembre" · {mes_corto} → "dic" · {año} → "2026"
 */
export function fillDate(template, offset = 0, now = new Date()) {
  const d = new Date(now.getFullYear(), now.getMonth() + offset, 1);
  const month = MONTHS[d.getMonth()];
  return template
    .replaceAll("{mes_corto}", month.slice(0, 3))
    .replaceAll("{Mes}", month[0].toUpperCase() + month.slice(1))
    .replaceAll("{mes}", month)
    .replaceAll("{año}", String(d.getFullYear()));
}
