"use client";
import { codeGiltFuer } from "@/lib/shop/aktion";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { WAND_SLUG, wandAnzeige } from "@/lib/shop/wand";
import { einzelpreisCent, istIndividuell, nurEinzelfarben, type Produkt } from "@/lib/shop/produkte";
import { LINIENFARBE_KEY, TEXTFARBE_KEY } from "@/lib/shop/textfarbe";
import { SCHRIFTEN, schriftZeilen } from "@/lib/shop/schriften";
import { formatAnzeigeAusOptionen } from "@/lib/shop/textformat";
import type { Farbe } from "@/lib/shop/farben";
import { teilFarbenVon, teilFarbenText } from "@/lib/shop/teilfarben";
import { gueltigeVersandart, ladeKorb, ladeVersandart, rabattCent, zwischensummeCent, type Korb } from "@/lib/shop/auswahl";
import { useAktionscode } from "./AktionsCode";
import { versandOptionenFuerKorb, VERSANDART_NAME } from "@/lib/shop/versand";
import { SHOP_AKTIV, TEXTE, LIEFERZEIT_TEXT, formatPreis } from "@/lib/shop/config";
import { pruefeWunschtext, TEXT_MELDUNG } from "@/lib/shop/textfilter";
import PositionsBild, { kombiVon } from "./PositionsBild";
import { baueBestellung, holeFormToken, idempotenzKeyFuer, istPaypalUrl, ladeKunde, sendeBestellung, speichereKunde } from "@/lib/shop/client";

const ZAHLUNG_HINWEIS: Record<string, string> = {
  abgebrochen: "Zahlung nicht abgeschlossen, es ist kein Vertrag zustande gekommen. Es wurde nichts abgebucht. Du kannst unten erneut bestellen.",
  fehler: "Die Zahlung hat nicht geklappt. Es wurde nichts abgebucht. Bitte versuch es noch einmal oder schreib an as@sitekx.de.",
  unklar: "Wir konnten deine Zahlung gerade nicht zuordnen. Bitte bestelle nicht erneut. Falls bei PayPal etwas abgebucht wurde, bekommst du eine Bestätigung per E-Mail, sonst schreib bitte an as@sitekx.de.",
};

interface Daten { name: string; strasse: string; plz: string; ort: string; email: string; hinweis: string }
const LEER: Daten = { name: "", strasse: "", plz: "", ort: "", email: "", hinweis: "" };
const SCHRITTE = ["Warenkorb", "Deine Daten", "Prüfen & bestellen"];

type Fehler = Partial<Record<keyof Daten | "agb" | "widerruf", string>>;

function pruefeDaten(d: Daten): Fehler {
  const f: Fehler = {};
  if (d.name.trim().length < 2) f.name = "Bitte gib deinen vollständigen Namen ein, z. B. Max Mustermann.";
  if (d.strasse.trim().length < 3) f.strasse = "Bitte gib Straße und Hausnummer ein, z. B. Hauptstraße 12.";
  if (!/^[0-9]{5}$/.test(d.plz.trim())) f.plz = "Bitte eine fünfstellige Postleitzahl eingeben, z. B. 86663.";
  if (d.ort.trim().length < 2) f.ort = "Bitte gib deinen Ort ein.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) f.email = "Bitte eine gültige E-Mail eingeben, z. B. name@mail.de";
  return f;
}

const FELDNAMEN: Record<string, string> = {
  name: "Name", strasse: "Straße", plz: "Postleitzahl", ort: "Ort", email: "E-Mail", agb: "AGB und Widerrufsbelehrung", widerruf: "Widerrufsausschluss",
};

