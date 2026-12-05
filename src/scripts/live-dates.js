// Recalcula en el navegador los textos con fechas relativas.
// Uso en el HTML: <span data-date-tpl="1 de {mes} · 08:00" data-date-offset="1">…</span>
// (ver src/lib/dates.js para las variables disponibles).
import { fillDate } from "../lib/dates.js";

const now = new Date();
document.querySelectorAll("[data-date-tpl]").forEach((el) => {
  el.textContent = fillDate(el.dataset.dateTpl, Number(el.dataset.dateOffset ?? 0), now);
});
