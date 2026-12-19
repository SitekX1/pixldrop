import type { UmfaerbModus } from "./umfaerben";
// Echte Produktfotos (public/shop/fotos/<slug>/<n>.webp, quadratisch zugeschnitten, 1100 px).
// Reihenfolge = Anzeigereihenfolge, das erste Bild ist das Hauptbild (Karte + Galerie).
export interface Foto { src: string; alt: string }

const ALT: Record<string, string[]> = {
  // Titelbild (Cover) zuerst, danach die Etsy-Infobilder (Alphabet, Farben, Größen, Oberfläche, Anbringen, Wand, Beispiel) und zwei echte Fotos vom Druck (Alex 17.11.2026)
  "bubble-buchstabe": [
    "Bubble Buchstaben und Zahlen in vielen Farben auf einem Teller, Alphabet von A bis Z",
    "Die 23 Farben der Bubble Buchstaben als Herzen im Überblick",
    "Größen und Dicken der Bubble Buchstaben von 3 bis 12 cm im Vergleich",
    "Oberfläche glatt und Struktur im Vergleich am Buchstaben A",
    "So bringst du die Bubble Buchstaben an: Klebepad, positionieren, fertig",
    "Name EMILIA aus Bubble Buchstaben an der Kinderzimmerwand",
    "Name EMILIA aus bunten Bubble Buchstaben auf dem Holzboden (Beispielbild)",
    "Bubble Buchstaben selbst bemalen: vorbereiten, gestalten, fertig (Farben und Pinsel nicht dabei)",
    "Name EMILIA aus gedruckten Bubble Buchstaben auf Eichenholz (Foto)",
    "Name LINA aus gedruckten Bubble Buchstaben auf Eichenholz (Foto)",
  ],
  // Titelbild (Cover) zuerst, danach 7.webp (Aufbewahrungsbox, Option „Mit Box“); keine Umfärbung, die Farbkombination ist nur eine Auswahl
  "wochentags-untersetzer-set": [
    "Aufbewahrungsbox für die Wochentags-Untersetzer, Option „Mit Box“",
  ],
  // Foto 1 (Montag) ist zugleich das Titelbild (COVER_IST_FOTO1); die Tageswahl wechselt das Foto, keine Umfärbung (die Farbkombination ist nur eine Auswahl)
  "wochentags-untersetzer-einzeln": [
    "Untersetzer Montag: Noch nicht.",
    "Untersetzer Dienstag: Läuft. Irgendwie.",
    "Untersetzer Mittwoch: Halbzeit.",
    "Untersetzer Donnerstag: Fast geschafft.",
    "Untersetzer Freitag: Endlich.",
  ],
  // Titelbild (Cover) zuerst, dann 8.webp = Frontsicht mit leerem Namensfeld (gestaltetes Bild): Farben und Text deiner Wahl werden live daraufgelegt (components/shop/BecherAufdruck.tsx), die Galerie springt beim Ändern dorthin; danach Seitenansicht mit Griff (6.webp) und Draufsicht (7.webp)
  "stiftebecher-tasse": [
    "Stiftebecher in Frontsicht mit deinem Namensschild und deiner Farbe (Vorschau)",
    "Stiftebecher in Seitenansicht mit Griff",
    "Stiftebecher in Draufsicht, innen und von unten",
  ],
  // Titelbild (Cover) zuerst, dann 5.webp (Beispiel „Max Mustermann“), 6.webp (Rückseite), zuletzt 7.webp = Blanko-Schild von vorn (gestaltetes Bild): Farbe und Text deiner Wahl werden live daraufgelegt (components/shop/NamensschildAufdruck.tsx), die Galerie springt beim Ändern dorthin
  "namensschild": [
    "Namensschild mit Ständer, Beispieltext „Max Mustermann“",
    "Namensschild von hinten mit Ständer",
    "Namensschild von vorn mit deinem Text und deiner Farbe (Vorschau)",
  ],
  // Titelbild (Cover) zuerst, dann 3.webp (stehend mit Glas): darauf werden Farben und Text deiner Wahl live gelegt (components/shop/UntersetzerAufdruck.tsx); die Galerie springt beim Ändern dorthin
  "spruch-untersetzer": [
    "Individueller Untersetzer stehend neben einem Glas mit Zitrone und Minze, darauf dein Text und deine Farben (Vorschau)",
  ],
  // Titelbild (Cover, Geister leuchten mit LED-Licht) kommt automatisch zuerst; Foto 1 = Geister ohne Licht, darauf wird die Farbwahl gelegt (Maske 1.m.webp), die Galerie springt beim Ändern dorthin
  "geister-set": [
    "Drei große Geister ohne Licht nebeneinander, in deiner gewählten Farbe (gestaltetes Bild)",
  ],
  // Das Titelbild ist das einzige Bild (Foto 1 = Titelbild, COVER_IST_FOTO1), keine Farbwahl
  "geister-set-klein": [
    "Drei kleine Geister in Weiß vor Halloween-Kulisse",
  ],
  // Titelbild (Cover = „Kürbis Cover“) zuerst, danach 1.webp (Kürbis 2) und 2.webp (leuchtend im Mondlicht); keine Live-Umfärbung, die Farben stehen als Auswahl bereit
  "kuerbis-laterne": [
    "Kürbis mit Gesicht, orange mit schwarzem Stiel, Premium LED Halloween-Licht",
    "Leuchtender 3D-Druck-Kürbis im Mondlicht mit LED-Teelicht",
  ],
  // Titelbild (Cover) zuerst, dann 4.webp (hängend im Halloween-Look) und 5.webp (sitzend im Halloween-Zauber), beide Hochformat: komplett sichtbar, Seiten dunkel weichgezeichnet zum Quadrat erweitert
  "skelett-beweglich": [
    "Bewegliches Skelett hängt an einer Schnur vor Halloween-Kulisse (gestaltetes Bild)",
    "Bewegliches Skelett sitzt zwischen Kürbissen und Kerzen (gestaltetes Bild)",
  ],
  // Titelbild (Cover, mittel + klein im warmen Interieur) kommt automatisch zuerst; Galerie nur 2 Einzelbilder: 5.webp mittel, 6.webp klein (Alex 19.10.)
  "design-kuerbis": [
    "Design-Kürbis mittel in Latte mit weißem Strunk im Herbstlicht",
    "Design-Kürbis klein in Olivgrün mit Latte-Strunk",
  ],
  // Titelbild im Design-Stil kommt automatisch zuerst (COVER_DESIGN), danach das Halloween-Titelbild (1.webp); keine Live-Umfärbung, die Farben stehen als Auswahl bereit
  "kuerbis-teelichthalter": [
    "Kürbis-Teelichthalter mit brennendem LED-Teelicht im Halloween-Look",
  ],
  // Titelbild (Cover) zuerst, danach das gestaltete Bild; keine Farbwahl, keine Umfärbung
  "halloween-untersetzer-set": [
    "Drei Halloween-Untersetzer mit Kürbis, Geistern und Geisterschloss auf dem Tisch",
  ],
  // Titelbild (Set) zuerst, danach je Motiv ein gestaltetes Bild
  "halloween-untersetzer-einzeln": [
    "Halloween-Untersetzer mit Kürbis und Geistern, einzeln",
    "Halloween-Untersetzer mit Geistern, einzeln",
    "Halloween-Untersetzer mit Geisterschloss, einzeln",
  ],
  // Das Titelbild ist das einzige Bild (Foto 1 = Titelbild, COVER_IST_FOTO1), keine Farbwahl
  "kuerbis-klein-set": [
    "Vier kleine Deko-Kürbisse mit Gesicht in Orange vor Halloween-Kulisse",
  ],
  // Titelbild (Cover) zuerst, danach echte Fotos vom Druckbett (quadratisch zugeschnitten)
  "weihnachts-rentier": [
    "Zwei Weihnachts-Rentiere, eines grün-gelb verlaufend, eines in Creme",
    "Zwei Weihnachts-Rentiere von vorn",
    "Weihnachts-Rentier in Creme mit Geweih",
  ],
  "weihnachtsengel": [
    "Zwei Weihnachtsengel in Creme und Grün mit weißen Flügeln",
    "Zwei Weihnachtsengel vor weißer Wand auf Holz",
  ],
  "weihnachtskugel": [
    "Geöffnete Weihnachtskugel mit Stern- und Tannenbaum-Ausschnitten",
    "Geschlossene Weihnachtskugel mit Öse",
    "Weihnachtskugel von der Seite",
  ],
  // Titelbild (Cover) zuerst, danach echte Fotos vom Druckbett (quadratisch zugeschnitten); Fotos zeigen die Creme-Ausfuehrung
  "weihnachtskugel-schneeflocke": [
    "Netzkugel mit Schneeflocke in Creme und Weiß, schräg von der Seite",
    "Netzkugel mit weißer Schneeflocke von vorn",
    "Netzkugel in Creme von der Seite, die beiden Hälften mit Rand",
  ],
  "deko-schale": [
    "Deko-Schale mit Weihnachtskugel und zwei Rentieren (Deko nicht enthalten), nah",
    "Leere ovale Deko-Schale mit Wellenrand",
  ],
  "weihnachtsbaum": [
    "Zwei gerillte Weihnachtsbäume in Grün und Creme, schräg von vorn",
    "Zwei gerillte Weihnachtsbäume in Grün und Creme, nah",
  ],
  // Fotos zeigen die 3-AA-Ausführung in Schwarz
  "batteriebox-halter-3aa": [
    "Batteriebox-Halterung hängt mit Clip an einer Gardinenstange am Fenster",
    "Batteriebox einer Lichterkette steckt halb in der schwarzen Halterung mit Stangenclip und Kabelhaken",
    "Die Teile im Überblick: Tasche für die Batteriebox, Fensterhaken, Stangenclip und Kabelhaken",
  ],
  "batteriebox-halter-2aa": [
    "Batteriebox-Halterung hängt mit Clip an einer Gardinenstange am Fenster",
    "Batteriebox einer Lichterkette steckt halb in der schwarzen Halterung mit Stangenclip und Kabelhaken",
    "Die Teile im Überblick: Tasche für die Batteriebox, Fensterhaken, Stangenclip und Kabelhaken",
  ],
  // Titelbild (Cover = Foto 1), dann Farbauswahl (Etsy-Infobild, quadratisch aufgefuellt), dann echte Fotos vom gedruckten Halter in Beige (Alex 19.12.2026)
  "sirup-halter-6er": [
    "Sirup-Halter für 6 Flaschen in Beige, bestückt mit sechs Sirup-Fläschchen",
    "Farbauswahl des Sirup-Halters für 6 Flaschen in zehn Farben",
    "Stufenhalter in Beige mit sechs Sirup-Fläschchen auf einer Kaffeemaschine",
    "Stufenhalter mit sechs Fläschchen in der Hand gehalten, vor einer Lichterkette",
    "Stufenhalter mit zwei Fläschchen und vier freien Mulden auf der Kaffeemaschine",
    "Frisch gedruckter Stufenhalter mit einem Fläschchen auf dem Druckbett",
  ],
};