export default function Bestellablauf({
  schritt, produkte, farben, zahlung, lieferzeit = LIEFERZEIT_TEXT, pausiert = false, pauseText, wunschtextPausiert = false,
}: { schritt: 1 | 2 | 3; produkte: Produkt[]; farben: Farbe[]; zahlung?: string; lieferzeit?: string | null; pausiert?: boolean; pauseText?: string; wunschtextPausiert?: boolean }) {
  const router = useRouter();
  const [korb, setKorb] = useState<Korb>([]);
  const akt = useAktionscode();
  const [geladen, setGeladen] = useState(false);
  const [daten, setDaten] = useState<Daten>(LEER);
  const [agb, setAgb] = useState(false);
  const [verzicht, setVerzicht] = useState(false);
  const [fehler, setFehler] = useState<Fehler>({});
  const [status, setStatus] = useState<string | null>(null);
  const [laeuft, setLaeuft] = useState(false);
  const [serverFehler, setServerFehler] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [tokenFehler, setTokenFehler] = useState(false);
  const [website, setWebsite] = useState("");
  const [versandWahl, setVersandWahl] = useState<string | null>(null);
  const [pauseServer, setPauseServer] = useState<{ code: string; meldung: string } | null>(null);
  const kopf = useRef<HTMLHeadingElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);
  const erster = useRef(true);

  useEffect(() => {
    setKorb(ladeKorb());
    setVersandWahl(ladeVersandart());
    const k = ladeKunde();
    if (k) setDaten({ ...LEER, ...k });
    setGeladen(true);
  }, []);
  useEffect(() => { if (geladen) speichereKunde(daten); }, [daten, geladen]);
  useEffect(() => {
    if (!SHOP_AKTIV || schritt !== 3) return;
    let aktiv = true;
    holeFormToken().then((t) => { if (aktiv) { setToken(t); setTokenFehler(!t); } });
    return () => { aktiv = false; };
  }, [schritt]);
  useEffect(() => {
    if (erster.current) { erster.current = false; return; }
    kopf.current?.focus();
  }, [schritt]);

  const zeilen = korb.map((a) => ({ a, p: produkte.find((x) => x.slug === a.slug) }));
  const gueltig = zeilen.length > 0 && zeilen.every((z) => z.p);

  if (!geladen) return <div className="shop-skeleton" style={{ aspectRatio: "16 / 9" }} aria-busy="true" aria-label="Wird geladen" />;
  if (!gueltig) {
    return (
      <div className="shop-empty" role="status">
        {zahlung && ZAHLUNG_HINWEIS[zahlung] && <p className={zahlung === "unklar" ? "shop-alert" : "shop-demo"}>{ZAHLUNG_HINWEIS[zahlung]}</p>}
        <h2>{korb.length ? "Ein Artikel ist nicht mehr verfügbar." : "Noch nichts auf dem Tresen."}</h2>
        <p>{korb.length ? "Bitte prüfe deinen Warenkorb." : "Such dir ein Stück aus, dann geht es hier weiter."}</p>
        <Link className="shop-btn" href={korb.length ? "/3d-druck/warenkorb" : "/3d-druck"}>{korb.length ? "Zum Warenkorb" : "Alle Stücke ansehen"}</Link>
      </div>
    );
  }

  const versandOptionenPruef = versandOptionenFuerKorb(korb);
  if (versandOptionenPruef.length > 0 && !gueltigeVersandart(versandOptionenPruef, versandWahl)) {
    return (
      <div className="shop-empty" role="alert">
        <h2>Bitte Versandart wählen.</h2>
        <p>Ohne Versandart kannst du nicht bestellen. Du wählst sie im Warenkorb.</p>
        <Link className="shop-btn" href="/3d-druck/warenkorb">Zurück zum Warenkorb</Link>
      </div>
    );
  }

  const pos = zeilen as { a: Korb[number]; p: Produkt }[];
  const zwischen = zwischensummeCent(korb, (s, a) => { const x = produkte.find((q) => q.slug === s); return x ? einzelpreisCent(x, a.optionen) : undefined; });
  const versandOptionen = versandOptionenFuerKorb(korb);
  const versand = gueltigeVersandart(versandOptionen, versandWahl);
  const versandText = versand ? `${versand.art === "brief" ? "Brief (Deutsche Post)" : versand.label}${versand.tracking ? ", mit Sendungsverfolgung" : ", ohne Sendungsverfolgung"}` : "";
  const rabatt = zwischen != null && akt.aktion ? rabattCent(korb, (s, a) => { const x = produkte.find((q) => q.slug === s); return x && codeGiltFuer(akt.aktion!.code, x.gruppe) ? einzelpreisCent(x, a.optionen) : undefined; }, akt.aktion.prozent) : 0;
  const gesamt = zwischen != null && versand ? zwischen - rabatt + versand.cent : null;
  const ausgenommen = pos.filter(({ a, p }) => istIndividuell(p, a.text, a.optionen));
  const individuell = ausgenommen.length > 0;
  const wunschGesperrt = wunschtextPausiert && pos.some(({ p }) => !!p.personalisierung);
  const wunschNamen = wunschtextPausiert ? pos.filter(({ p }) => !!p.personalisierung).map(({ p }) => p.name) : [];
  const gehe = (n: number) => (n === 1 ? router.push("/3d-druck/warenkorb") : router.push(`/3d-druck/bestellung?schritt=${n}`));
  const upd = (k: keyof Daten) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setDaten({ ...daten, [k]: e.target.value });
    if (fehler[k]) setFehler({ ...fehler, [k]: undefined });
  };
  const datenOk = Object.keys(pruefeDaten(daten)).length === 0;
  const aktuell = schritt === 3 && !datenOk ? 2 : Math.max(2, schritt);

  const textProblem = korb.find((a) => a.text && !pruefeWunschtext(a.text.split("\n")).ok);
  const textProblemName = textProblem ? produkte.find((x) => x.slug === textProblem.slug)?.name ?? "Artikel" : null;
  const textMeldung = textProblemName ? `Wunschtext bei „${textProblemName}“: ${TEXT_MELDUNG} Entferne die Position im Warenkorb und lege sie mit geändertem Text neu hinein.` : null;
  function zuSchritt3() {
    if (textMeldung) { setServerFehler(textMeldung); requestAnimationFrame(() => alertRef.current?.focus()); return; }
    const f = pruefeDaten(daten);
    setFehler(f);
    if (Object.keys(f).length) {
      requestAnimationFrame(() => alertRef.current?.focus());
      return;
    }
    gehe(3);
  }
  async function bestellen() {
    if (laeuft || pausiert || wunschGesperrt) return;
    if (textMeldung) { setServerFehler(textMeldung); requestAnimationFrame(() => alertRef.current?.focus()); return; }
    const f: Fehler = {};
    if (!agb) f.agb = "Bitte bestätige, dass du AGB und Widerrufsbelehrung gelesen hast und einverstanden bist.";
    if (individuell && !verzicht) f.widerruf = "Bitte bestätige, dass für nach deinen Vorgaben gefertigte Ware kein Widerrufsrecht besteht.";
    setFehler(f);
    setServerFehler(null);
    if (Object.keys(f).length) {
      setStatus(null);
      requestAnimationFrame(() => alertRef.current?.focus());
      return;
    }
    if (!versand) { setServerFehler("Für diesen Warenkorb konnte keine Versandart ermittelt werden. Bitte prüfe deinen Warenkorb."); requestAnimationFrame(() => alertRef.current?.focus()); return; }
    if (!SHOP_AKTIV) { setStatus("Bestellung noch nicht aktiv. Es wurde nichts gesendet oder gespeichert."); return; }
    setLaeuft(true);
    const t = token ?? (await holeFormToken());
    if (!t) {
      setLaeuft(false); setTokenFehler(true);
      setServerFehler("Die Bestellung ist gerade nicht erreichbar. Deine Eingaben sind noch da. Bitte versuch es gleich noch einmal oder schreib an as@sitekx.de.");
      requestAnimationFrame(() => alertRef.current?.focus());
      return;
    }
    setToken(t);
    const inhalt = { korb, daten, versandart: versand.art, aktion: akt.aktion?.code ?? null };
    const key = idempotenzKeyFuer(JSON.stringify(inhalt));
    const r = await sendeBestellung(baueBestellung({ token: t, idempotenzKey: key, auswahl: korb, kunde: daten, agb, verzicht: individuell && verzicht, website, versandart: versand?.art, aktionscode: akt.aktion?.code }));
    if (r.ok && istPaypalUrl(r.approveUrl)) {
      window.location.href = r.approveUrl; // Button bleibt gesperrt bis die Seite wechselt
      return;
    }
    setLaeuft(false);
    if (r.ok) { setServerFehler("Die Weiterleitung zu PayPal ist ungültig. Es wurde nichts abgebucht. Bitte versuch es noch einmal."); }
    else {
      const fe = r.fehler;
      if (fe.code === "pausiert" || fe.code === "wunschtext_pausiert") { setPauseServer({ code: fe.code, meldung: fe.meldung }); requestAnimationFrame(() => alertRef.current?.focus()); return; }
      if (fe.code === "versandart_fehlt" || fe.code === "versandart_ungueltig") {
        setServerFehler("Die Versandart passt nicht mehr zu deinem Warenkorb. Bitte wähle sie im Warenkorb noch einmal aus.");
        requestAnimationFrame(() => alertRef.current?.focus());
        return;
      }
      if (fe.code === "farbe_ungueltig") {
        setServerFehler(`${fe.meldung} Gehe zurück zum Warenkorb, entferne den Artikel und wähle die Farbe auf der Artikelseite neu.`);
        requestAnimationFrame(() => alertRef.current?.focus());
        return;
      }
      if (fe.code === "token") holeFormToken().then(setToken);
      if (fe.felder && Object.keys(fe.felder).length) {
        gehe(2);
        setFehler(fe.felder as Fehler);
        setServerFehler(fe.meldung);
      } else setServerFehler(fe.meldung);
    }
    requestAnimationFrame(() => alertRef.current?.focus());
  }

  const sperre = pausiert || wunschGesperrt || !!pauseServer;
  const sperreText = pauseServer?.meldung ?? (pausiert ? pauseText : wunschGesperrt ? `Vorübergehend nicht bestellbar: ${wunschNamen.join(", ")} (Artikel mit Wunschtext sind aktuell pausiert). Entferne diese Artikel im Warenkorb, um die Bestellung abzuschließen.` : null);
  const PauseBlock = sperre && sperreText && (
    <div className="shop-pause" data-voll="true" role={pauseServer ? "alert" : "status"} tabIndex={-1} ref={pauseServer ? alertRef : undefined}>
      <span className="shop-pause-icon" aria-hidden="true">!</span>
      <div><strong>{pauseServer?.code === "wunschtext_pausiert" || (!pausiert && !pauseServer) ? "Artikel mit Wunschtext sind gerade pausiert" : "Bestellungen sind gerade pausiert"}</strong><p>{sperreText} Es wurde nichts abgebucht.</p></div>
    </div>
  );

  const fehlerListe = Object.entries(fehler).filter(([, v]) => v) as [string, string][];
  const FehlerBlock = (fehlerListe.length > 0 || serverFehler) && (
    <div className="shop-alert" role="alert" tabIndex={-1} ref={alertRef}>
      <strong>{serverFehler ? "Das hat nicht geklappt." : "Bitte prüfe diese Angaben:"}</strong>
      {serverFehler && <p>{serverFehler}</p>}
      <ul>
        {fehlerListe.map(([k, v]) => (
          <li key={k}><a href={`#f-${k}`}>{FELDNAMEN[k]}</a>: {v}</li>
        ))}
      </ul>
    </div>
  );

  const feld = (k: keyof Daten, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div className="shop-field">
      <label htmlFor={`f-${k}`}>{label} <span className="opt">(Pflicht)</span></label>
      <input id={`f-${k}`} name={k} className="shop-input" value={daten[k]} onChange={upd(k)}
        aria-invalid={!!fehler[k]} aria-describedby={fehler[k] ? `e-${k}` : undefined} {...props} />
      {fehler[k] && <span id={`e-${k}`} className="shop-err">{fehler[k]}</span>}
    </div>
  );

  // Desktop (>= 1024 px): sticky Zusammenfassung rechts; auf dem Handy ausgeblendet (dort gilt der Bon bzw. die Schrittfolge wie bisher).
  const zusammenfassung = (
    <aside className="shop-zwei-r shop-zus" aria-labelledby="zus-t">
      <h2 id="zus-t">Deine Bestellung</h2>
      <ul className="shop-zus-pos">
        {pos.map(({ a, p }, i) => (
          <li key={i}>
            <div className="shop-zus-img"><PositionsBild p={p} a={a} farbeHex={farben.find((f) => f.id === a.farbeId)?.hex} textfarbeHex={a.text ? farben.find((f) => f.id === a.optionen[TEXTFARBE_KEY])?.hex : undefined} farben={farben} /></div>
            <div className="shop-zus-txt">
              <strong>{p.name}</strong>
              <span className="muted">{p.slug === WAND_SLUG ? wandAnzeige(a.optionen.wand).join(" · ") : `${a.menge} × ${formatPreis(einzelpreisCent(p, a.optionen))}`}{p.teile ? ` · ${teilFarbenText(p, a, farben)}` : ""}{a.text ? ` · „${a.text.split("\n").join(" / ")}“` : ""}{schriftZeilen(p, a).length ? ` · ${schriftZeilen(p, a).map(([k, v]) => `${k} ${v}`).join(", ")}` : ""}</span>
            </div>
            <span className="shop-zus-sum">{einzelpreisCent(p, a.optionen) != null ? formatPreis(einzelpreisCent(p, a.optionen)! * a.menge) : "auf Anfrage"}</span>
          </li>
        ))}
      </ul>
      <dl className="shop-cart-sum">
        <div><dt>Zwischensumme</dt><dd>{zwischen != null ? formatPreis(zwischen) : "auf Anfrage"}</dd></div>
{rabatt > 0 && akt.aktion && <div><dt>Aktionscode {akt.aktion.code} (−{akt.aktion.prozent} %)</dt><dd>−{formatPreis(rabatt)}</dd></div>}
        <div><dt>Versand ({versand ? VERSANDART_NAME[versand.art] : "Deutschland"})</dt><dd>{versand ? formatPreis(versand.cent) : "auf Anfrage"}</dd></div>
        <div className="gesamt"><dt>Gesamt</dt><dd>{gesamt != null ? formatPreis(gesamt) : "auf Anfrage"}</dd></div>
      </dl>
      <p className="muted">{TEXTE.kleinunternehmer}</p>
      <p className="muted">{pos.every(({ p }) => p.gruppe === "weihnachten") ? TEXTE.bildHinweisWeihnachten : TEXTE.bildHinweis}</p>
      {individuell ? (
        <p className="shop-note shop-note--warn" role="note"><strong>Kein Widerrufsrecht bei:</strong> {ausgenommen.map(({ p }) => p.name).join(", ")} (nach deinen Vorgaben gefertigt, § 312g Abs. 2 Nr. 1 BGB).{pos.length > ausgenommen.length && " Alle anderen Positionen: 14 Tage Widerruf."}</p>
      ) : (
        <p className="muted">14 Tage Widerruf.</p>
      )}
    </aside>
  );

  return (
    <div>
      {!SHOP_AKTIV && (
        <p className="shop-demo" role="note">
          <strong>Vorschau-Modus:</strong> Der Shop ist noch nicht aktiv. Es wird nichts gesendet oder gespeichert,
          deine Eingaben bleiben nur in diesem Tab. <Link className="shop-link" href="/3d-druck/danke?vorschau=1">Dankeseite ansehen</Link>
        </p>
      )}
      {zahlung && ZAHLUNG_HINWEIS[zahlung] && (
        <p className={zahlung === "unklar" ? "shop-alert" : "shop-demo"} role="status" style={{ marginBottom: 16 }}>{ZAHLUNG_HINWEIS[zahlung]}</p>
      )}
      <ol className="shop-progress" aria-label="Bestellschritte">
        {SCHRITTE.map((s, i) => (
          <li key={s} aria-current={aktuell === i + 1 ? "step" : undefined} className={aktuell > i + 1 ? "done" : undefined}>{s}</li>
        ))}
      </ol>

      <div className="shop-zwei">
      {aktuell === 2 && (
        <section aria-labelledby="s2" className="shop-zwei-l">
          <h1 id="s2" tabIndex={-1} ref={kopf} style={{ fontSize: "clamp(1.75rem, 7vw, 2.4rem)", outline: "none" }}>Deine Daten</h1>
          <form className="shop-form" style={{ marginTop: 16 }} noValidate onSubmit={(e) => { e.preventDefault(); zuSchritt3(); }}>
            {FehlerBlock}
            {feld("name", "Name", { type: "text", autoComplete: "name" })}
            {feld("strasse", "Straße und Hausnummer", { type: "text", autoComplete: "address-line1" })}
            <div style={{ display: "grid", gridTemplateColumns: "120px minmax(0,1fr)", gap: 10 }}>
              {feld("plz", "PLZ", { type: "text", inputMode: "numeric", autoComplete: "postal-code", pattern: "[0-9]{5}", maxLength: 5 })}
              {feld("ort", "Ort", { type: "text", autoComplete: "address-level2" })}
            </div>
            <div className="shop-field">
              <label htmlFor="f-land">Land</label>
              <input id="f-land" className="shop-input" value="Deutschland" readOnly aria-describedby="land-info" />
              <span id="land-info" className="muted">Wir liefern nur innerhalb Deutschlands.</span>
            </div>
            {feld("email", "E-Mail", { type: "email", autoComplete: "email", spellCheck: false })}
            <div className="shop-field">
              <label htmlFor="f-hinweis">Hinweise <span className="opt">(optional)</span></label>
              <textarea id="f-hinweis" name="hinweis" className="shop-input" value={daten.hinweis} onChange={upd("hinweis")} placeholder="z. B. Wird für einen bestimmten Termin gebraucht (Halloween, Geburtstag)…" />
            </div>
            <div className="shop-actions" style={{ marginTop: 0 }}>
              <button type="submit" className="shop-btn">Weiter</button>
              <button type="button" className="shop-link" style={{ background: "none", border: 0, cursor: "pointer", font: "inherit", fontWeight: 600 }} onClick={() => gehe(1)}>Zurück</button>
            </div>
          </form>
        </section>
      )}

      {aktuell === 3 && (
        <section aria-labelledby="s3" className="shop-zwei-l">
          <h1 id="s3" tabIndex={-1} ref={kopf} style={{ fontSize: "clamp(1.75rem, 7vw, 2.4rem)", outline: "none" }}>Prüfen &amp; bestellen</h1>
          <div className="shop-form" style={{ marginTop: 16 }}>
            {FehlerBlock}
            {PauseBlock}
            <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
              <label>Bitte leer lassen<input type="text" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} /></label>
            </div>
            <section className="shop-bon" aria-labelledby="bon-t">
              <h2 id="bon-t">Dein Bon</h2>
              <ul className="shop-bon-pos">
                {pos.map(({ a, p }, i) => {
                  const farbe = farben.find((f) => f.id === a.farbeId);
                  const tfarbe = p.personalisierung && a.text ? farben.find((f) => f.id === a.optionen[TEXTFARBE_KEY]) : undefined;
                  const lfarbe = p.linienfarbe ? farben.find((f) => f.id === a.optionen[LINIENFARBE_KEY]) : undefined;
                  const optText = [
                    ...p.optionen.map((g) => [g.label, g.optionen.find((o) => o.id === (a.optionen[g.id] ?? (g.optional ? g.optionen[0].id : undefined)))?.label ?? ""] as const),
                    ...schriftZeilen(p, a),
                    ...(lfarbe ? [["Linienfarbe", lfarbe.name] as const] : []),
                    ...(tfarbe ? [["Schriftfarbe", tfarbe.name] as const] : []),
                    ...formatAnzeigeAusOptionen(p.personalisierung, a.optionen),
                  ];
                  return (
                    <li key={i}>
                      <div className="shop-bon-img"><PositionsBild p={p} a={a} farbeHex={farbe?.hex} textfarbeHex={tfarbe?.hex} farben={farben} /></div>
                      <dl>
                        <div><dt>Ware</dt><dd>{p.name}</dd></div>
                        {kombiVon(p, a) ? <div><dt>{nurEinzelfarben(p) ? "Farbe" : "Farbkombination"}</dt><dd>{kombiVon(p, a)!.label}</dd></div> : p.teile ? teilFarbenVon(p, a, farben).map((t) => <div key={t.id}><dt>Farbe {t.label}</dt><dd>{t.farbe?.name ?? "nicht mehr vorrätig"}</dd></div>) : farbe && <div><dt>Farbe</dt><dd>{farbe.name}</dd></div>}
                        {optText.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                        {p.slug === WAND_SLUG && wandAnzeige(a.optionen.wand).map((t, ti) => <div key={ti}><dt>{ti === 0 ? "Konfiguration" : ""}</dt><dd>{t}</dd></div>)}
                        {a.text && <div><dt>Text</dt><dd>{a.text.split("\n").join(" / ")}</dd></div>}
                        {p.masse && <div><dt>Maße</dt><dd>{`ca. ${p.masse} mm${p.toleranzMm ? `, Toleranz ±${p.toleranzMm} mm` : ""}`}</dd></div>}
                        <div><dt>Material</dt><dd>{p.material}</dd></div>
                        <div><dt>Hersteller</dt><dd>siehe <a className="shop-link" style={{ minHeight: 0 }} href="/impressum" target="_blank" rel="noopener">Impressum</a></dd></div>
                        <div><dt>{a.menge} × Einzelpreis</dt><dd>{formatPreis(einzelpreisCent(p, a.optionen))}</dd></div>
                        <div><dt>Summe</dt><dd>{einzelpreisCent(p, a.optionen) != null ? formatPreis(einzelpreisCent(p, a.optionen)! * a.menge) : "auf Anfrage"}</dd></div>
                      </dl>
                    </li>
                  );
                })}
              </ul>
              <dl>
                <div><dt>Zwischensumme</dt><dd>{zwischen != null ? formatPreis(zwischen) : "auf Anfrage"}</dd></div>
{rabatt > 0 && akt.aktion && <div><dt>Aktionscode {akt.aktion.code} (−{akt.aktion.prozent} %)</dt><dd>−{formatPreis(rabatt)}</dd></div>}
                {versand && <div><dt>Versandart</dt><dd>{versandText}</dd></div>}
                <div><dt>Versand ({versand ? VERSANDART_NAME[versand.art] : "Deutschland"})</dt><dd>{versand ? formatPreis(versand.cent) : "auf Anfrage"}</dd></div>
              </dl>
              <dl><div className="gesamt"><dt>Gesamtpreis</dt><dd>{gesamt != null ? formatPreis(gesamt) : "auf Anfrage"}</dd></div></dl>
              <div className="kleinteil">
                <p>{TEXTE.kleinunternehmer}</p>
                <p>Lieferzeit: {lieferzeit ?? TEXTE.lieferzeitHinweis}. Lieferung nur innerhalb Deutschlands.</p>
                <p>Zahlung: sofort per PayPal. {TEXTE.vertragsschluss}</p>
                <p>
                  Widerruf: {individuell ? <><strong>vom Widerruf ausgenommen: {ausgenommen.map(({ p }) => p.name).join(", ")} mit deinem Text (nach deinen Vorgaben gefertigt, § 312g Abs. 2 Nr. 1 BGB).</strong>{pos.length > ausgenommen.length && " Alle anderen Positionen: 14 Tage Widerruf."}</> : "14 Tage Widerruf."}{" "}
                  <Link className="shop-link" style={{ minHeight: 0 }} href="/3d-druck/widerruf" target="_blank" rel="noopener">Zur Belehrung</Link>
                </p>
                <p>Verkäufer: siehe <a className="shop-link" style={{ minHeight: 0 }} href="/impressum" target="_blank" rel="noopener">Impressum</a></p>
                {individuell && <p>Dein Text wurde automatisch vorgeprüft. Nach der Zahlung prüfe ich ihn selbst, innerhalb von 24 Stunden: Du bekommst zuerst nur eine Eingangsbestätigung, der Vertrag kommt erst mit meiner Bestellbestätigung zustande. Lehne ich den Text ab (AGB Ziffer 9 Abs. 3), bekommst du den Grund und den vollen Betrag einschließlich Versand über PayPal zurück.</p>}
                <p>{TEXTE.keinSpielzeug}</p>
              </div>
            </section>
            <div className="shop-field">
              <label className="shop-check" htmlFor="f-agb" id="f-agb-l">
                <input id="f-agb" type="checkbox" checked={agb} onChange={(e) => { setAgb(e.target.checked); setFehler({ ...fehler, agb: undefined }); }} aria-invalid={!!fehler.agb} />
                <span>Ich habe die <Link className="shop-link" style={{ minHeight: 0 }} href="/3d-druck/agb" target="_blank" rel="noopener">AGB</Link> und die <Link className="shop-link" style={{ minHeight: 0 }} href="/3d-druck/widerruf" target="_blank" rel="noopener">Widerrufsbelehrung</Link> zur Kenntnis genommen und akzeptiere die AGB. <span className="opt">(Pflicht)</span></span>
              </label>
            </div>

            {individuell && (
              <div className="shop-field">
                <label className="shop-check" htmlFor="f-widerruf">
                  <input id="f-widerruf" type="checkbox" checked={verzicht} onChange={(e) => { setVerzicht(e.target.checked); setFehler({ ...fehler, widerruf: undefined }); }} aria-invalid={!!fehler.widerruf} />
                  <span>Mir ist bekannt, dass für nach meinen Vorgaben angefertigte Ware (z. B. Wandbuchstaben, geänderter Wunschtext) kein Widerrufsrecht besteht (§ 312g Abs. 2 Nr. 1 BGB). <span className="opt">(Pflicht)</span></span>
                </label>
              </div>
            )}

            <button type="button" className="shop-btn shop-btn--block" aria-disabled={!SHOP_AKTIV || laeuft || sperre} aria-busy={laeuft} onClick={bestellen}>
              {sperre ? "Bestellannahme pausiert" : laeuft ? "Einen Moment, weiter zu PayPal…" : SHOP_AKTIV ? TEXTE.bestellButton : TEXTE.bestellInaktiv}
              {!SHOP_AKTIV && !laeuft && !sperre && <small>Im Echtbetrieb: „{TEXTE.bestellButton}“</small>}
            </button>
            <p className="muted">{TEXTE.datenschutzHinweis} <a href="/datenschutz" target="_blank" rel="noopener" style={{ textDecoration: "underline" }}>Datenschutzerklärung</a>.</p>
            {status && <p className="shop-demo" role="status">{status}</p>}
            <div className="shop-actions" style={{ marginTop: 0 }}>
              <button type="button" className="shop-link" style={{ background: "none", border: 0, cursor: "pointer", font: "inherit", fontWeight: 600 }} onClick={() => gehe(2)}>Daten ändern</button>
              <button type="button" className="shop-link" style={{ background: "none", border: 0, cursor: "pointer", font: "inherit", fontWeight: 600 }} onClick={() => gehe(1)}>Warenkorb ändern</button>
            </div>
          </div>
        </section>
      )}
      {zusammenfassung}
      </div>
    </div>
  );
}
