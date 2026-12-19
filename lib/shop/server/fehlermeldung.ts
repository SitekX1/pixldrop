// Browser-Fehlermeldungen aus Warenkorb/Kasse: bereinigen (keine personenbezogenen Daten), buendeln, an Alex melden.
import { erzeugeBremse } from "./spam";
import type { Benachrichtiger } from "./benachrichtigung";

export interface RohMeldung { art?: unknown; nachricht?: unknown; seite?: unknown }
export interface Meldung { art: "fehler" | "abgelehnt" | "seitenfehler"; nachricht: string; seite: string }

const ARTEN = ["fehler", "abgelehnt", "seitenfehler"] as const;

/** Nur die ersten zwei Pfadsegmente (kein Freigabe-Token, keine Bestellnummer), keine Query. */
export function bereinigeSeite(s: unknown): string {
  if (typeof s !== "string") return "";
  const pfad = s.split(/[?#]/)[0];
  if (!pfad.startsWith("/")) return "";
  return "/" + pfad.split("/").filter(Boolean).slice(0, 2).join("/").replace(/[^a-zA-Z0-9\-_/]/g, "").slice(0, 60);
}

/** Meldungstext: Mailadressen, Zahlenfolgen (Telefon, Bestellnummern) und URLs entfernen, einzeilig, max. 160 Zeichen. */
export function bereinigeText(s: unknown): string {
  if (typeof s !== "string") return "";
  return s
    .replace(/[\r\n\t]+/g, " ")
    .replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, "[mail]")
    .replace(/https?:\/\/\S+/g, "[url]")
    .replace(/\d{5,}/g, "[zahl]")
    .trim()
    .slice(0, 160);
}

export function pruefeMeldung(roh: unknown): Meldung | null {
  if (!roh || typeof roh !== "object") return null;
  const r = roh as RohMeldung;
  const art = (ARTEN as readonly unknown[]).includes(r.art) ? (r.art as Meldung["art"]) : "fehler";
  const nachricht = bereinigeText(r.nachricht);
  const seite = bereinigeSeite(r.seite);
  if (!nachricht || !seite.startsWith("/3d-druck")) return null;
  return { art, nachricht, seite };
}

/** Grobe Geraeteangabe aus dem User-Agent (nie der volle UA). */
export function geraetKurz(ua: string): string {
  const u = ua || "";
  if (/bot|crawl|spider|headless|lighthouse|preview|curl|python/i.test(u)) return "bot";
  const os = /iphone|ipad/i.test(u) ? "iOS" : /android/i.test(u) ? "Android" : /windows/i.test(u) ? "Windows" : /mac os/i.test(u) ? "Mac" : "?";
  const br = /edg\//i.test(u) ? "Edge" : /samsungbrowser/i.test(u) ? "Samsung" : /firefox|fxios/i.test(u) ? "Firefox" : /chrome|crios/i.test(u) ? "Chrome" : /safari/i.test(u) ? "Safari" : "?";
  return `${os}/${br}`;
}

const IGNORIERT = /ResizeObserver|Script error|Non-Error promise rejection|extension:|chrome-extension|moz-extension|Load failed|Failed to fetch|NetworkError|AbortError|cancel/i;
export function istIgnoriert(nachricht: string): boolean { return IGNORIERT.test(nachricht); }

// Je Instanz: gleiche Meldung nur einmal pro Stunde, je Absender (IP-Hash oder Kennung) max. 5 in 10 Minuten.
const GEMELDET = new Map<string, number>();
const DEDUP_MS = 60 * 60_000;
const proAbsender = erzeugeBremse(10 * 60_000, 5);

export function zuruecksetzenFuerTests() { GEMELDET.clear(); }

export async function meldeBrowserFehler(
  notifier: Pick<Benachrichtiger, "telegram">,
  m: Meldung,
  absender: string,
  geraet: string,
  jetzt: number = Date.now(),
): Promise<"gesendet" | "doppelt" | "gebremst" | "ignoriert" | "nicht_zugestellt"> {
  if (geraet === "bot" || istIgnoriert(m.nachricht)) return "ignoriert";
  if (proAbsender(absender, jetzt)) return "gebremst";
  const schluessel = `${m.art}|${m.seite}|${m.nachricht}`;
  const zuletzt = GEMELDET.get(schluessel);
  if (zuletzt && jetzt - zuletzt < DEDUP_MS) return "doppelt";
  if (GEMELDET.size > 500) GEMELDET.clear();
  GEMELDET.set(schluessel, jetzt);
  const titel = m.art === "abgelehnt" ? "Server lehnt Kasse/Warenkorb ab" : m.art === "seitenfehler" ? "Seite abgestürzt" : "Browser-Fehler";
  const ok = await notifier.telegram(`⚠ Shop: ${titel}\n${m.seite} · ${geraet}\n${m.nachricht}`);
  return ok ? "gesendet" : "nicht_zugestellt";
}
