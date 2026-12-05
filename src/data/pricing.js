/**
 * Planes de FACEC (solo anuales, IVA incluido).
 * Única fuente de verdad para la sección de precios: no repetir precios en el HTML.
 *
 * limit: comprobantes al año (null = ilimitado)
 * prices[plan][firma]: precio anual en USD; firma "con" = firma electrónica de 1 año incluida
 */
export const pricing = {
  currency: "USD",
  // tipMaxPacks: el tip "nivel anterior + paquetes" solo aparece si el uso supera ese nivel
  // por poco (hasta este número de paquetes).
  extraPack: { size: 100, price: 5, tipMaxPacks: 1 },
  slider: { min: 5, max: 300, step: 5, default: 25 },
  whatsapp: "593959649714",
  registerUrl: "https://app.facec.ec/register",

  tiers: [
    {
      limit: 175,
      reference: "~15 al mes",
      prices: { facturacion: { sin: 20, con: 35 }, financiero: { sin: 40, con: 50 } },
    },
    {
      limit: 300,
      reference: "~25 al mes",
      prices: { facturacion: { sin: 30, con: 45 }, financiero: { sin: 60, con: 70 } },
    },
    {
      limit: 600,
      reference: "~50 al mes",
      prices: { facturacion: { sin: 45, con: 60 }, financiero: { sin: 90, con: 100 } },
    },
    {
      limit: 1200,
      reference: "~100 al mes",
      prices: { facturacion: { sin: 60, con: 75 }, financiero: { sin: 120, con: 130 } },
    },
    {
      limit: null,
      reference: "sin límite",
      prices: { facturacion: { sin: 80, con: 95 }, financiero: { sin: 160, con: 170 } },
    },
  ],

  plans: {
    facturacion: {
      name: "Plan Facturación",
      tagline: "Cumple con el SRI y factura en segundos",
      featuresIntro: null,
      features: [
        "Todos los comprobantes electrónicos: facturas, notas de crédito, retenciones, guías de remisión, liquidaciones de compra, reembolsos, proformas y notas de venta",
        "Facturas recurrentes automáticas (arriendos, pensiones, mantenimiento)",
        "Carga masiva desde Excel",
        "Impresoras térmicas",
        "Envío automático por email",
        "Varias sucursales y puntos de emisión",
        "Reportes en Excel y PDF",
      ],
    },
    financiero: {
      name: "Plan Financiero",
      tagline: "Factura, cobra y controla tus finanzas",
      featuresIntro: "Todo lo del Plan Facturación, más:",
      features: [
        "Ventas y compras a crédito con abonos",
        "Anticipos de clientes y proveedores",
        "Cuentas por cobrar y por pagar",
        "Cajas y bancos",
        "Ingresos y gastos clasificados",
        "Control de inventario",
        "Panel “Salud de tu negocio”",
        "Calculadora de fechas tributarias",
      ],
    },
  },
};
