// Datos de la página /arriendos (propietarios que facturan arriendos cada mes).
// Los precios salen de src/data/pricing.js: no escribir valores a mano.
import { pricing, formatMoney, formatInt } from "./pricing.js";
import { registerUrl, whatsappUrl } from "./links.js";

export const rentLinks = {
  register: registerUrl("arriendos"),
  whatsapp: whatsappUrl("Hola, tengo arriendos y quiero facturarlos automáticamente"),
  signature: "/firma-electronica",
  prices: "/#precios",
};

// Un inquilino = 12 facturas al año. Solo niveles con límite y Plan Facturación sin firma.
const FACTURAS_POR_INQUILINO = 12;
const TIERS_SHOWN = 3;

export const rentTiers = pricing.tiers
  .filter((t) => t.limit !== null)
  .slice(0, TIERS_SHOWN)
  .map((t) => {
    const price = t.prices.facturacion.sin;
    return {
      tenants: Math.floor(t.limit / FACTURAS_POR_INQUILINO),
      receipts: formatInt(t.limit),
      price,
      priceText: formatMoney(price),
    };
  });

const first = rentTiers[0];
const perMonth = first.price / 12;

export const rentPricing = {
  planName: pricing.plans.facturacion.name,
  firstTenants: first.tenants,
  firstPriceText: first.priceText,
  // "Menos de $2 al mes" (si el precio mensual es exacto: "Solo $2 al mes")
  perMonthText: Number.isInteger(perMonth)
    ? `Solo ${formatMoney(perMonth)} al mes`
    : `Menos de ${formatMoney(Math.ceil(perMonth))} al mes`,
};

// Preguntas frecuentes: se muestran en el acordeón y en el JSON-LD FAQPage.
// No agregar preguntas sobre impuestos, tarifas de IVA u obligaciones tributarias.
export const rentFaqs = [
  {
    q: "¿Puedo facturar varias propiedades desde una misma cuenta?",
    a: "Sí. Creas una factura recurrente por cada inquilino o propiedad y todas se emiten solas en la fecha que elijas.",
  },
  {
    q: "¿Qué pasa si el inquilino se va antes de terminar el contrato?",
    a: "Pausas o finalizas la factura recurrente cuando quieras, y no se emiten más facturas.",
  },
  {
    q: "¿El inquilino recibe la factura en su correo?",
    a: "Sí. FACEC la autoriza en el SRI y la envía automáticamente al correo del inquilino.",
  },
  {
    q: "¿Sirve para locales comerciales y para vivienda?",
    a: "Sí, puedes facturar cualquier tipo de arriendo.",
  },
  {
    q: "¿Necesito instalar algo?",
    a: "No. FACEC funciona en la nube, desde el celular o la computadora.",
  },
];
