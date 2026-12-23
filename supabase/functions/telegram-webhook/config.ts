import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

export const TELEGRAM_TOKEN = Deno.env.get("TELEGRAM_BOT_TOKEN") || "";
export const ADMIN_CHAT_ID = String(
  Deno.env.get("TELEGRAM_CHAT_ID") ||
    Deno.env.get("ADMIN_CHAT_ID") ||
    "",
).trim();
export const CUSTOMER_BOT_TOKEN = Deno.env.get("CUSTOMER_BOT_TOKEN") || "";
export const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
export const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
export const TELEGRAM_WEBHOOK_SECRET = Deno.env.get("TELEGRAM_WEBHOOK_SECRET") || "";

export const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

export const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

export const SUPABASE_ANON_KEY = Deno.env.get("SUPABASE_ANON_KEY") || "";

// The business running the store. Set these as function secrets (see docs/); nothing seller-specific is built in.
export const SITE_URL = (Deno.env.get("SITE_URL") || "").replace(/\/$/, "");
export const SITE_HOST = SITE_URL.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
export const STORE_NAME = Deno.env.get("STORE_NAME") || "RetroHub";
/** The support bot's name in its replies, e.g. "Mia" or "Pixel Vault Support". */
export const BOT_NAME = Deno.env.get("SUPPORT_BOT_NAME") || "Retro Chan";
export const BKASH_NUMBER = Deno.env.get("BKASH_NUMBER") || "";