/** Dateinummern in Anzeigereihenfolge, wenn sie von 1, 2, 3 ... abweicht (Stiftebecher: Frontsicht leer 8, Seite 6, Draufsicht 7). */
export const FOTO_DATEIEN: Record<string, number[]> = { "bubble-buchstabe": [1, 2, 3, 4, 5, 6, 7, 10, 8, 9], "stiftebecher-tasse": [8, 6, 7], "skelett-beweglich": [4, 5], "design-kuerbis": [5, 6], "spruch-untersetzer": [3], "wochentags-untersetzer-set": [7], "namensschild": [5, 6, 7] };
/** Index (Anzeigereihenfolge) des Fotos, das die Live-Vorschau ist (umgefärbt, mit Aufdruck); Standard 0. */
export const LIVE_FOTO: Record<string, number> = { "namensschild": 2 };
export const liveIdx = (slug: string): number => LIVE_FOTO[slug] ?? 0;

/** Produkte mit eigenem Cover-Bild für die Shop-Übersicht (public/shop/cover/<slug>.webp, 1100 × 1100). Die Galerie auf der Produktseite bleibt unverändert. Slug hier eintragen, sobald die Datei liegt. */
export const COVER: string[] = [
  "bubble-buchstabe",
  "weihnachtsbaum",
  "deko-schale",
  "batteriebox-halter-3aa",
  "batteriebox-halter-2aa",
  "sirup-halter-6er",
  "weihnachts-rentier",
  "weihnachtsengel",
  "weihnachtskugel",
  "weihnachtskugel-schneeflocke",
  "design-kuerbis",
  "geister-set",
  "geister-set-klein",
  "halloween-untersetzer-einzeln",
  "halloween-untersetzer-set",
  "kuerbis-klein-set",
  "kuerbis-laterne",
  "kuerbis-teelichthalter",
  "namensschild",
  "skelett-beweglich",
  "spruch-untersetzer",
  "stiftebecher-tasse",
  "wochentags-untersetzer-einzeln",
  "wochentags-untersetzer-set",
];
/** Zweites Cover im Design-Stil (Datei <slug>-design.webp) für die Ansicht außerhalb der Halloween-Kollektion ("Alle", "Sonstiges"). */
/** Artikel, deren Titelbild schon Foto 1 der Galerie ist (dann kein zusätzliches Cover als erstes Galeriebild). */
export const COVER_IST_FOTO1: string[] = ["wochentags-untersetzer-einzeln", "geister-set-klein", "kuerbis-klein-set", "batteriebox-halter-3aa", "batteriebox-halter-2aa", "sirup-halter-6er"];
/** Ansicht-abhängiges Titelbild: In der Halloween-Ansicht zeigt ein Artikel mit Design-Cover nur sein Halloween-Bild (Cover = Foto 1, kein zweites Bild davor). */
export const coverIstFoto1 = (slug: string, halloweenSicht: boolean): boolean => COVER_IST_FOTO1.includes(slug) || (halloweenSicht && COVER_DESIGN.includes(slug));
export const COVER_DESIGN: string[] = ["kuerbis-teelichthalter"];
export const coverFuer = (slug: string, halloweenSicht = false): string | undefined =>
  !COVER.includes(slug) ? undefined : !halloweenSicht && COVER_DESIGN.includes(slug) ? `/shop/cover/${slug}-design.webp` : `/shop/cover/${slug}.webp`;

