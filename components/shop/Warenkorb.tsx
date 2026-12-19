"use client";
import { codeGiltFuer } from "@/lib/shop/aktion";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { WAND_SLUG, wandAnzeige } from "@/lib/shop/wand";
import { einzelpreisCent, istIndividuell, nurEinzelfarben, type Produkt } from "@/lib/shop/produkte";
import { formatAnzeigeAusOptionen } from "@/lib/shop/textformat";
import type { Farbe } from "@/lib/shop/farben";
import { teilFarbenText } from "@/lib/shop/teilfarben";
import { weiterEinkaufenHref, aendereMenge, entferne, gueltigeVersandart, ladeKorb, ladeVersandart, rabattCent, speichereKorb, speichereVersandart, zwischensummeCent, type Korb } from "@/lib/shop/auswahl";
import { AktionsCodeFeld, useAktionscode } from "./AktionsCode";
import { TEXTE, formatPreis } from "@/lib/shop/config";
import { versandOptionenFuerKorb, type VersandArt } from "@/lib/shop/versand";
import VersandWahl from "./VersandWahl";
import { LINIENFARBE_KEY, TEXTFARBE_KEY } from "@/lib/shop/textfarbe";
import { schriftZeilen } from "@/lib/shop/schriften";
import PositionsBild, { kombiVon } from "./PositionsBild";

