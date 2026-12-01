/**
 * Temporada navideña FACEC: del 1 de diciembre al 6 de enero (inclusive),
 * evaluado en la zona horaria America/Guayaquil.
 *
 * - `?navidad=1` en la URL fuerza el modo navidad (para probar antes de diciembre).
 * - `?navidad=0` lo fuerza apagado.
 *
 * IMPORTANTE: esta función debe ser autocontenida (sin imports ni variables externas)
 * porque Layout.astro la serializa con `toString()` dentro de un script inline en <head>,
 * para aplicar la clase `navidad` en <html> antes del primer pintado (sin parpadeo).
 * El sitio es estático, así que la fecha se evalúa en el navegador, no en el build.
 *
 * @param {Date} [now]
 * @param {string} [search] query string, p. ej. "?navidad=1"
 * @returns {boolean}
 */
export function isNavidad(now, search) {
  if (now === undefined) now = new Date();
  if (search === undefined) search = typeof location !== "undefined" ? location.search : "";

  var forced = /[?&]navidad=([01])(?:&|$)/.exec(search);
  if (forced) return forced[1] === "1";

  var parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Guayaquil",
    month: "numeric",
    day: "numeric",
  }).formatToParts(now);
  var month = 0;
  var day = 0;
  for (var i = 0; i < parts.length; i++) {
    if (parts[i].type === "month") month = Number(parts[i].value);
    if (parts[i].type === "day") day = Number(parts[i].value);
  }
  return month === 12 || (month === 1 && day <= 6);
}
