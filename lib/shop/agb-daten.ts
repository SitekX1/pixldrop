// EINZIGE Quelle der AGB: Die Seite /3d-druck/agb rendert diese Absaetze, die Bestaetigungsmail
// (lib/shop/server/agb-text.ts) erzeugt daraus den Klartext. Nicht an zwei Stellen pflegen.
// Stand/Autor: Dr. Justus, 2026-10-09 (recht-texte/agb-shop.md, Variante B). Endpruefung: Magnus.
// Preise, Versandkosten und Lieferzeit stehen NICHT fest im Text, sondern kommen aus lib/shop/config.ts.
// **fett** wird auf der Seite hervorgehoben und im Klartext entfernt.
import { LIEFERZEIT_TEXT, formatPreis } from "./config";
import { versandPreisUebersicht } from "./versand";

export const AGB_TITEL = "Allgemeine Geschäftsbedingungen für den Online-Shop „3D-Druck“";
export const AGB_STAND = "Stand: 23. November 2026";

export interface AgbAbschnitt { titel: string; a: string[] }

// Kosten je Versandart stehen in lib/shop/versand.ts (VORLAEUFIG bis die Packmaße gemessen sind).
const versandText = versandPreisUebersicht(formatPreis);
/** Lieferzeit kommt zur Laufzeit aus den Shop-Einstellungen (Panel); Standard: Konstante aus config.ts. */
export function agbAbschnitte(lieferzeit: string | null = LIEFERZEIT_TEXT): AgbAbschnitt[] {
const lieferzeitText = lieferzeit
  ? `**${lieferzeit}** ab Vertragsschluss (Bestellbestätigung)`
  : "bei jedem Artikel und auf der Übersichtsseite vor Abgabe der Bestellung angegeben, gerechnet ab Vertragsschluss (Bestellbestätigung)";

return [
  { titel: "1. Geltungsbereich und Anbieter", a: [
    "(1) Diese Bedingungen gelten für alle Verträge über den Kauf und die Anfertigung von 3D-gedruckten Gegenständen, die du über den Shop unter pixldrop.de/3d-druck oder über eine individuelle Anfrage mit **Alexander Sitek, Richard-Strauss-Straße 4, 86663 Asbach-Bäumenheim, E-Mail: as@sitekx.de** (nachfolgend „ich“) schließt.",
    "(2) Der Shop richtet sich ausschließlich an Verbraucherinnen und Verbraucher (§ 13 BGB). Bestellungen zu gewerblichen oder selbstständigen beruflichen Zwecken sind im Shop nicht vorgesehen; bitte stelle sie als individuelle Anfrage (Ziffer 10), hierfür gilt ein gesondertes Angebot.",
    "(3) Lieferungen erfolgen **nur innerhalb Deutschlands**.",
    "(4) Abweichende Bedingungen von dir gelten nicht, auch wenn ich ihnen nicht ausdrücklich widerspreche.",
    "(5) Für personalisierte Grußvideos gelten nicht diese Bedingungen, sondern die gesonderten Bedingungen unter pixldrop.de/agb.",
  ] },
  { titel: "2. Produkte und Beschaffenheit", a: [
    "(1) Ich biete Dekorations- und Gebrauchsgegenstände aus Kunststoff (PLA bzw. PETG, je nach Artikelseite) an, die im Schmelzschichtverfahren (FDM) gedruckt werden. Die genauen Eigenschaften (Material, Farbe, Verwendung sowie Maße, soweit auf der Artikelseite angegeben) stehen auf der jeweiligen Artikelseite; sie sind die vereinbarte Beschaffenheit.",
    "(2) Maßangaben sind ca.-Angaben; im FDM-Verfahren sind Toleranzen üblich; nennt die Artikelseite eine Toleranz, gilt diese. Besonderheiten des Druckverfahrens (sichtbare Schichtstruktur, leichte Farb- und Glanzunterschiede zwischen Filament-Chargen) gehören zur Beschaffenheit. Bildschirme stellen Farben unterschiedlich dar; vereinbart ist die von dir gewählte Farbbezeichnung. Wesentliche Abweichungen von ihr sind ein Mangel (Ziffer 11).",
    "(3) Artikelbilder sind Beispiele. „Foto: Beispielstück“ zeigt ein tatsächlich gefertigtes Stück, „bearbeitet“ ein digital umgefärbtes Foto, „gezeichnet“ eine Illustration ohne Foto. Keines davon ist ein Foto deines Stücks.",
    "(4) Die Artikel sind **kein Spielzeug** und **nicht für Lebensmittelkontakt** bestimmt. Sie enthalten Kleinteile bzw. können zerbrechen; bitte von Kleinkindern fernhalten. Teelichthalter, Kürbisse und Geister sind **nur für LED-Teelichter** vorgesehen, **nicht für Kerzen oder offene Flamme** (Brand- und Verformungsgefahr); LED-Teelichter (gehören nicht zum Lieferumfang) enthalten oft Knopfzellen und sind außerhalb der Reichweite von Kindern zu halten. Weitere Hinweise stehen auf der Artikelseite; bitte beachte sie.",
    "(5) **Wandbuchstaben:** Die angegebene Höhe ist die Höhe der Großbuchstaben, angegebene Breiten sind ca.-Werte und hängen von Wort und Schrift ab. Unterlängen und Schwünge einzelner Schriften können darüber hinausgehen. Die Vorschau im Shop zeigt Farbe, Maßstab und Schriftbild nur als Annäherung; Farbton, Glanz und feine Schriftdetails können abweichen. Vereinbart ist die gewählte Farbbezeichnung, Schrift, Höhe und Schreibweise (Ziffer 9 Abs. 5-7). Befestigungsmaterial (z. B. Klebepads) gehört nicht zum Lieferumfang. Die Buchstaben sind keine Spielzeuge; kleine Buchstaben (5 cm) sind Kleinteile.",
  ] },
  { titel: "3. Vertragsschluss im Shop (Standardartikel, Zahlung sofort per PayPal)", a: [
    "(1) Die Darstellung der Artikel im Shop ist noch kein verbindliches Angebot, sondern eine Aufforderung an dich, ein Angebot abzugeben.",
    "(2) **So läuft die Bestellung ab:** Du wählst Artikel, Farbe und Menge, gibst Lieferdaten ein und kommst zur Übersichtsseite („Prüfen & bestellen“). Dort siehst du alle Angaben noch einmal. Mit dem Klick auf **„Zahlungspflichtig bestellen“** gibst du ein verbindliches Kaufangebot ab und wirst direkt zu **PayPal** weitergeleitet, um die Zahlung abzuschließen.",
    "(3) **Eingaben prüfen und korrigieren:** Vor dem Absenden kannst du alle Angaben über „Zurück“ bzw. „Daten ändern“ prüfen und ändern; den Warenkorbinhalt kannst du im ersten Schritt ändern oder entfernen.",
    "(4) **Der Vertrag kommt zustande, wenn ich dein Angebot mit der Bestellbestätigung per E-Mail annehme.** Ich sende sie an die von dir angegebene E-Mail-Adresse. Schließt du die Zahlung bei PayPal nicht ab, kommt kein Vertrag zustande. Die Anzeige einer Bestellnummer im Shop und eine Mail, die nur den Eingang deiner Bestellung bzw. Zahlung bestätigt (Eingangsbestätigung), sind noch keine Annahme. Bei **Standardtext** (keine Änderung des voreingestellten Wunschtextes) sende ich die Bestellbestätigung nach erfolgreicher Zahlung über PayPal sofort. Hast du den **Wunschtext geändert**, erhältst du nach der Zahlung zunächst nur die Eingangsbestätigung; ich prüfe deinen Text (Ziffer 9 Abs. 3) und sende die Bestellbestätigung erst, wenn ich ihn freigegeben habe. Bei **Wandbuchstaben** gilt das immer: Das von dir eingegebene Wort ist dein Wunschtext, ich prüfe es nach der Zahlung innerhalb von 24 Stunden (Ziffer 9 Abs. 3), und der Vertrag kommt erst mit meiner Bestellbestätigung zustande. Entscheide ich nicht innerhalb von 24 Stunden nach der Zahlung, wird dein Angebot automatisch abgelehnt (Ziffer 3 Abs. 5); eine Annahme nach Fristablauf ist ausgeschlossen.",
    "(5) Bei Standardtext nehme ich dein Angebot innerhalb von **2 Werktagen** nach erfolgter Zahlung an oder lehne es ab. **Werktage** sind Montag bis Freitag, ausgenommen gesetzliche Feiertage in Bayern. Bei geändertem Wunschtext bzw. Wort bei Wandbuchstaben entscheide ich **innerhalb von 24 Stunden nach erfolgter Zahlung**, ob ich es annehme (Bestellbestätigung) oder ablehne (Absage per E-Mail mit Angabe des Grundes). **Entscheide ich nicht innerhalb dieser 24 Stunden, gilt dein Angebot als automatisch abgelehnt; es kommt dann kein Vertrag zustande.** Eine Annahme nach Fristablauf ist ausgeschlossen. Bei jeder Ablehnung, auch der automatischen, **erstatte ich dir den gezahlten Betrag einschließlich der Versandkosten vollständig und unverzüglich** über PayPal und informiere dich per E-Mail. Nach Ablauf der Frist bist du nicht mehr an dein Angebot gebunden.",
    "(6) Ich kann eine Bestellung ablehnen, z. B. wenn die gewählte Farbe nicht mehr vorrätig ist. Dann ist kein Vertrag zustande gekommen; **bereits geleistete Zahlungen erstatte ich unverzüglich** über PayPal.",
    "(7) **Vertragssprache** ist Deutsch. **Speicherung des Vertragstextes:** Deine Bestelldaten erhältst du mit der Bestellbestätigung per E-Mail; die AGB, die Widerrufsbelehrung und das Muster-Widerrufsformular sind dieser E-Mail als PDF-Anhang beigefügt. Ich speichere die Bestelldaten nur für die in der Datenschutzerklärung genannten Fristen; später ist der Vertragstext für dich nur über deine E-Mails abrufbar. Bitte bewahre sie auf. Die AGB kannst du jederzeit unter pixldrop.de/3d-druck/agb abrufen und speichern.",
    "(8) Für individuelle Anfertigungen nach Angebot gilt abweichend von den Absätzen 2 bis 6 allein Ziffer 10: Der Vertrag kommt dort nicht durch die Bestellbestätigung nach Absatz 4 im Shop-Ablauf, sondern nach Ziffer 10 Abs. 3 zustande.",
  ] },
  { titel: "4. Preise und Versandkosten", a: [
    "(1) Alle Preise sind Endpreise in Euro (vorbehaltlich Absatz 4). Aufgrund der Kleinunternehmerregelung nach § 19 UStG wird **keine Umsatzsteuer erhoben und nicht ausgewiesen**.",
    `(2) Zusätzlich zum Warenpreis fallen Versandkosten an (nur Deutschland). Sie hängen von Größe und Menge der Bestellung und der Versandart ab (zurzeit: ${versandText}). Den genauen Betrag der für deine Bestellung möglichen Versandart(en) siehst du vor Abgabe der Bestellung auf der Übersichtsseite; bei Hermes und DHL wählst du die Versandart selbst. Eine versandkostenfreie Lieferung gibt es nicht.`,
    "(3) Tischschild, individueller Untersetzer und Stiftetasse bestellst du im Shop mit änderbarem Wunschtext und freier Schriftwahl aus der im Shop angebotenen Schriftliste zum Preis der Artikelseite. Für alles Weitere (z. B. Logo, Bild, Schriften außerhalb dieser Liste, Sonderfarben oder -maße, Anfertigung nach Vorlage) gibt es keinen Festpreis im Shop: **Preis nach Anfrage**, siehe Ziffer 10. Es entstehen keine weiteren Zusatzentgelte für die Zahlung. **Wandbuchstaben** bestellst du im Shop zum Preis je Zeichen laut Konfigurator (Leerzeichen kosten nichts; ab 10 Zeichen 10 % Mengenrabatt). Der Gesamtpreis steht vor Absenden der Bestellung fest.",
    "(4) **Aktionscodes:** Zeitweise biete ich Aktionscodes an (zurzeit „WINTER10“: 10 % auf den Warenwert aller Artikel, nicht auf die Versandkosten, gültig für Bestellungen im Shop vom 19.12.2026 bis einschließlich 31.01.2027). Maßgeblich ist der Zeitpunkt, zu dem du die Bestellung absendest. Pro Bestellung kann ein Code verwendet werden. Der Rabatt ist in den Artikelpreisen deiner Bestellung bereits abgezogen; diese Preise sind die Vertragspreise. Auf Angebote nach Ziffer 10 gelten Aktionscodes nicht. Ein Anspruch auf Barauszahlung des Rabatts besteht nicht. Bei Widerruf oder Rückabwicklung erstatte ich den von dir tatsächlich gezahlten Betrag.",
  ] },
  { titel: "5. Zahlung", a: [
    "(1) Die Zahlung erfolgt **sofort bei Bestellung per PayPal** (Vorkasse). Nach „Zahlungspflichtig bestellen“ wirst du zu PayPal weitergeleitet. PayPal bietet dort je nach Verfügbarkeit weitere Zahlungsoptionen an (z. B. Lastschrift, Karte); es gelten die Bedingungen von PayPal.",
    "(2) Ich beginne mit dem Druck erst nach bestätigter Zahlung und Bestellbestätigung (Ziffer 3 Abs. 4); bei geändertem Wunschtext bzw. Wort bei Wandbuchstaben also erst nach meiner Freigabe des Textes (Ziffer 9 Abs. 3).",
    "(3) Rückerstattungen (z. B. nach Widerruf oder Ablehnung der Bestellung) erfolgen über dasselbe Zahlungsmittel.",
    "(4) Für Angebote nach Ziffer 10 gilt: Der volle Preis ist **sofort** per PayPal zu zahlen; du wirst direkt nach der Annahme-Schaltfläche zu PayPal weitergeleitet. Schließt du die Zahlung dort nicht ab, kommt noch kein Vertrag zustande (Ziffer 10 Abs. 3); du kannst das Angebot innerhalb seiner Gültigkeit (14 Tage) über denselben Link erneut annehmen und die Zahlung nachholen. Eine weitere Zahlungsfrist gibt es nicht. Nach Ablauf der Gültigkeit kann ich eine nicht bezahlte Annahme als erledigt behandeln; du schuldest dann nichts. Geht deine Zahlung erst nach Ablauf der Gültigkeit ein, kommt kein Vertrag zustande und ich erstatte sie vollständig. Ich beginne mit dem Druck erst nach bestätigter Zahlung.",
  ] },
  { titel: "6. Lieferung und Lieferzeit", a: [
    "(1) Ich liefere an die von dir angegebene Lieferadresse in Deutschland; Versandart (Hermes, DHL oder, bei flachen Untersetzern ohne Box, Brief der Deutschen Post) und Dienstleister: siehe „Versand & Zahlung“.",
    `(2) Die Lieferzeit beträgt ${lieferzeitText}. Bei Anfertigungen nach Ziffer 10 steht die Frist im Angebot.`,
    "(3) Ist eine gewählte Farbe nach Vertragsschluss nicht mehr vorrätig, informiere ich dich unverzüglich. Du kannst dann eine Alternative wählen oder vom Vertrag zurücktreten; beim Rücktritt erstatte ich dir den gezahlten Betrag einschließlich der Versandkosten vollständig. Gesetzliche Rechte bleiben unberührt.",
    "(4) Ich liefere vollständige Bestellungen in einer Sendung. Teillieferungen erfolgen nur, wenn sie für dich zumutbar sind und keine zusätzlichen Versandkosten entstehen.",
    "(5) Die Gefahr (Verlust, Beschädigung auf dem Transportweg) geht bei Versand an dich als Verbraucher erst mit der **Übergabe der Ware an dich** über (§ 475 Abs. 2 BGB). Das gilt für Paket und Brief gleichermaßen.",
    "(6) **Versand als Brief:** Flache Untersetzer ohne Box versende ich als Brief der Deutschen Post, **ohne Sendungsverfolgung**. Ein Verlust kann dabei nicht ausgeschlossen werden. Das Verlustrisiko trägt auch hier **ich**: Kommt der Brief nicht an, melde dich bitte per E-Mail an as@sitekx.de; ich sende die Ware erneut oder erstatte den Kaufpreis. Du musst dafür nicht nachweisen, dass der Brief verloren gegangen ist.",
  ] },
  { titel: "7. Eigentumsvorbehalt", a: [
    "Die Ware bleibt bis zur vollständigen Bezahlung mein Eigentum. Da du bei Bestellung sofort zahlst und ich erst danach liefere, hat dies nur Bedeutung, falls ich ausnahmsweise vorab liefere.",
  ] },
  { titel: "8. Widerrufsrecht", a: [
    "(1) Als Verbraucherin oder Verbraucher hast du bei Standardartikeln aus dem Shop ein gesetzliches Widerrufsrecht. Einzelheiten, das Muster-Widerrufsformular und die Rücksendekosten stehen in der **Widerrufsbelehrung** (pixldrop.de/3d-druck/widerruf); sie ist samt Muster-Widerrufsformular der Bestellbestätigung per E-Mail als PDF-Anhang beigefügt. Die Rücksendung kannst du als Paket oder, bei flacher Ware, als Brief mit einem Versandweg deiner Wahl vornehmen; die unmittelbaren Kosten der Rücksendung trägst du (§ 357 Abs. 5 BGB); die Gefahr der Rücksendung trage ich. Hast du DHL gewählt und ist die günstigste von mir angebotene Standardlieferung günstiger, erstatte ich die Hinsendekosten bis zur Höhe dieser günstigsten Standardlieferung. Aus Beweisgründen empfehle ich einen Versandweg mit Einlieferungsbeleg; eine Pflicht dazu besteht nicht.",
    "(2) **Kein Widerrufsrecht** besteht nach § 312g Abs. 2 Nr. 1 BGB nur bei **individuell angefertigten Waren**, also Waren, die nicht vorgefertigt sind und für deren Herstellung deine individuelle Auswahl oder Bestimmung maßgeblich ist oder die eindeutig auf deine persönlichen Bedürfnisse zugeschnitten sind. Das betrifft (a) Tischschild und individueller Untersetzer, wenn du im Shop den voreingestellten Text **änderst**, sowie Stiftetasse, wenn du einen **eigenen Text** eingibst, **(b) Wandbuchstaben: Jede Konfiguration (Wort, Schrift, Höhe, Farbe, Oberfläche, Dicke) wird erst nach deiner Bestellung eigens für dich gedruckt und ist deshalb immer eine nach deinen Vorgaben angefertigte Ware, auch wenn du ein häufiges Wort wählst oder Voreinstellungen unverändert lässt**, und (c) Anfertigungen nach Anfrage gemäß Ziffer 10 (z. B. Logo, Bild, Schrift außerhalb der Shop-Schriftliste, Maßangabe, Zeichnung oder Vorlage). Auf den Ausschluss weise ich dich bei (a) und (b) im Bestellvorgang **vor** dem Absenden und bei (c) im Angebot **vor** deiner Annahme ausdrücklich hin; bei (a) und (b) bestätigst du die Kenntnisnahme per Auswahlfeld. Tischschild, individueller Untersetzer und Stiftetasse mit **unverändertem** Standardtext sowie Artikel, bei denen du im Shop nur eine Farbe (auch je Teil, z. B. beim Kürbis) oder Variante aus meinem Sortiment wählst, sind keine individuell angefertigten Waren; dafür besteht das Widerrufsrecht, auch wenn du sie zusammen mit einem Stück nach (a) bestellst. Das gilt auch, wenn du beim **unveränderten** Standardtext nur Schrift aus der Shop-Schriftliste, Fett, Kursiv oder eine Größenstufe aus den vorgegebenen Möglichkeiten wählst: Das ist eine Variantenwahl, kein eigener Text, und das Widerrufsrecht bleibt bestehen. Der Ausschluss gilt nur, wenn du den **Text selbst änderst oder eigenen Text eingibst**, **mit Ausnahme der Wandbuchstaben (b), bei denen er immer gilt.** Deine Rechte bei Mängeln (Ziffer 11) bleiben unberührt.",
  ] },
  { titel: "9. Wunschtexte, Bilder und Vorlagen des Kunden (geänderter Wunschtext im Shop, Anfragen nach Ziffer 10)", a: [
    "(1) Du versicherst, dass du die Rechte an allen von dir übermittelten Texten, Namen, Bildern und Vorlagen besitzt oder zur Verwendung berechtigt bist und dass durch deren Verwendung **keine Rechte Dritter** (Urheber-, Marken-, Namens-, Persönlichkeitsrechte, Recht am eigenen Bild) verletzt werden.",
    "(2) Du räumst mir das einfache Recht ein, deine Texte, Bilder und Vorlagen **ausschließlich zur Herstellung und Lieferung** deiner Bestellung zu nutzen. Eine Veröffentlichung oder Werbung (z. B. in Videos oder Beiträgen) mit deinem Stück oder deinen Inhalten erfolgt nur mit deiner gesonderten, ausdrücklichen Einwilligung.",
    "(3) **Textprüfung und Ablehnung:** Wunschtexte, die du im Shop eingibst, werden vor der Bestellung **automatisch auf unzulässige Inhalte und geschützte Marken geprüft**. Beanstandete Texte können nicht bestellt werden. Die automatische Prüfung erkennt nicht jeden Fall und kann auch zulässige Texte beanstanden; wird dein Text beanstandet, kannst du ihn ändern oder eine individuelle Anfrage nach Ziffer 10 stellen, dann entscheide ich im Einzelfall. Ich darf Texte, Bilder und Vorlagen **ablehnen**, die rechtswidrig sind, Rechte Dritter verletzen (z. B. geschützte Marken, Logos, Figuren), beleidigend, diskriminierend, jugendgefährdend oder gewaltverherrlichend sind oder verfassungsfeindliche Kennzeichen enthalten. Zusätzlich zur Vorabprüfung **prüfe ich jeden geänderten Wunschtext nach der Zahlung selbst**. Das tue ich innerhalb von **24 Stunden nach Zahlung** und nehme deine Bestellung mit der Bestellbestätigung an oder lehne sie ab (Ziffer 3 Abs. 4 und 5). Treffe ich innerhalb dieser Frist keine Entscheidung, wird die Bestellung automatisch abgelehnt; eine spätere Annahme ist ausgeschlossen. Lehne ich sie ab, weil der Text einen der genannten Gründe erfüllt, teile ich dir den Grund in der Absage per E-Mail mit; bei Ablehnung (auch der automatischen) **erstatte ich dir den gezahlten Betrag einschließlich der Versandkosten vollständig und unverzüglich** über PayPal. Da der Vertrag erst mit der Bestellbestätigung zustande kommt, brauche ich keinen Rücktritt; vor Vertragsschluss entstehen dir durch eine Ablehnung keine Kosten. Bei Anfragen nach Ziffer 10 prüfe ich Texte, Bilder und Vorlagen vor Abgabe meines Angebots; gesetzliche Rechte bleiben unberührt.",
    "(4) Du stellst mich von berechtigten Ansprüchen Dritter frei, die diese wegen einer von dir zu vertretenden Verletzung ihrer Rechte durch deine Inhalte gegen mich geltend machen, einschließlich angemessener Rechtsverteidigungskosten.",
    "(5) Wunschtexte gebe ich so wieder, wie du sie eingibst bzw. im Angebot bestätigst. Bitte prüfe Rechtschreibung und Schreibweise vor dem Absenden der Bestellung bzw. im Angebot; ein von dir so bestellter Tippfehler ist kein Mangel. Zulässig sind die angebotenen Zeichen und Schriften.",
    "(6) **Zeichenabdeckung der Schriften:** Manche Schriften der Shop-Schriftliste enthalten keine Umlaute (ä, ö, ü) oder kein ß. Enthält dein Text solche Zeichen, weist dich der Shop darauf hin; du wählst dann eine andere Schrift oder lässt den Text auf die Ersatzschreibweise (ae, oe, ue, ss) umschreiben. Gedruckt wird der Text in der Schrift und Schreibweise, die in der Vorschau zu sehen sind. Prüfe die Vorschau daher vor dem Absenden; eine so bestellte Schreibweise ist kein Mangel.",
    "(7) **Position des Textes:** Die Vorschau im Shop ist eine Annäherung an das fertige Stück. Ich darf die Position des Textes beim Druck um bis zu 3 mm verschieben (z. B. zur Zentrierung), soweit das für dich zumutbar ist. Das ist kein Mangel, sofern Text, Schreibweise, Schrift und Farben der Vorschau entsprechen.",
  ] },
  { titel: "10. Individuelle Anfragen und Angebote (Preis nach Anfrage)", a: [
    "(1) Individuelles, das über den im Shop änderbaren Wunschtext samt Schriftwahl aus der Shop-Schriftliste bei Tischschild, individueller Untersetzer und Stiftetasse hinausgeht (z. B. Logo, Bild, Schrift außerhalb dieser Liste, Sonderfarben/-maße, Anfertigung nach Vorlage), bestellst du **nicht** im Warenkorb, sondern über das Formular „Individueller Druck“. Die Anfrage ist **unverbindlich und kostenlos**, kein Vertragsangebot und enthält keinen Preis. **Preis nach Anfrage.**",
    "(2) Mein Angebot sende ich dir per E-Mail. Es enthält Beschreibung, Material, Maße, Gesamtpreis (inkl. Versand), Lieferzeit und den Hinweis zum Widerruf (Ziffer 8 Abs. 2). Ich halte mich **14 Tage** daran gebunden. Das Angebot erlischt mit Ablauf der Frist und kann danach nicht mehr angenommen werden.",
    "(3) Du nimmst das Angebot innerhalb dieser Frist über den im Angebot genannten Annahme-Link an (Schaltfläche „Angebot zahlungspflichtig annehmen“) und wirst direkt zu PayPal weitergeleitet. Vor der Annahme bestätigst du ausdrücklich, dass für das individuell gefertigte Stück kein Widerrufsrecht besteht. **Der Vertrag kommt zustande, sobald du die Zahlung bei PayPal erfolgreich abschließt; ich bestätige ihn dir anschließend per E-Mail.** Bis dahin ist die Bestellung nur vorgemerkt (offen); schließt du die Zahlung nicht ab, bleibt sie offen und du kannst über denselben Link innerhalb der Frist erneut zahlen (Ziffer 5 Abs. 4). Eine Annahme per E-Mail-Antwort ist nicht vorgesehen.",
    "(4) Individuelle Anfertigungen werden nach deinen Vorgaben hergestellt; ein Widerrufsrecht besteht nach Ziffer 8 Abs. 2 nicht. Darauf weise ich im Angebot vor der Annahme hin.",
    "(5) **Vorkasse:** Bei individuellen Anfertigungen zahlst du den vollen Preis vor Beginn (Ziffer 5 Abs. 4). Ich beginne mit Konstruktion und Druck nach Zahlungseingang.",
    "(6) **Abbruch durch dich:** Bis zum Beginn von Konstruktion und Druck kannst du den Vertrag ohne Kosten beenden; bereits gezahlte Beträge erstatte ich dann vollständig. Danach kannst du ihn nur beenden, wenn du mir die bereits erbrachten Leistungen (Konstruktion, Druckzeit, verbrauchtes Material) nach tatsächlichem Aufwand vergütest. Eine Pauschale verlange ich nicht; ich weise den Aufwand auf Nachfrage nach, und dir bleibt der Nachweis eines geringeren Aufwands unbenommen. Gesetzliche Rechte bleiben unberührt.",
    "(7) Rechte an Entwürfen, die ich für dich erstelle (Modelle, Druckdateien), bleiben bei mir; du erhältst das Eigentum an dem gelieferten Stück. Eine Herausgabe von Druckdateien ist nur vereinbart, wenn das Angebot sie ausdrücklich nennt.",
  ] },
  { titel: "11. Mängelrechte (Gewährleistung)", a: [
    "(1) Es gelten die gesetzlichen Mängelrechte (§§ 434 ff. BGB). Bei neuen Waren verjähren sie nach **zwei Jahren** ab Ablieferung. In den ersten zwölf Monaten wird zu deinen Gunsten vermutet, dass ein Mangel schon bei Übergabe vorlag (§ 477 BGB).",
    "(2) Bitte melde Mängel möglichst bald per E-Mail an as@sitekx.de, am besten mit Foto und Bestellnummer. Eine Meldefrist besteht nicht.",
    "(3) Du hast zunächst Anspruch auf Nacherfüllung (Reparatur oder Ersatzlieferung). Bist du Verbraucher, trage ich die Kosten der Nacherfüllung einschließlich der Rücksendung.",
    "(4) Natürlicher Verschleiß, unsachgemäße Nutzung oder Nutzung entgegen den Hinweisen auf der Artikelseite (z. B. dauerhafte Hitze über 50 °C bei Artikeln aus PLA bzw. über 70 °C bei Artikeln aus PETG, offene Flamme, Spülmaschine) sind keine Mängel, soweit die Hinweise vor dem Kauf angezeigt wurden.",
    "(5) Eine über das Gesetz hinausgehende Garantie gebe ich nicht.",
  ] },
  { titel: "12. Haftung", a: [
    "(1) Ich hafte unbeschränkt bei Vorsatz und grober Fahrlässigkeit, bei Verletzung von Leben, Körper und Gesundheit, bei arglistig verschwiegenen Mängeln, bei übernommenen Garantien und nach dem Produkthaftungsgesetz.",
    "(2) Bei leicht fahrlässiger Verletzung einer wesentlichen Vertragspflicht (Pflicht, deren Erfüllung die ordnungsgemäße Durchführung des Vertrags erst ermöglicht und auf deren Einhaltung du regelmäßig vertrauen darfst) ist meine Haftung auf den vorhersehbaren, vertragstypischen Schaden begrenzt.",
    "(3) Im Übrigen ist die Haftung bei leichter Fahrlässigkeit ausgeschlossen.",
    "(4) Die Haftung nach Ziffer 11 (Mängelrechte) bleibt unberührt.",
  ] },
  { titel: "13. Produkthinweise und Rechte an Modellen", a: [
    "(1) Beachte die Sicherheits- und Pflegehinweise auf der Artikelseite, insbesondere: nur LED-Teelichter, keine offene Flamme, kein Spielzeug, nicht für Lebensmittelkontakt, Hitzegrenze beachten.",
    "(2) Die Modelle sind eigene Entwürfe und Gestaltungen von PixlDrop, teils mit Hilfe von Software zur Modellerstellung entstanden. Soweit sie urheberrechtlich oder sonst gesetzlich geschützt sind, bleiben die Rechte an Entwürfen und Druckdateien bei mir; das gewerbliche Nachdrucken oder Vervielfältigen ohne meine Zustimmung ist nicht erlaubt. Das gekaufte Stück gehört dir; du darfst es frei nutzen, verschenken und weiterverkaufen. Gesetzlich erlaubte Nutzungen (z. B. private Nutzung) bleiben unberührt. Soweit Modelle Dritter unter Creative-Commons-Lizenz verwendet werden, nenne ich Urheber und Lizenz auf der Artikelseite.",
    "(3) Die im Shop angebotenen Schriften (Libre Baskerville, Montserrat, Great Vibes, Parisienne, Courier Prime, Playfair Display) stehen unter der SIL Open Font License 1.1 (openfontlicense.org). Gekaufte Buchstaben sind gedruckte Gegenstände; Schriftdateien oder Druckdateien werden nicht geliefert.",
  ] },
  { titel: "14. Datenschutz", a: ["Informationen zur Verarbeitung deiner Daten findest du in der Datenschutzerklärung (pixldrop.de/datenschutz)."] },
  { titel: "15. Streitbeilegung", a: [
    "Ich bin nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
  ] },
  { titel: "16. Schlussbestimmungen", a: [
    "(1) Es gilt deutsches Recht. Bei Verbrauchern aus der EU bleiben zwingende Verbraucherschutzvorschriften des Staates, in dem du deinen gewöhnlichen Aufenthalt hast, unberührt (Art. 6 Rom-I-VO).",
    "(2) Sind einzelne Bestimmungen unwirksam, bleibt der Vertrag im Übrigen wirksam (§ 306 BGB).",
    AGB_STAND,
  ] },
];
}

export const AGB_ABSCHNITTE: AgbAbschnitt[] = agbAbschnitte();

/** Klartext fuer die Bestaetigungsmail (dauerhafter Datentraeger): gleiche Absaetze, ohne **fett**-Markierung. */
export function agbKlartext(lieferzeit: string | null = LIEFERZEIT_TEXT): string {
  const ohneFett = (s: string) => s.replace(/\*\*/g, "");
  const abschnitte = agbAbschnitte(lieferzeit);
  const teile = abschnitte.map((s, i) => {
    const body = s.a.map(ohneFett);
    const letzter = i === abschnitte.length - 1;
    // Der Stand-Satz steht im Klartext als eigener Block am Ende.
    return letzter
      ? `${s.titel}\n${body.slice(0, -1).join("\n")}\n\n${body[body.length - 1]}`
      : `${s.titel}\n${body.join("\n")}`;
  });
  return `${AGB_TITEL}\n\n${teile.join("\n\n")}`;
}
