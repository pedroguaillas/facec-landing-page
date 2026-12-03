import { pricing, PLAN_IDS, formatMoney } from "./pricing.js";

/** Enlaces de la página /gracias-firma (se envía por WhatsApp cuando la firma es aprobada). */
const wa = (text) => `https://wa.me/${pricing.whatsapp}?text=${encodeURIComponent(text)}`;

export const thanksLinks = {
  register: `${pricing.registerUrl}?utm_source=gracias-firma`,
  quoteWeb: wa("Hola, quiero cotizar una página web"),
  signatureHelp: wa("Hola, necesito ayuda con mi firma electrónica"),
  prices: "/#precios",
};

/** Precio anual más bajo de todos los planes (sin firma incluida), p. ej. "$20". */
export const lowestPrice = formatMoney(
  Math.min(...pricing.tiers.flatMap((t) => PLAN_IDS.map((plan) => t.prices[plan].sin))),
);