export function fotosFuer(slug: string): Foto[] {
  return (ALT[slug] ?? []).map((alt, i) => ({ src: `/shop/fotos/${slug}/${FOTO_DATEIEN[slug]?.[i] ?? i + 1}.webp`, alt }));
}

/** Welche Fotos beim Farbwechsel umgefärbt werden (Masken liegen als <n>.m.webp daneben), siehe lib/shop/umfaerben.ts. */

export const UMFAERBEN: Record<string, UmfaerbModus> = {
  "stiftebecher-tasse": "becher",
  "namensschild": "schild",
  "spruch-untersetzer": "untersetzer",
  "geister-set": "farbe",
};

/** Fotos ohne Maske, die nie umgefärbt werden (Kork-Rückseite): Slug -> Fotonummern (0-basiert). */
/** Beschriftung der Motivfotos (Halloween-Untersetzer einzeln): Foto 1 bis 3 zeigen je ein Motiv, der Name steht in Gruselschrift auf dem Bild. */
export const MOTIV_BESCHRIFTUNG: Record<string, string[]> = {};
export const OHNE_UMFAERBEN: Record<string, number[]> = {
  "namensschild": [0, 1], // Anzeige-Index: 0 und 1 (Beispiel, Rückseite) bleiben Originale, 2 ist die Live-Vorschau
  "stiftebecher-tasse": [1, 2], // Anzeige-Index: 0 = Live-Vorschau (Frontsicht), 1/2 = Seitenansicht und Draufsicht bleiben Originale
};

