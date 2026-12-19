"use client";
// Meldet unerwartete Browser-Fehler im Shop an /api/shop/fehlermeldung (Telegram an Alex). Keine Personendaten:
// nur Fehlertext, die ersten zwei Pfadsegmente und die Fehlerart. Pro Seitenaufruf hoechstens 3 Meldungen.
import { useEffect } from "react";

type Art = "fehler" | "abgelehnt" | "seitenfehler";
let gesendet = 0;

export function meldeShopFehler(art: Art, nachricht: string): void {
  try {
    if (gesendet >= 3 || !nachricht) return;
    gesendet++;
    const body = JSON.stringify({ art, nachricht: String(nachricht).slice(0, 300), seite: window.location.pathname });
    const blob = new Blob([body], { type: "application/json" });
    if (!navigator.sendBeacon || !navigator.sendBeacon("/api/shop/fehlermeldung", blob)) {
      void fetch("/api/shop/fehlermeldung", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true });
    }
  } catch {
    /* Melden darf nie selbst stoeren */
  }
}

export default function FehlerMelder() {
  useEffect(() => {
    const beiFehler = (e: ErrorEvent) => {
      // Skripte fremder Herkunft (Erweiterungen, Werbeblocker) nicht melden
      if (e.filename && !e.filename.startsWith(window.location.origin)) return;
      meldeShopFehler("fehler", `${e.message || "Fehler"}`);
    };
    const beiAblehnung = (e: PromiseRejectionEvent) => {
      const r = e.reason;
      meldeShopFehler("fehler", r instanceof Error ? `${r.name}: ${r.message}` : String(r ?? "Promise abgelehnt"));
    };
    window.addEventListener("error", beiFehler);
    window.addEventListener("unhandledrejection", beiAblehnung);
    return () => {
      window.removeEventListener("error", beiFehler);
      window.removeEventListener("unhandledrejection", beiAblehnung);
    };
  }, []);
  return null;
}