// Warenkorb: Positionen mit Menge ändern / entfernen, Summe, Hinweis zum Widerruf, "Zur Kasse".
export default function Warenkorb({ produkte, farben, wunschtextPausiert = false }: { produkte: Produkt[]; farben: Farbe[]; wunschtextPausiert?: boolean }) {
  const [korb, setKorb] = useState<Korb>([]);
  const [geladen, setGeladen] = useState(false);
  const [weiterHref, setWeiterHref] = useState("/3d-druck");
  useEffect(() => { setWeiterHref(weiterEinkaufenHref()); }, []);
  const [meldung, setMeldung] = useState("");
  const [versandWahl, setVersandWahl] = useState<string | null>(null);
  const [versandMeldung, setVersandMeldung] = useState("");
  const zusRef = useRef<HTMLElement>(null);
  const akt = useAktionscode();
  const router = useRouter();
  const versandDlg = useRef<HTMLDialogElement>(null);

  useEffect(() => { setKorb(ladeKorb()); setVersandWahl(ladeVersandart()); setGeladen(true); }, []);
  const versandOptionen = versandOptionenFuerKorb(korb);
  const versand = gueltigeVersandart(versandOptionen, versandWahl);
  const versandArt = versand?.art ?? null;
  // Nur eine bewusst gewählte (oder feste Brief-)Art festhalten; ohne Wahl wird nichts gespeichert (keine Vorauswahl)
  useEffect(() => { if (geladen) speichereVersandart(versandArt); }, [geladen, versandArt]);
  const setze = (k: Korb) => { setKorb(k); speichereKorb(k); };

  if (!geladen) return <div className="shop-skeleton" style={{ aspectRatio: "16 / 9" }} aria-busy="true" aria-label="Wird geladen" />;
  if (korb.length === 0) {
    return (
      <div className="shop-empty" role="status">
        {meldung && <p className="shop-demo">{meldung}</p>}
        <h2>Dein Warenkorb ist noch leer.</h2>
        <p>Such dir ein Stück aus, dann landet es hier.</p>
        <Link className="shop-btn" href="/3d-druck">Alle Stücke ansehen</Link>
      </div>
    );
  }

  const von = (slug: string) => produkte.find((p) => p.slug === slug);
  const gesperrtPos = (slug: string) => wunschtextPausiert && !!von(slug)?.personalisierung;
  const gesperrtNamen = [...new Set(korb.flatMap((a) => (gesperrtPos(a.slug) ? [von(a.slug)!.name] : [])))];
  const fehlt = korb.some((a) => !von(a.slug)) || gesperrtNamen.length > 0;
  const zwischen = zwischensummeCent(korb, (s, a) => { const x = von(s); return x ? einzelpreisCent(x, a.optionen) : undefined; });
  const versandFehlt = !versand && versandOptionen.length > 1;
  const rabatt = zwischen != null && akt.aktion ? rabattCent(korb, (s, a) => { const x = von(s); return x && codeGiltFuer(akt.aktion!.code, x.gruppe) ? einzelpreisCent(x, a.optionen) : undefined; }, akt.aktion.prozent) : 0;
  const gesamt = zwischen != null && versand ? zwischen - rabatt + versand.cent : null;
  const ausgenommen = korb.flatMap((a) => { const p = von(a.slug); return p && istIndividuell(p, a.text, a.optionen) ? [p.name] : []; });

  return (
    <div className="shop-zwei">
      <div className="shop-zwei-l">
      <p className="sr-only" role="status" aria-live="polite">{meldung}</p>
      <ul className="shop-cart" aria-label="Positionen im Warenkorb">
        {korb.map((a, i) => {
          const p = von(a.slug);
          if (!p) {
            return (
              <li key={i} className="shop-cart-item">
                <div style={{ display: "grid", gap: 6 }}>
                  <strong>Dieser Artikel ist nicht mehr verfügbar.</strong>
                  <button type="button" className="shop-btn shop-btn--small shop-btn--ghost" onClick={() => setze(entferne(korb, i))}>Entfernen</button>
                </div>
              </li>
            );
          }
          const farbe = farben.find((f) => f.id === a.farbeId);
          const tfarbe = p.personalisierung && a.text ? farben.find((f) => f.id === a.optionen[TEXTFARBE_KEY]) : undefined;
          const lfarbe = p.linienfarbe ? farben.find((f) => f.id === a.optionen[LINIENFARBE_KEY]) : undefined;
          const opt = [
            ...(p.slug === WAND_SLUG ? wandAnzeige(a.optionen.wand) : []),
            ...p.optionen.map((g) => `${g.label}: ${g.optionen.find((o) => o.id === (a.optionen[g.id] ?? (g.optional ? g.optionen[0].id : undefined)))?.label ?? ""}`),
            ...schriftZeilen(p, a).map(([k, v]) => `${k}: ${v}`),
            ...(lfarbe ? [`Linienfarbe: ${lfarbe.name}`] : []),
            ...(tfarbe ? [`Schriftfarbe: ${tfarbe.name}`] : []),
            ...formatAnzeigeAusOptionen(p.personalisierung, a.optionen).map(([k, v]) => `${k}: ${v}`),
          ];
          const ind = istIndividuell(p, a.text, a.optionen);
          return (
            <li key={`${a.slug}-${i}`} className="shop-cart-item">
              <div className="shop-cart-img"><PositionsBild p={p} a={a} farbeHex={farbe?.hex} textfarbeHex={tfarbe?.hex} farben={farben} /></div>
              <div className="shop-cart-body">
                <h2><Link href={`/3d-druck/${p.slug}`}>{p.name}</Link></h2>
                {kombiVon(p, a) ? <p className="muted">{nurEinzelfarben(p) ? "Farbe" : "Farbkombination"}: {kombiVon(p, a)!.label}</p> : p.teile ? <p className="muted">{teilFarbenText(p, a, farben)}</p> : farbe && <p className="muted">Farbe: {farbe.name}</p>}
                {opt.map((t) => <p key={t} className="muted">{t}</p>)}
                {a.text && <p className="muted">Wunschtext: „{a.text.split("\n").join(" / ")}“</p>}
                {gesperrtPos(a.slug) && <p className="shop-cart-gesperrt" role="note">Vorübergehend nicht bestellbar: Artikel mit Wunschtext sind aktuell pausiert. Bitte entferne diesen Artikel, um zur Kasse zu gehen.</p>}
                {ind && <p className="shop-cart-flag">Vom Widerruf ausgenommen (nach deinen Vorgaben gefertigt)</p>}
                <div className="shop-cart-row">
                  {p.slug === WAND_SLUG ? <span className="muted">Individuell gefertigt</span> : <div className="shop-stepper">
                    <button type="button" aria-label={`Menge von ${p.name} verringern`} onClick={() => setze(aendereMenge(korb, i, a.menge - 1))}>−</button>
                    <input className="shop-input" type="number" inputMode="numeric" min={1} max={20} value={a.menge} aria-label={`Menge ${p.name}`}
                      onChange={(e) => setze(aendereMenge(korb, i, Number(e.target.value) || 1))} />
                    <button type="button" aria-label={`Menge von ${p.name} erhöhen`} onClick={() => setze(aendereMenge(korb, i, a.menge + 1))}>+</button>
                  </div>}
                  <span className="shop-price-small">{einzelpreisCent(p, a.optionen) != null ? formatPreis(einzelpreisCent(p, a.optionen)! * a.menge) : TEXTE.preisFolgt}</span>
                </div>
                <button type="button" className="shop-link shop-cart-remove" onClick={() => { setze(entferne(korb, i)); setMeldung(`${p.name} wurde entfernt.`); }}>
                  Entfernen<span className="sr-only">: {p.name}</span>
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="muted">{korb.every((a) => von(a.slug)?.gruppe === "weihnachten") ? TEXTE.bildHinweisWeihnachten : TEXTE.bildHinweis}</p>
      </div>

      <aside ref={zusRef} className="shop-zwei-r shop-form" aria-label="Zusammenfassung">
      <VersandWahl optionen={versandOptionen} gewaehlt={(versand?.art as VersandArt) ?? null} fehler={versandFehlt ? versandMeldung : undefined}
        onWahl={(a) => { setVersandWahl(a); speichereVersandart(a); setVersandMeldung(""); }} />
      <AktionsCodeFeld stand={akt} />
      <dl className="shop-cart-sum">
        <div><dt>Zwischensumme</dt><dd>{zwischen != null ? formatPreis(zwischen) : "auf Anfrage"}</dd></div>
        {rabatt > 0 && akt.aktion && <div><dt>Aktionscode {akt.aktion.code} (−{akt.aktion.prozent} %)</dt><dd>−{formatPreis(rabatt)}</dd></div>}
        <div><dt>Versand (Deutschland)</dt><dd>{versand ? formatPreis(versand.cent) : versandFehlt ? "bitte Versandart wählen" : "auf Anfrage"}</dd></div>
        <div className="gesamt"><dt>Gesamt</dt><dd>{gesamt != null ? formatPreis(gesamt) : versandFehlt ? (zwischen != null ? `${formatPreis(zwischen - rabatt)} zzgl. Versand` : "zzgl. Versand") : "auf Anfrage"}</dd></div>
      </dl>
      <p className="muted">{TEXTE.kleinunternehmer}</p>
      {ausgenommen.length > 0 && (
        <p className="shop-note shop-note--warn" role="note">
          <strong>Kein Widerrufsrecht bei:</strong> {ausgenommen.join(", ")} (mit deinem Wunschtext, nach deinen Vorgaben gefertigt, § 312g Abs. 2 Nr. 1 BGB). Das bestätigst du an der Kasse. Alle anderen Positionen: 14 Tage Widerruf.
        </p>
      )}
      {gesperrtNamen.length > 0 && <p className="shop-cart-gesperrt" role="status">Zur Kasse geht es erst, wenn du entfernt hast: {gesperrtNamen.join(", ")}.</p>}
      {versandFehlt && !fehlt && <p className="muted" role="note">Bitte wähle oben eine Versandart, dann geht es zur Kasse.</p>}
      <div className="shop-actions" style={{ marginTop: 0 }}>
        {fehlt ? (
          <button type="button" className="shop-btn" aria-disabled="true">Zur Kasse</button>
        ) : versandFehlt ? (
          <button type="button" className="shop-btn" onClick={() => versandDlg.current?.showModal()}>Zur Kasse</button>
        ) : (
          <Link className="shop-btn" href="/3d-druck/bestellung?schritt=2">Zur Kasse</Link>
        )}
        <Link className="shop-link" href={weiterHref}>Weiter einkaufen</Link>
      </div>
      </aside>
      <dialog ref={versandDlg} className="shop-dialog" aria-labelledby="versand-dlg-titel">
        <div className="shop-dialog-head">
          <h2 id="versand-dlg-titel">Bitte Versandart wählen</h2>
          <button type="button" className="shop-dialog-close" aria-label="Schließen" onClick={() => versandDlg.current?.close()}>×</button>
        </div>
        <p>Bevor es zur Kasse geht, brauchen wir noch, wie dein Paket reisen soll. Tippe auf eine Versandart, dann geht es direkt weiter.</p>
        <div style={{ display: "grid", gap: 10, marginTop: 14 }}>
          {versandOptionen.map((o) => (
            <button key={o.art} type="button" className="shop-btn shop-btn--block shop-btn--ghost" onClick={() => {
              setVersandWahl(o.art); speichereVersandart(o.art); setVersandMeldung("");
              versandDlg.current?.close();
              router.push("/3d-druck/bestellung?schritt=2");
            }}>{o.label}: {formatPreis(o.cent)}</button>
          ))}
        </div>
      </dialog>
    </div>
  );
}
