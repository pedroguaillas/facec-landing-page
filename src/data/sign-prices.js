/**
 * Planes de la Firma Electrónica (precios en USD, IVA incluido).
 * Única fuente de verdad: el título de /firma-electronica, la portada, la tabla
 * de precios y el cierre leen de aquí. No repetir precios en el HTML.
 */
export const signaturePlans = [
  { label: "7 días", price: 7.77, desc: "Certificado válido por una semana.", highlight: false },
  { label: "30 días", price: 9.99, desc: "Certificado válido por 1 mes.", highlight: false },
  { label: "1 año", price: 17.91, desc: "Certificado válido por un año.", highlight: false },
  { label: "2 años", price: 27.85, desc: "Certificado válido por dos años.", highlight: true },
  { label: "3 años", price: 36.81, desc: "Certificado válido por tres años.", highlight: false },
  { label: "4 años", price: 45.76, desc: "Certificado válido por cuatro años.", highlight: false },
  { label: "5 años", price: 53.72, desc: "Certificado válido por cinco años.", highlight: false },
];

/** Formato de precio de firmas: "$7.77" */
export const formatSignPrice = (price) => `$${price.toFixed(2)}`;

/** Precio más bajo, p. ej. "$7.77" */
export const signatureFrom = formatSignPrice(Math.min(...signaturePlans.map((p) => p.price)));
