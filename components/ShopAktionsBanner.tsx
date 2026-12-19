import TrackedLink from "@/components/TrackedLink";
import { datumDe, laufendeAktion } from "@/lib/shop/aktion";

// Aktionsbanner ganz oben auf der Startseite: erscheint nur, solange eine Aktion für ALLE Artikel läuft (lib/shop/aktion.ts).
// Daten nie hart kodieren: Code, Prozent und Enddatum kommen aus der Aktionsliste, nach Aktionsende verschwindet der Banner von selbst.
export default function ShopAktionsBanner() {
  const a = laufendeAktion();
  if (!a || a.gilt !== "alle") return null;
  return (
    <TrackedLink href="/3d-druck?quelle=startseite-aktion" className="card card-wide shop-aktion-start" event="shop-click" aria-label={`${a.label}: ${a.prozent} % auf alle Artikel im 3D-Druck-Shop mit dem Code ${a.code}, bis ${datumDe(a.bis)}`}>
      <span className="sas-gross">−{a.prozent} %</span>
      <span className="sas-text">
        <strong>{a.label}: {a.prozent} % auf alle Artikel</strong>
        <span>Code <b className="sas-code">{a.code}</b> im Warenkorb eingeben · gilt bis {datumDe(a.bis)} · nicht auf Versandkosten</span>
      </span>
      <span className="sas-pfeil" aria-hidden="true">Zum Shop →</span>
    </TrackedLink>
  );
}
