// Enlaces y datos de contacto de FACEC. Única fuente: no escribir el número,
// el correo ni la URL de registro a mano en los componentes.
import { pricing } from "../data/pricing.js";

export const contact = {
  whatsapp: pricing.whatsapp, // "593959649714"
  phoneDisplay: "+593 95 964 9714",
  tel: `tel:+${pricing.whatsapp}`,
  email: "info@facec.ec",
  mailto: "mailto:info@facec.ec",
};

export const appUrl = "https://app.facec.ec";

/** Redes sociales (también van en el JSON-LD Organization, "sameAs"). */
export const social = [
  "https://www.facebook.com/facececuador",
  "https://www.instagram.com/facec.ec",
  "https://www.tiktok.com/@facec.ec",
];

/** wa.me con mensaje opcional. */
export const whatsappUrl = (text) =>
  text ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}` : `https://wa.me/${contact.whatsapp}`;

/** Registro en la app, con utm_source opcional para medir de qué página viene. */
export const registerUrl = (utmSource) =>
  utmSource ? `${pricing.registerUrl}?utm_source=${utmSource}` : pricing.registerUrl;
