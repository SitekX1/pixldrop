// Aktionscodes (befristeter Prozent-Rabatt auf den Warenwert, nie auf den Versand).
// Reine Funktionen für Server UND Browser. Der Server rechnet verbindlich (server/preise.ts); der Browser zeigt nur die Vorschau.
// Der Rabatt wird auf jeden Einzelpreis angewendet und auf ganze Cent gerundet: Positionen, PayPal-Betrag, Bon und Panel
// rechnen dadurch alle mit denselben (reduzierten) Preisen, eine DB-Änderung ist nicht nötig.

export interface Aktion {
  code: string;
  prozent: number;
  /** Erster und letzter Tag (inklusive, deutsche Zeit) als ISO mit Offset. */
  von: string;
  bis: string;
  /** Text für die Anzeige im Warenkorb. */
  label: string;
  /** Geltungsbereich: "alle" = jeder Artikel, sonst nur Artikel dieser Saison-Gruppe. */
  gilt: "alle" | "weihnachten";
}

// Zeitraum: ab 06.11.2026 (Alex 05.11.), letzter Tag ursprünglich 19.11., auf Alex' Wunsch am 19.11. bis 30.11.2026 verlängert.
export const AKTIONEN: Aktion[] = [
  { code: "WEIHNACHTEN10", prozent: 10, von: "2026-11-06T00:00:00+01:00", bis: "2026-11-30T23:59:59+01:00", label: "Weihnachts-Aktion", gilt: "weihnachten" },
  // Winter-Aktion (Alex 19.12.2026): 10 % auf alle Artikel, Code im Warenkorb, bis einschließlich 31.01.2027.
  { code: "WINTER10", prozent: 10, von: "2026-12-19T00:00:00+01:00", bis: "2027-01-31T23:59:59+01:00", label: "Winter-Aktion", gilt: "alle" },
];

/** Gilt die Aktion für Artikel dieser Gruppe? */
export const aktionGiltFuer = (a: Pick<Aktion, "gilt">, gruppe: string): boolean => a.gilt === "alle" || a.gilt === gruppe;
/** Dasselbe über den Code (für Browser-Stand ohne vollständiges Aktionsobjekt). */
export const codeGiltFuer = (code: string, gruppe: string): boolean => {
  const a = AKTIONEN.find((x) => x.code === normalisiereCode(code));
  return !!a && aktionGiltFuer(a, gruppe);
};

/** Aktion, die jetzt läuft (Vorschau-Deployments ignorieren den Starttermin), sonst null. */
export function laufendeAktion(jetzt: Date = new Date()): Aktion | null {
  const vorschau = typeof process !== "undefined" && process.env?.VERCEL_ENV === "preview";
  const t = jetzt.getTime();
  return AKTIONEN.find((a) => (vorschau || t >= Date.parse(a.von)) && t <= Date.parse(a.bis)) ?? null;
}

/** Datum als "06.11.2026" in deutscher Zeit (für Texte). */
export const datumDe = (iso: string): string =>
  new Date(iso).toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Europe/Berlin" });

export const normalisiereCode = (roh: unknown): string => (typeof roh === "string" ? roh.trim().toUpperCase().replace(/\s+/g, "") : "");

export type AktionPruefung =
  | { ok: true; aktion: Aktion }
  | { ok: false; grund: "unbekannt" | "abgelaufen" | "noch_nicht" };

export function pruefeAktionscode(roh: unknown, jetzt: Date = new Date()): AktionPruefung {
  const code = normalisiereCode(roh);
  const a = AKTIONEN.find((x) => x.code === code);
  if (!a) return { ok: false, grund: "unbekannt" };
  const t = jetzt.getTime();
  // Vorschau-Deployments (Branch weihnachten) ignorieren den Starttermin, damit Alex vor dem Livegang testen kann; Production nie.
  const vorschau = typeof process !== "undefined" && process.env?.VERCEL_ENV === "preview";
  if (!vorschau && t < Date.parse(a.von)) return { ok: false, grund: "noch_nicht" };
  if (t > Date.parse(a.bis)) return { ok: false, grund: "abgelaufen" };
  return { ok: true, aktion: a };
}

export const AKTION_FEHLER: Record<"unbekannt" | "abgelaufen" | "noch_nicht", string> = {
  unbekannt: "Diesen Aktionscode kennen wir nicht.",
  abgelaufen: "Dieser Aktionscode ist abgelaufen.",
  noch_nicht: "Dieser Aktionscode gilt noch nicht.",
};

/** Einzelpreis nach Rabatt, auf ganze Cent gerundet (mindestens 1 Cent). */
export const rabattiereCent = (cent: number, prozent: number): number => Math.max(1, Math.round((cent * (100 - prozent)) / 100));
