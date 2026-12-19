"use client";
import { useEffect, useState } from "react";
import { ladeAktionscode, speichereAktionscode } from "@/lib/shop/auswahl";
import { AKTIONEN, datumDe, laufendeAktion } from "@/lib/shop/aktion";

// Aktionscode im Warenkorb: Prüfung über /api/shop/aktion (nur Vorschau), verbindlich rechnet der Server bei der Bestellung.
export interface AktionStand { code: string; prozent: number; bis?: string }

export function useAktionscode() {
  const [aktion, setAktion] = useState<AktionStand | null>(null);
  const [meldung, setMeldung] = useState("");
  const [laedt, setLaedt] = useState(false);

  const pruefe = async (roh: string, still = false): Promise<void> => {
    const code = roh.trim();
    if (!code) { if (!still) setMeldung("Bitte gib einen Code ein."); return; }
    setLaedt(true);
    try {
      const res = await fetch(`/api/shop/aktion?code=${encodeURIComponent(code)}`, { cache: "no-store" });
      const j = (await res.json()) as { ok?: boolean; code?: string; prozent?: number; bis?: string; error?: string };
      if (j.ok && j.code && typeof j.prozent === "number") { setAktion({ code: j.code, prozent: j.prozent, bis: j.bis }); speichereAktionscode(j.code); setMeldung(""); }
      else { setAktion(null); speichereAktionscode(null); if (!still) setMeldung(j.error ?? "Der Code konnte nicht geprüft werden."); }
    } catch {
      if (!still) setMeldung("Der Code konnte gerade nicht geprüft werden. Bitte versuch es noch einmal.");
    } finally { setLaedt(false); }
  };
  useEffect(() => { const c = ladeAktionscode(); if (c) void pruefe(c, true); }, []);
  const loese = () => { setAktion(null); speichereAktionscode(null); setMeldung(""); };
  return { aktion, meldung, laedt, pruefe, loese };
}

export function AktionsCodeFeld({ stand }: { stand: ReturnType<typeof useAktionscode> }) {
  const [eingabe, setEingabe] = useState("");
  const { aktion, meldung, laedt, pruefe, loese } = stand;
  const a = laufendeAktion() ?? AKTIONEN[AKTIONEN.length - 1];
  // Nach Aktionsende gibt es kein Feld mehr (der Server lehnt abgelaufene Codes ohnehin ab).
  if (!aktion && a && Date.now() > Date.parse(a.bis)) return null;
  if (aktion) {
    return (
      <div className="shop-field" role="status">
        <span className="shop-label">Aktionscode</span>
        <p className="muted" style={{ margin: 0 }}>{aktion.code} eingelöst: {aktion.prozent} % {AKTIONEN.find((x) => x.code === aktion.code)?.gilt === "alle" ? "auf alle Artikel" : "auf Weihnachtsartikel"} (ohne Versand), bereits in den Artikelpreisen berücksichtigt.{aktion.bis ? ` Aktion gilt bis ${datumDe(aktion.bis)}.` : ""} <button type="button" className="shop-link" onClick={loese}>Entfernen</button></p>
      </div>
    );
  }
  return (
    <form className="shop-field" onSubmit={(e) => { e.preventDefault(); void pruefe(eingabe); }}>
      <label htmlFor="aktionscode">Aktionscode <span className="opt">(optional)</span></label>
      <div style={{ display: "flex", gap: 8 }}>
        <input id="aktionscode" className="shop-input" value={eingabe} onChange={(e) => setEingabe(e.target.value)} autoCapitalize="characters" autoComplete="off" spellCheck={false} aria-describedby={meldung ? "aktionscode-meldung" : undefined} />
        <button type="submit" className="shop-btn shop-btn--ghost shop-btn--small" disabled={laedt}>Einlösen</button>
      </div>
      {a && <p className="muted" style={{ margin: 0 }}>{a.label} vom {datumDe(a.von)} bis {datumDe(a.bis)}: Mit dem Code {a.code} sparst du {a.prozent} % auf {a.gilt === "alle" ? "alle Artikel" : "alle Weihnachtsartikel"} im Warenkorb, nicht auf die Versandkosten.{a.gilt === "alle" ? "" : " Nicht auf andere Artikel."} Gilt nicht für Angebote nach Anfrage. Ein Code pro Bestellung.</p>}
      {meldung && <p id="aktionscode-meldung" className="shop-cart-gesperrt" role="alert" style={{ margin: 0 }}>{meldung}</p>}
    </form>
  );
}
