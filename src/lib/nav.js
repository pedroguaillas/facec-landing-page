import { registerUrl } from "./links.js";

/**
 * Secciones (ids) que existen en cada página. El header y el footer enlazan a
 * secciones con "#id": si la página actual tiene esa sección, el enlace queda
 * como "#id" (scroll en la misma página); si no, apunta a "/#id" (página principal).
 */
const sectionsByPage = {
  "/": ["precios", "finanzas", "caracteristicas", "faq", "contactame"],
  "/firma-electronica": ["precios", "faq"],
  "/arriendos": ["faq"],
};

export function sectionHref(pathname, id) {
  const path = pathname.replace(/\/+$/, "") || "/";
  return sectionsByPage[path]?.includes(id) ? `#${id}` : `/#${id}`;
}

/** Páginas cuyos enlaces de registro llevan utm_source para medir de dónde vienen los registros. */
const registerUtmByPage = {
  "/gracias-firma": "gracias-firma",
  "/arriendos": "arriendos",
};

export function registerHref(pathname) {
  return registerUrl(registerUtmByPage[pathname.replace(/\/+$/, "") || "/"]);
}
