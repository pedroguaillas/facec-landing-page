// Lógica pura de la calculadora de precios. Se usa en el render estático
// (estado inicial sin JavaScript) y en el script del navegador, para que ambos
// calculen exactamente lo mismo.
import { pricing } from "../data/pricing.js";
import { whatsappUrl } from "./links.js";

export { pricing };

export const PLAN_IDS = /** @type {const} */ (["facturacion", "financiero"]);

/** 1200 -> "1.200" */
export const formatInt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

/** Dinero: enteros sin decimales ("$60"), el resto con 2 ("$5,00"). */
export function formatMoney(n, decimals) {
  const d = decimals ?? (Number.isInteger(n) ? 0 : 2);
  const [int, dec] = n.toFixed(d).split(".");
  return "$" + formatInt(Number(int)) + (dec ? "," + dec : "");
}

/** Costo por comprobante: 2 decimales, o 3 si es menor a $0,01. */
export const formatUnit = (n) => formatMoney(n, n < 0.01 ? 3 : 2);

/** "175", "1.200", "Ilimitado" */
export const tierLabel = (tier) => (tier.limit === null ? "Ilimitado" : formatInt(tier.limit));

/** "plan de 300" / "plan Ilimitado" */
const tierPhrase = (tier) => (tier.limit === null ? "plan Ilimitado" : `plan de ${formatInt(tier.limit)}`);

/** Nivel más pequeño que cubre el uso anual (más de 1.200 al año = Ilimitado). */
export function recommendTier(monthly) {
  const annual = monthly * 12;
  const idx = pricing.tiers.findIndex((t) => t.limit !== null && annual <= t.limit);
  return idx === -1 ? pricing.tiers.length - 1 : idx;
}

/** Precio anual más bajo de todos los planes (sin firma incluida), p. ej. "$20". */
export const lowestPrice = formatMoney(
  Math.min(...pricing.tiers.flatMap((t) => PLAN_IDS.map((plan) => t.prices[plan].sin))),
);

export const priceOf = (tierIdx, plan, firma) => pricing.tiers[tierIdx].prices[plan][firma];

const packsFor = (excess) => Math.ceil(excess / pricing.extraPack.size);

/**
 * Si el uso supera el nivel anterior "por poco" (hasta `extraPack.tipMaxPacks` paquetes)
 * y ese nivel + paquetes de 100 extra sale más barato que el nivel elegido,
 * devuelve el texto del tip; si no, null.
 */
export function extraPackTip(tierIdx, monthly, plan, firma) {
  if (tierIdx === 0) return null;
  const annual = monthly * 12;
  const prev = pricing.tiers[tierIdx - 1];
  if (annual <= prev.limit) return null;
  const packs = packsFor(annual - prev.limit);
  if (packs > pricing.extraPack.tipMaxPacks) return null;
  const combo = priceOf(tierIdx - 1, plan, firma) + packs * pricing.extraPack.price;
  const current = priceOf(tierIdx, plan, firma);
  if (combo >= current) return null;
  const packText = packs === 1 ? "1 paquete extra" : `${packs} paquetes extra`;
  return `Tip: te conviene el ${tierPhrase(prev)} + ${packText} (${formatMoney(combo)}) en lugar del ${tierPhrase(
    pricing.tiers[tierIdx]
  )} (${formatMoney(current)}).`;
}

/** Si el cliente eligió a mano un nivel que no cubre su uso, avisa cuántos paquetes necesitaría. */
export function shortfallNote(tierIdx, monthly) {
  const tier = pricing.tiers[tierIdx];
  const annual = monthly * 12;
  if (tier.limit === null || annual <= tier.limit) return null;
  const packs = packsFor(annual - tier.limit);
  const cost = packs * pricing.extraPack.price;
  return `Con tu uso (${formatInt(annual)} al año) necesitarías ${packs === 1 ? "1 paquete extra" : `${packs} paquetes extra`} de ${pricing.extraPack.size} comprobantes (+${formatMoney(cost)}).`;
}

function waLink(plan, tierIdx, firma) {
  const tier = pricing.tiers[tierIdx];
  const qty = tier.limit === null ? "comprobantes ilimitados" : `${formatInt(tier.limit)} comprobantes al año`;
  const msg = `Hola, quiero el ${pricing.plans[plan].name} de ${qty} ${firma === "con" ? "con firma" : "sin firma"} (${formatMoney(
    priceOf(tierIdx, plan, firma)
  )})`;
  return whatsappUrl(msg);
}

/** Barras del gráfico: costo por comprobante a capacidad completa de cada nivel con límite. */
export function chartRows(plan, firma) {
  const rows = pricing.tiers
    .map((t, i) => ({ idx: i, limit: t.limit, unit: t.limit ? priceOf(i, plan, firma) / t.limit : null }))
    .filter((r) => r.unit !== null);
  const max = Math.max(...rows.map((r) => r.unit));
  return rows.map((r) => ({ ...r, width: (r.unit / max) * 100, unitText: formatUnit(r.unit) }));
}

/** Estado completo de la calculadora. */
export function computeState({ monthly, tierIdx, firma }) {
  const recommended = recommendTier(monthly);
  const tier = tierIdx ?? recommended;
  const annual = monthly * 12;

  const plans = Object.fromEntries(
    PLAN_IDS.map((plan) => {
      const price = priceOf(tier, plan, firma);
      return [
        plan,
        {
          price,
          priceText: formatMoney(price),
          monthlyText: formatMoney(price / 12, 2),
          unit: price / annual,
          unitText: formatUnit(price / annual),
          tip: extraPackTip(tier, monthly, plan, firma),
          wa: waLink(plan, tier, firma),
        },
      ];
    })
  );

  const diff = plans.financiero.price - plans.facturacion.price;
  const firmaDelta = (plan) => priceOf(tier, plan, "con") - priceOf(tier, plan, "sin");
  const firmaSaving = firmaDelta("facturacion") - firmaDelta("financiero");

  return {
    monthly,
    annual,
    recommended,
    tier,
    firma,
    plans,
    shortfall: shortfallNote(tier, monthly),
    upsell: { diffText: formatMoney(diff), diffMonthlyText: formatMoney(diff / 12, 2) },
    firmaSavingText: firma === "con" && firmaSaving > 0 ? formatMoney(firmaSaving) : null,
  };
}
