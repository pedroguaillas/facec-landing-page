// Preguntas frecuentes de la página principal y de /firma-electronica.
// Se muestran en la sección FAQ de cada página y en su JSON-LD FAQPage
// (src/lib/seo.js quita el HTML para el JSON-LD).
// Las de /arriendos están en src/lib/arriendos.js.
import { registerUrl } from "../lib/links.js";

const linkClass = "font-bold text-sky-700 dark:text-sky-400 underline underline-offset-2";

export const homeFaqs = [
  {
    q: "¿Cómo empiezo a usar FACEC?",
    a: `<a href="${registerUrl()}" class="${linkClass}" target="_blank" rel="noopener">Crea tu cuenta gratis</a> con tu RUC y tu correo. Confirma el correo y tendrás 1 mes de prueba gratis con todas las funciones. Hay una prueba por RUC.`,
  },
  {
    q: "¿Qué necesito para emitir comprobantes electrónicos?",
    a: `Tu firma electrónica en archivo .p12 o .pfx. Si aún no la tienes, puedes <a href="/firma-electronica" class="${linkClass}">obtener tu firma electrónica con nosotros</a>.`,
  },
  {
    q: "¿En qué tiempo me habilitan?",
    a: "El tiempo es inmediato: una vez establecido el plan y enviados los requisitos, se te habilita el usuario para empezar a facturar.",
  },
  {
    q: "¿Puedo llevar cobros, pagos y caja en FACEC?",
    a: "Sí. Registra ventas y compras a crédito, anticipos, abonos, cajas y cuentas bancarias. El panel “Salud de tu negocio” te muestra el dinero proyectado a 30 días, la cartera vencida y el IVA que debes reservar para el SRI.",
  },
  {
    q: "¿Qué pasa si mi plan vence?",
    a: "No podrás emitir nuevos comprobantes hasta renovarlo, pero sigues consultando y descargando tus PDF y XML, y puedes registrar cobros y pagos de lo que ya tienes a crédito.",
  },
  {
    q: "¿Hay combos firma electrónica + facturación?",
    a: "Sí, existen combos con descuentos. Contáctanos y te asesoramos según las necesidades de tu negocio.",
  },
];

export const signatureFaqs = [
  {
    q: "¿La firma es válida para el SRI?",
    a: "Sí, todas nuestras firmas electrónicas cumplen con los requisitos del Servicio de Rentas Internas (SRI) y demás instituciones públicas.",
  },
  {
    q: "¿Puedo usar la firma para facturar?",
    a: "Claro. La firma en formato .p12 es compatible con cualquier sistema de facturación electrónica en Ecuador, para que tus comprobantes sean autorizados en línea por el SRI.",
  },
  {
    q: "¿En cuánto tiempo recibiré mi firma?",
    a: "En promedio, entregamos tu certificado en 5 a 25 minutos después de recibir los requisitos y el pago.",
  },
];
