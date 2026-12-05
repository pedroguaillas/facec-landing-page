// Datos estructurados (JSON-LD) compartidos.
import { pricing, PLAN_IDS } from "./pricing.js";
import { contact, social } from "./links.js";
import { signaturePlans } from "../data/sign-prices.js";

const SITE = "https://www.facec.ec";
const ORG_ID = `${SITE}/#organization`;

const stripTags = (html) => html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

/** FAQPage a partir de [{ q, a }] (a puede traer HTML). */
export const faqPageJsonLd = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: stripTags(f.a) },
  })),
});

// Precios de FACTURACIÓN (planes anuales sin firma), de src/data/pricing.js.
// Los de FIRMAS son otros (src/data/sign-prices.js): no mezclarlos.
const annualPrices = pricing.tiers.flatMap((t) => PLAN_IDS.map((plan) => t.prices[plan].sin));

/**
 * JSON-LD de cada página (Layout.astro). Siempre la organización; además:
 *   schema "software"  → la app de facturación con sus precios (home, arriendos)
 *   schema "signature" → el producto firma electrónica con sus precios (firma-electronica)
 *   schema "none"      → solo la organización (p. ej. gracias-firma)
 */
export const siteJsonLd = ({ description, url, schema = "software" }) => ({
  "@context": "https://schema.org",
  "@graph": [
    organization,
    ...(schema === "software" ? [softwareApplication({ description, url })] : []),
    ...(schema === "signature" ? [signatureProduct({ description, url })] : []),
  ],
});

const organization = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: "FACEC",
  url: SITE,
  logo: `${SITE}/icon-512.png`,
  email: contact.email,
  sameAs: social,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: `+${contact.whatsapp}`,
    contactType: "customer service",
    areaServed: "EC",
    availableLanguage: "es",
  },
};

const softwareApplication = ({ description, url }) => ({
  "@type": "SoftwareApplication",
  name: "FACEC",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description,
  url,
  inLanguage: "es",
  provider: { "@id": ORG_ID },
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: pricing.currency,
    lowPrice: Math.min(...annualPrices),
    highPrice: Math.max(...annualPrices),
    offerCount: annualPrices.length,
  },
});

const signaturePrices = signaturePlans.map((p) => p.price);

const signatureProduct = ({ description, url }) => ({
  "@type": "Product",
  name: "Firma electrónica",
  description,
  url,
  brand: { "@id": ORG_ID },
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "USD",
    lowPrice: Math.min(...signaturePrices),
    highPrice: Math.max(...signaturePrices),
    offerCount: signaturePrices.length,
    seller: { "@id": ORG_ID },
  },
});
