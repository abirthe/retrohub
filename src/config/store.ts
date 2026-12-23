/**
 * Everything that identifies the business running this store lives here, read from the
 * build environment (see .env.example). Nothing about a particular seller is hard-coded,
 * so any buyer can deploy the store under their own name.
 */
const env = import.meta.env;
const clean = (v: unknown) => (typeof v === "string" ? v.trim() : "");

const siteUrl =
  clean(env.VITE_SITE_URL) ||
  (typeof window !== "undefined" ? window.location.origin : "");

const telegram = clean(env.VITE_SUPPORT_TELEGRAM).replace(/^@/, "");

export const STORE = {
  /** Shown in the header, footer, legal pages and emails. */
  name: clean(env.VITE_STORE_NAME) || "RetroHub",
  /** The legal name of the business (or person) that runs the store. Used in Terms and Privacy. */
  legalName: clean(env.VITE_LEGAL_NAME) || clean(env.VITE_STORE_NAME) || "RetroHub",
  siteUrl: siteUrl.replace(/\/$/, ""),
  siteHost: siteUrl.replace(/^https?:\/\//, "").replace(/\/.*$/, ""),
  supportEmail: clean(env.VITE_SUPPORT_EMAIL),
  /** Telegram username of the customer support bot, without the @. */
  supportTelegram: telegram,
  supportTelegramUrl: telegram ? `https://t.me/${telegram}` : "",
  bkash: {
    number: clean(env.VITE_BKASH_NUMBER),
    /** Percent added to bKash payments to cover the Send Money charge. */
    feePercent: Number(clean(env.VITE_BKASH_FEE_PERCENT) || "1"),
  },
} as const;

/** Splits the store name into two parts for the two-tone wordmark: "RetroHub" → ["Retro", "Hub"]. */
export function wordmarkParts(name: string = STORE.name): [string, string] {
  const spaced = name.trim().split(/\s+/);
  if (spaced.length > 1) return [spaced[0], spaced.slice(1).join(" ")];
  const camel = name.match(/^([A-Z]?[a-z0-9]+)([A-Z].*)$/);
  if (camel) return [camel[1], camel[2]];
  return [name, ""];
}
