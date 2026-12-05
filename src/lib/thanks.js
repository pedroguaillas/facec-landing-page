import { lowestPrice } from "./pricing.js";
import { registerUrl, whatsappUrl } from "./links.js";

export { lowestPrice };

/** Enlaces de la página /gracias-firma (se envía por WhatsApp cuando la firma es aprobada). */
export const thanksLinks = {
  register: registerUrl("gracias-firma"),
  quoteWeb: whatsappUrl("Hola, quiero cotizar una página web"),
  signatureHelp: whatsappUrl("Hola, necesito ayuda con mi firma electrónica"),
  prices: "/#precios",
};
