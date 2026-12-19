// Gesundheitspruefung des Shops (Cron): Datenbank, PayPal-Zugang, wichtige Seiten. Liefert nur Kurztexte, nie Zugangsdaten.
import type { ShopEnv } from "./env";
import { sichtbareProdukte } from "../produkte";

export interface Gesundheit { ok: boolean; fehler: string[]; geprueft: string[] }

const BASIS = { sandbox: "https://api-m.sandbox.paypal.com", live: "https://api-m.paypal.com" } as const;
// Erste sichtbare Produktseite wird aus dem Katalog genommen (keine feste Adresse, die spaeter entfallen kann).
function seiten(): string[] {
  const erstes = sichtbareProdukte()[0]?.slug;
  return ["/3d-druck", "/3d-druck/warenkorb", "/3d-druck/bestellung", ...(erstes ? [`/3d-druck/${erstes}`] : [])];
}

async function mitZeit<T>(f: () => Promise<T>): Promise<{ ok: true; wert: T } | { ok: false; grund: string }> {
  try { return { ok: true, wert: await f() }; } catch (e) { return { ok: false, grund: e instanceof Error ? e.name : "Fehler" }; }
}

export async function pruefeGesundheit(env: ShopEnv, fetchImpl: typeof fetch = fetch): Promise<Gesundheit> {
  const fehler: string[] = [];
  const geprueft: string[] = [];

  // 1. Datenbank
  geprueft.push("Datenbank");
  if (!env.dbUrl || !env.dbAnonKey) fehler.push("Datenbank: Zugangsvariablen fehlen");
  else {
    const r = await mitZeit(() => fetchImpl(`${env.dbUrl}/rest/v1/rpc/shop_einstellungen_lesen`, {
      method: "POST",
      headers: { apikey: env.dbAnonKey!, Authorization: `Bearer ${env.dbAnonKey}`, "Content-Type": "application/json" },
      body: "{}", signal: AbortSignal.timeout(8000), cache: "no-store",
    }));
    if (!r.ok) fehler.push(`Datenbank nicht erreichbar (${r.grund})`);
    else if (!r.wert.ok) fehler.push(`Datenbank antwortet mit Fehler ${r.wert.status}`);
  }

  // 2. PayPal-Zugang (Token holen, sonst nichts)
  geprueft.push("PayPal");
  if (!env.paypalClientId || !env.paypalClientSecret) fehler.push("PayPal: Zugangsdaten fehlen");
  else {
    const auth = Buffer.from(`${env.paypalClientId}:${env.paypalClientSecret}`).toString("base64");
    const r = await mitZeit(() => fetchImpl(`${BASIS[env.paypalEnv]}/v1/oauth2/token`, {
      method: "POST",
      headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/x-www-form-urlencoded" },
      body: "grant_type=client_credentials", signal: AbortSignal.timeout(8000), cache: "no-store",
    }));
    if (!r.ok) fehler.push(`PayPal nicht erreichbar (${r.grund})`);
    else if (!r.wert.ok) fehler.push(`PayPal-Zugang abgelehnt (${r.wert.status}), Zugangsdaten pruefen`);
  }

  // 3. Seiten laden (Status 200)
  for (const pfad of seiten()) {
    geprueft.push(pfad);
    const r = await mitZeit(() => fetchImpl(env.siteUrl + pfad, { signal: AbortSignal.timeout(10000), cache: "no-store", redirect: "follow" }));
    if (!r.ok) fehler.push(`${pfad} nicht erreichbar (${r.grund})`);
    else if (r.wert.status !== 200) fehler.push(`${pfad} liefert Status ${r.wert.status}`);
  }

  return { ok: fehler.length === 0, fehler, geprueft };
}