/** Foto 1 zeigt diese echte Farbe: Ist sie gewählt (Abstand klein), erscheint das unveränderte Foto statt des umgefärbten Canvas. */
export const ORIGINALFARBE: Record<string, string> = {
  "stiftebecher-tasse": "#1c1c1c", "namensschild": "#1c1c1c",
  "spruch-untersetzer": "#1c1c1c",
  "geister-set": "#f4f1ea",
}
/** Mehrteilige Fotos: echte Farben der Teile im Foto. Sind alle Teile in dieser Farbe gewählt (Abstand klein), erscheint das unveränderte Foto. */
export const ORIGINAL_TEILE: Record<string, Record<string, string>> = { "kuerbis-laterne": { koerper: "#ff8a1f", stiel: "#1c1c1c" } };
export function istOriginalTeile(slug: string, teile?: Record<string, string>): boolean {
  const o = ORIGINAL_TEILE[slug];
  if (!o || !teile) return false;
  return Object.entries(o).every(([id, hex]) => { const g = teile[id]; if (!g) return false; const n = (h: string) => { const v = parseInt(h.slice(1), 16); return [(v >> 16) & 255, (v >> 8) & 255, v & 255]; }; const [a, b] = [n(g), n(hex)]; return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < ORIGINAL_ABSTAND; });
}
/** Abstand (RGB), bis zu dem die gewählte Farbe als "Farbe des Fotos" gilt: dann Originalfoto statt Umfärbung. */
export const ORIGINAL_ABSTAND = 55;
/** Zusätzlich nötige Linienfarbe für das Originalfoto (Individueller Untersetzer: Schwarz + weiße Linien = Foto). */
export const ORIGINAL_LINIE: Record<string, string> = { "spruch-untersetzer": "#f4f1ea" };

/** Welche Fotos beim Farbwechsel umgefärbt werden dürfen: nur Foto 1 (Live-Vorschau); alle weiteren sind Alex' Originale ("Foto: Beispielstück").
 *  Ausnahme: Einzel-Wochentags-Untersetzer, dort zeigt jedes der 5 Tagesfotos die gewählte Farbkombination. */
export function darfUmfaerben(slug: string, idx: number): boolean {
  if (OHNE_UMFAERBEN[slug]?.includes(idx)) return false;
  if (slug === "wochentags-untersetzer-einzeln") return idx >= 0 && idx < 5;
  return idx === liveIdx(slug);
};

/** Artikel, bei denen Foto 1 die Live-Vorschau ist: Farben und Text des Kunden werden direkt aufs Foto gelegt (es gibt nirgends mehr einen extra „Deine Wahl Live“-Knopf, Alex 2026-10-16). */
export const MIT_AUFDRUCK = ["namensschild", "spruch-untersetzer", "stiftebecher-tasse"];

/** Einzel-Untersetzer: gewählter Wochentag (Kürzel aus ProductBuy) -> Fotonummer (0-basiert). */
export const TAG_FOTO: Record<string, number> = { Mo: 0, Di: 1, Mi: 2, Do: 3, Fr: 4 };
