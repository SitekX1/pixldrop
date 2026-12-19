import { WAND_SLUG, wandAusOptionen } from "./wand";
// Produktdaten. Später durch DB/Supabase ersetzbar, die Typen bleiben gleich.
// Keine erfundenen Maße, Gewichte oder Bewertungen: masse null = Maßblock wird nicht angezeigt.
import { TEXTE } from "./config";
import { aktiveSaison, saisonModus, type SaisonId } from "./saison";
const TEXTE_LED = TEXTE.ledHinweis;

export type Kategorie = "halloween" | "weihnachten" | "untersetzer" | "sonstiges";
export type Unterkategorie = "lichter" | "baumschmuck" | "tischdeko" | "geschenke";
export const UNTERKATEGORIEN: { id: Unterkategorie; label: string }[] = [
  { id: "lichter", label: "Lichter" },
  { id: "baumschmuck", label: "Baumschmuck" },
  { id: "tischdeko", label: "Tischdeko" },
  { id: "geschenke", label: "Zum Verschenken" },
];
export type Form = "rund" | "set" | "pegel" | "schild" | "laterne" | "tasse" | "geister" | "teelicht" | "untersetzer-kuerbis";

export interface Optionsgruppe {
  id: string;
  label: string;
  /** optional: fehlt die Wahl, gilt die erste Option (ohne Aufpreis). */
  optional?: boolean;
  /** aufpreisCent: Aufpreis in Cent je Stueck, wenn diese Option gewaehlt ist (Standard 0). */
  optionen: { id: string; label: string; aufpreisCent?: number }[];
}

export interface TextZeile { label: string; max: number; standard: string }
export interface Personalisierung {
  maxLaenge: number;
  label: string;
  beispiel: string;
  /** Mehrzeiliger Text (Tischschild): je Zeile Label, Maximallaenge und Standardtext. Gespeichert als "zeile1
zeile2". */
  zeilen?: TextZeile[];
  /** Feste Schrift (id aus lib/shop/schriften.ts), keine Auswahl; Schrift ausserhalb der Shop-Liste nur ueber "Individuell anfragen". */
  festeSchrift?: string;
  /** Vorbelegte Schrift (id), Kunde darf trotzdem wechseln. */
  standardSchrift?: string;
  /** Schrift füllt die Zeile (Namensschild): keine Größenstufen, der Name wird so groß wie möglich (lib/shop/namensschild.ts). */
  fuellt?: boolean;
  /** Vorbelegter Text bei einzeiligen Artikeln (ohne `zeilen`). Der unveränderte Standardtext bleibt Standardware (Widerruf). */
  standardText?: string;
  /** Eigene Schrift je Zeile (Namensschild: Name und Titel getrennt, Titelschrift in optionen.schriftTitel). */
  schriftJeZeile?: boolean;
  /** Freie Textfläche des runden Artikels: Standard = Spruch-/Stiftetassen-Fläche, "untersetzer" = Mitte innerhalb der Zierlinien. */
  flaeche?: "untersetzer" | "becher";
}

/** Fertige Farbkombination (statt Lagerfarb-Wahl). Erweiterbar: einfach einen Eintrag in KOMBI_WOCHENTAG ergaenzen. */
export interface Farbkombination { id: string; label: string; farben: { name: string; hex: string }[] }
export const KOMBI_KEY = "farbkombi";

export interface Produkt {
  slug: string;
  name: string;
  kurz: string;
  beschreibung: string;
  gruppe: "allgemein" | "halloween" | "weihnachten";
  kategorien: Kategorie[];
  /** Nur Weihnachtsartikel: Gliederung in der Übersicht. */
  unterkategorie?: Unterkategorie;
  form: Form;
  grundfarbe: string; // nur für den Bildplatzhalter
  preisCent: number | null; // null = "Preis auf Anfrage"
  masse: string | null; // "L × B × H" in mm, z. B. "90 × 90 × 6"; null = keine Maßangabe, Block entfällt
  toleranzMm?: string; // z. B. "0,5"; gehört zur Maßangabe; fehlt sie, gilt der allgemeine FDM-Hinweis
  material: string;
  optionen: Optionsgruppe[];
  /** Fertige Farbkombinationen; gesetzt = keine Lagerfarb-Wahl, Auswahl als optionen.farbkombi (erste = Standard). */
  kombinationen?: Farbkombination[];
  /** Mehrteilige Artikel: je Teil eine Lagerfarbe (Auswahl.teilFarben: teilId -> farbeId). */
  teile?: { id: string; label: string; /** Vorauswahl: ähnlichste Lagerfarbe zu dieser Farbe (sonst Standard je Teil-ID, siehe teilfarben.ts) */ referenz?: string }[];
  /** Feste Farbpalette für mehrteilige Artikel statt der Lagerfarben (Design-Kürbis: nur drei Farben, Alex 19.10.). Keine Lagerprüfung. */
  festeFarben?: { id: string; name: string; hex: string }[];
  personalisierung: null | Personalisierung;
  /** Zusätzlich wählbare Linienfarbe (Zierlinien am Rand, Individueller Untersetzer): Lagerfarbe, hebt sich vom Untergrund ab. */
  linienfarbe?: boolean;
  nurMitText?: boolean;
  /** Nur über „Individueller Druck“ (Preis nach Anfrage), nie im Warenkorb (Variante B). */
  nurAnfrage?: boolean;
  hinweise: string[];
  bestseller?: boolean;
  /** Platzhalter ohne fertige Daten (Preis, Maße, Gewicht, Fotos): nur in Vorschau/lokal sichtbar (VERCEL_ENV !== production), nie im Live-Shop. Flag entfernen, sobald alles stimmt. */
  entwurf?: boolean;
}

const BATTERIEBOX_OPTIONEN: Optionsgruppe[] = [
  { id: "befestigung", label: "Befestigung", optionen: [
    { id: "stange", label: "Gardinenstange (Clip)" },
    { id: "fenster19", label: "Fenster, Falz 19 mm" },
    { id: "fenster23", label: "Fenster, Falz 23 mm" },
    { id: "stange-fenster19", label: "Stange + Fenster 19 mm", aufpreisCent: 100 }, // +1,00 EUR = Etsy-Vorschlag, Alex entscheidet noch
    { id: "stange-fenster23", label: "Stange + Fenster 23 mm", aufpreisCent: 100 },
  ] },
  { id: "stangen-durchmesser", label: "Durchmesser der Gardinenstange (nur bei Stangenclip)", optional: true, optionen: [
    { id: "d17", label: "ca. 16 bis 17 mm (Standard)" },
    { id: "d20", label: "20 mm" },
    { id: "d25", label: "25 mm" },
  ] },
];
const BATTERIEBOX_HINWEISE = [
  "Für den Innenbereich. Nicht für Kinder unter 3 Jahren (Kleinteile).",
  "Das Material (PLA) wird in der prallen Sonne hinter Glas weich: nicht dauerhaft in die Sonne hängen.",
  "Andere Stangendurchmesser (ca. 14 bis 30 mm) bitte vor der Bestellung über das Kontaktformular anfragen.",
];

const KEIN_SPIELZEUG = "Kein Spielzeug. Enthält Kleinteile bzw. kann zerbrechen: von Kleinkindern fernhalten.";
/** Hitzehinweis je Material. */
export function hitzeHinweis(material: string, untersetzer = false): string {
  const grenze = /petg/i.test(material) ? "ca. 70 °C" : "ca. 50 °C";
  const nur = grenze.replace("ca. ", "");
  return untersetzer
    ? `Für Tassen und Gläser bis etwa ${nur} Bodentemperatur. Nicht für frisch aufgebrühte heiße Getränke (Tasse kurz abkühlen lassen), nicht für Töpfe, Pfannen oder Backofen und nicht dauerhaft über ${grenze}. Wärme verformt den Kunststoff; eine Verformung durch Hitze ist kein Mangel (AGB Ziffer 11 Abs. 4).`
    : `Nicht für Töpfe, Pfannen oder Backofen und nicht dauerhaft über ${grenze}. Wärme verformt den Kunststoff.`;
}
const LED = TEXTE_LED; // Wortlaut zentral in lib/shop/config.ts (GPSR Art. 19, Justus 2026-10-16)
const MATERIAL = "PLA"; // alle Shop-Artikel sind PLA (Alex 16.10.); PETG nur bei individuellen Anfragen auf Angebot
const HITZE = hitzeHinweis(MATERIAL, true); // alle Artikel mit HITZE sind Untersetzer
// Preise (Alex, 2026-10-15, Karla-Kalkulation): je Artikel direkt bei preisCent. Kork: 30 Cent je Untersetzer, nicht im Grundpreis.
const AUFPREIS_BOX_CENT = 390; // Box: Set 11,90 -> 15,80 EUR, Einzel 4,90 -> 8,80 EUR (Alex/Karla 04.11.2026)
// Kork-Unterseite (selbstklebend, 90 mm; Einkauf 24,90 EUR / 100 Stk = 0,25 EUR je Stueck).
// KORK_LIEFERBAR auf false setzen, solange der Kork nicht geliefert ist: dann verschwindet die Option.
const KORK_LIEFERBAR = true;
const korbGruppe = (aufpreisCent: number): Optionsgruppe[] => KORK_LIEFERBAR ? [{
  id: "kork", label: "Unterseite", optional: true,
  optionen: [{ id: "ohne", label: "Ohne Kork" }, { id: "mit", label: "Mit selbstklebendem Kork", aufpreisCent }],
}] : [];

const SCHWARZ = { name: "Schwarz", hex: "#1c1c1c" };
const WEISS = { name: "Weiß", hex: "#f4f1ea" };
const TUERKIS = { name: "Türkis", hex: "#2bb8a8" };
const ORANGE = { name: "Orange", hex: "#ff6a13" };
const VIOLETT = { name: "Violett", hex: "#7a3fb0" };
// Einzelfarben als „Kombinationen“ mit je einer Farbe (Skelett: nur diese drei Farben, kein freies Lager)
const FARBEN_SKELETT: Farbkombination[] = [
  { id: "weiss", label: "Weiß", farben: [WEISS] },
  { id: "violett", label: "Violett", farben: [VIOLETT] },
  { id: "orange", label: "Orange", farben: [ORANGE] },
];
// Feste Farbe ohne Auswahl (Halloween-Untersetzer: nur die abgebildete Ausführung schwarz/orange/weiß, Alex 18.10.): eine einzige Kombination, die Seite zeigt sie als Hinweis statt als Auswahl
// Design-Kürbis: Kürbis und Strunk getrennt in je einer dieser drei Farben (hex wie die Lagerfarben Latte Brown / Olive grün)
const FARBEN_DESIGN_KUERBIS = [
  { id: "lattebraun", name: "Lattebraun", hex: "#d3b7a7" },
  { id: "weiss", name: "Weiß", hex: "#f4f1ea" },
  { id: "olivgruen", name: "Olivgrün", hex: "#5a6d3d" },
];
// Kleine Geister: nur die abgebildete Ausführung in Weiß, keine Farbwahl (Alex 19.10.)
const FARBEN_GEISTER_KLEIN: Farbkombination[] = [{ id: "wie-abgebildet", label: "Wie abgebildet", farben: [WEISS] }];
// Mini-Kürbisse: nur die abgebildete Ausführung in Orange, keine Farbwahl (Alex 19.10.)
const FARBEN_KUERBIS_KLEIN: Farbkombination[] = [{ id: "wie-abgebildet", label: "Wie abgebildet", farben: [{ name: "Orange", hex: "#ff8a1f" }] }];
const FARBEN_NUR_SCHWARZ: Farbkombination[] = [{ id: "wie-abgebildet", label: "Wie abgebildet", farben: [SCHWARZ, ORANGE, WEISS] }];
/** Artikel mit nur einer Farbe je Auswahl heißen „Farbe“ statt „Farbkombination“. */
export const nurEinzelfarben = (p: { kombinationen?: Farbkombination[] }): boolean => !!p.kombinationen?.every((k) => k.farben.length === 1);
const KOMBI_WOCHENTAG: Farbkombination[] = [
  { id: "schwarz-tuerkis-weiss", label: "Schwarz / Türkis / Weiß", farben: [SCHWARZ, TUERKIS, WEISS] },
  { id: "schwarz-orange-weiss", label: "Schwarz / Orange / Weiß", farben: [SCHWARZ, ORANGE, WEISS] },
  { id: "schwarz-violett-tuerkis", label: "Schwarz / Violett / Türkis", farben: [SCHWARZ, VIOLETT, TUERKIS] },
];

// Bubble-Buchstaben: feste Farbpalette wie auf Etsy (Alex 17.11.2026), keine Lagerprüfung. Ist eine Spule leer, sperrt Alex die Farbe im Panel
// (shop_einstellungen "bubble_farben_aus", Farb-IDs kommagetrennt): sie erscheint durchgestrichen und ist nicht bestellbar.
const BUBBLE_FARBEN: [string, string, string][] = [
  ["weiss", "Weiß", "#ffffff"], ["elfenbein", "Elfenbein", "#f4f1e8"], ["hellbeige", "Hautton", "#f6dfc6"], ["beige", "Beige", "#e4d8bc"],
  ["latte", "Latte", "#d3b7a7"], ["eiche", "Eiche", "#c2a59a"], ["lehm", "Clay", "#978f81"], ["braun", "Braun", "#a8785a"],
  ["grau", "Grau", "#8e9089"], ["schwarz", "Schwarz", "#1a1a1a"], ["puderblau", "Puderblau", "#b8e3e9"], ["hellblau", "Hellblau", "#4fc3f7"],
  ["tuerkis", "Türkis", "#00acc1"], ["cyan", "Cyan", "#1f8fd6"], ["violett", "Violett", "#7b1fa2"], ["feuerrot", "Feuerrot", "#d32f2f"],
  ["sunny-orange", "Orange", "#ed7334"], ["gruen", "Grün", "#2ca300"], ["olivgruen", "Olivgrün", "#5a6d3d"],
  ["rot-silk", "Rot Silk", "#d02727"], ["gold-silk", "Gold Silk", "#f4a925"], ["blau-silk", "Blau Silk", "#008bda"], ["candy-gruen-silk", "Candy Grün Silk", "#018814"],
];
// Farb-IDs bleiben stabil (Panel-Sperre, alte Bestellungen): "hellbeige" heißt jetzt Hautton, "lehm" Clay, "sunny-orange" Orange; "orange" (Bambu) entfällt.
const FARBEN_BUBBLE: Farbkombination[] = BUBBLE_FARBEN.map(([id, name, hex]) => ({ id, label: name, farben: [{ name, hex }] }));
const BUBBLE_ZEICHEN = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"].map((c) => ({ id: c.toLowerCase(), label: c }))
  .concat([{ id: "komma", label: "Komma ," }, { id: "punkt", label: "Punkt ." }, { id: "bindestrich", label: "Bindestrich -" }]);

export const PRODUKTE: Produkt[] = [
  {
    slug: "bubble-buchstabe",
    name: "Bubble Buchstabe",
    kurz: "Dein Buchstabe, rund und weich wie ein Kissen. 3D-Druck in 23 Farben, 3 bis 15 cm hoch.",
    beschreibung:
      "Dein Buchstabe, rund und weich wie ein Kissen. Ich drucke jeden Buchstaben einzeln für dich, in der Farbe, die zu deinem Raum passt.\n\n## So bestellst du\n1. Höhe wählen\n2. Buchstabe, Zahl oder Zeichen wählen\n3. Farbe wählen\n4. Oberfläche wählen\n\nFür einen ganzen Namen legst du jeden Buchstaben einzeln in den Warenkorb.\n\n## Gut zu wissen\n- Material: PLA, matte Oberfläche (die Silk-Farben glänzen leicht).\n- Die Rückseite ist flach: Mit Klebepad oder doppelseitigem Klebeband lässt sich der Buchstabe an Wand, Tür oder Regal anbringen. Befestigungsmaterial liegt nicht bei.\n- Die Buchstaben stehen nicht von selbst.\n- Oberfläche: glatt (klassisch, matt, ebenmäßig) oder Struktur (fein texturiert, verdeckt kleine Unebenheiten vom Drucken, wirkt lebendig). Beide kosten dasselbe.\n- Höhe wie gewählt, die Breite ist je nach Buchstabe unterschiedlich.\n- Bei 3D-Druck sind feine Schichtlinien normal. Farben können je nach Bildschirm leicht abweichen.\n- Jedes Stück wird frisch für dich gedruckt.",
    gruppe: "allgemein", kategorien: ["sonstiges"], form: "rund", grundfarbe: "#e9b8a0",
    preisCent: 109, masse: null, material: MATERIAL, bestseller: true,
    // Preise (Alex 17.11.2026, wie Etsy; 3 cm auf 1,09 korrigiert): 3 cm 1,09 | 5 cm 2,50 | 8 cm 3,50 | 10 cm 4,50 | 12 cm 5,50 | 15 cm 7,50. Erste Option = Grundpreis.
    optionen: [
      { id: "hoehe", label: "Höhe", optionen: [
        { id: "h3", label: "3 cm" }, { id: "h5", label: "5 cm", aufpreisCent: 141 }, { id: "h8", label: "8 cm", aufpreisCent: 241 },
        { id: "h10", label: "10 cm", aufpreisCent: 341 }, { id: "h12", label: "12 cm", aufpreisCent: 441 }, { id: "h15", label: "15 cm", aufpreisCent: 641 },
      ] },
      { id: "zeichen", label: "Buchstabe / Zeichen", optionen: BUBBLE_ZEICHEN },
      { id: "oberflaeche", label: "Oberfläche", optionen: [{ id: "glatt", label: "Glatt" }, { id: "struktur", label: "Struktur (Fuzzy Skin)" }] },
    ],
    kombinationen: FARBEN_BUBBLE,
    personalisierung: null,
    hinweise: ["Kein Spielzeug. Nicht für Kinder unter 3 Jahren. Kleine Buchstaben (3 und 5 cm) sind Kleinteile mit Verschluckungsgefahr: von Kleinkindern fernhalten.", "Rückseite flach zum Aufkleben (Klebepad oder doppelseitiges Klebeband, nicht dabei). Buchstaben stehen nicht von selbst."],
  },
  {
    // Wandbuchstaben (Alex 23.11.2026): Preis je Zeichen aus der Konfiguration (lib/shop/wand.ts), die Position kommt über roh.wand in den Warenkorb.
    // Livegang freigegeben (Alex 25.11.2026): kein entwurf-Flag mehr.
    slug: "wandbuchstaben",
    name: "Wandbuchstaben",
    kurz: "Dein Wort in einzeln gedruckten Buchstaben für die Wand. 6 Schriften, 4 Höhen, Preis je Zeichen.",
    beschreibung: "Dein Wort in einzeln gedruckten Buchstaben für die Wand. Schrift, Höhe, Farbe und Oberfläche wählst du im Konfigurator.",
    gruppe: "allgemein", kategorien: ["sonstiges"], form: "schild", grundfarbe: "#1a1a1a",
    preisCent: 258, masse: null, material: MATERIAL,
    optionen: [],
    personalisierung: null,
    hinweise: ["Individuell nach deinen Angaben gefertigt, vom Widerruf ausgenommen (§ 312g Abs. 2 Nr. 1 BGB).", "Befestigungsmaterial (z. B. Klebepad) liegt nicht bei. Prüfe vor dem Anbringen Wandfläche und Tragfähigkeit.", "Kein Spielzeug. Kleine Buchstaben (5 cm) sind Kleinteile mit Verschluckungsgefahr: von Kleinkindern fernhalten."],
  },
  {
    slug: "wochentags-untersetzer-set",
    name: "Wochentags-Untersetzer-Set Mo–Fr",
    kurz: "Fünf Untersetzer für Montag bis Freitag, auf Wunsch mit Box.",
    beschreibung:
      "Fünf Untersetzer für Montag bis Freitag, damit der Tisch sauber bleibt. Auf Wunsch mit passender Box, in die du die Untersetzer hineinstellst. Auf der Unterseite der Box sitzt ein QR-Code zu meinen Songs auf Spotify.",
    gruppe: "allgemein", kategorien: ["untersetzer"], form: "set", grundfarbe: "#4fb894",
    preisCent: 1190, masse: null, material: MATERIAL,
    optionen: [
      { id: "box", label: "Box", optionen: [{ id: "ohne", label: "Ohne Box" }, { id: "mit", label: "Mit Box zum Hineinstellen", aufpreisCent: AUFPREIS_BOX_CENT }] },
      ...korbGruppe(150),
    ],
    kombinationen: KOMBI_WOCHENTAG,
    personalisierung: null, hinweise: [HITZE, KEIN_SPIELZEUG], bestseller: true,
  },
  {
    slug: "wochentags-untersetzer-einzeln",
    name: "Wochentags-Untersetzer einzeln",
    kurz: "Ein Untersetzer für deinen Wochentag.",
    beschreibung:
      "Ein einzelner Untersetzer mit deinem Wochentag, 90 mm Durchmesser. Wähle den Tag. Du möchtest alle fünf? Dann gibt es das Set Montag bis Freitag.",
    gruppe: "allgemein", kategorien: ["untersetzer"], form: "rund", grundfarbe: "#4fb894",
    preisCent: 490, masse: null, material: MATERIAL,
    optionen: [
      { id: "tag", label: "Wochentag", optionen: [{ id: "mo", label: "Montag" }, { id: "di", label: "Dienstag" }, { id: "mi", label: "Mittwoch" }, { id: "do", label: "Donnerstag" }, { id: "fr", label: "Freitag" }] },
      ...korbGruppe(30),
    ],
    kombinationen: KOMBI_WOCHENTAG,
    personalisierung: null, hinweise: [HITZE, KEIN_SPIELZEUG],
  },
  {
    slug: "stiftebecher-tasse",
    name: "Stiftebecher in Tassenform",
    kurz: "Der Stiftebecher fürs Büro, mit Lamellen und Kaffeetassen-Look.",
    beschreibung:
      "Ein Stiftebecher in Tassenform mit Lamellenstruktur. Er hält Stifte, Pinsel oder Lineale ordentlich beisammen und sieht dabei aus wie dein Kaffee. Auf Wunsch mit einer Textzeile in einer von 25 Schriften; änderst du den Text, wird das Stück einzeln für dich gefertigt.",
    gruppe: "allgemein", kategorien: ["sonstiges"], form: "tasse", grundfarbe: "#6b4423",
    preisCent: 990, masse: null, material: MATERIAL, optionen: [],
    personalisierung: { maxLaenge: 14, label: "Text auf der Tasse", beispiel: "Stifte", standardSchrift: "montserrat", flaeche: "becher" },
    hinweise: [KEIN_SPIELZEUG],
  },
  {
    slug: "spruch-untersetzer",
    name: "Individueller Untersetzer mit deinem Text",
    kurz: "Dein Text in der Mitte, Untersetzer-, Linien- und Textfarbe wählst du selbst.",
    beschreibung:
      "Ein Untersetzer mit deinem Text in der Mitte, 90 mm Durchmesser. Vorbelegt ist „PixlDrop“, du schreibst stattdessen deinen Namen, ein Wort oder einen kurzen Spruch. Du wählst Schrift, Untersetzerfarbe, Linienfarbe (die dünnen Zierlinien am Rand) und Textfarbe. Die Vorschau zeigt deine Wahl auf dem Foto, jedes Stück wird einzeln für dich gedruckt. Auf Wunsch mit selbstklebendem Kork auf der Unterseite.",
    gruppe: "allgemein", kategorien: ["untersetzer"], form: "rund", grundfarbe: "#1c1c1c",
    preisCent: 590, masse: null, material: MATERIAL, optionen: korbGruppe(30),
    personalisierung: { maxLaenge: 40, label: "Dein Text", beispiel: "PixlDrop", standardText: "PixlDrop", flaeche: "untersetzer", standardSchrift: "montserrat" },
    linienfarbe: true,
    nurMitText: true, hinweise: [HITZE, KEIN_SPIELZEUG],
  },
  {
    slug: "namensschild",
    name: "Namensschild für den Schreibtisch",
    kurz: "Dein Name groß, darunter dein Titel. Schrift und Farben wählst du selbst.",
    beschreibung:
      "Ein Namensschild mit Ständer für den Schreibtisch: Dein Name steht groß in der Mitte, darunter dein Titel (vorbelegt sind „Eddie Pixldrop“ und „Content Creator“). Die Schrift ist bündig ins Schild eingelegt. Du wählst Schrift, Schildfarbe und Schriftfarbe, die Vorschau zeigt das Schild nahezu genau so; die Position der Schrift wird beim Druck bei Bedarf um wenige Millimeter angepasst.",
    gruppe: "allgemein", kategorien: ["sonstiges"], form: "schild", grundfarbe: "#1c1c1c",
    preisCent: 1290, masse: null, material: MATERIAL, optionen: [],
    personalisierung: {
      maxLaenge: 40, label: "Text auf dem Schild", beispiel: "Eddie Pixldrop", standardSchrift: "montserrat", fuellt: true, schriftJeZeile: true,
      zeilen: [
        { label: "Name (große Zeile)", max: 20, standard: "Eddie Pixldrop" },
        { label: "Titel (kleine Zeile)", max: 28, standard: "Content Creator" },
      ],
    },
    hinweise: [KEIN_SPIELZEUG],
  },
  {
    slug: "kuerbis-laterne",
    name: "Kürbis",
    kurz: "Kürbis mit Gesicht und Teelicht-Öffnung unten, ca. 11 cm hoch.",
    beschreibung:
      "Ein ausgehöhlter Kürbis für ein LED-Teelicht. Das Licht scheint durch das Gesicht. Das LED-Teelicht setzt du unten durch die Öffnung ein, ganz ohne Werkzeug.",
    gruppe: "halloween", kategorien: ["halloween"], form: "laterne", grundfarbe: "#ff8a1f",
    preisCent: 1290, masse: null, material: MATERIAL,
    teile: [{ id: "koerper", label: "Kürbis" }, { id: "stiel", label: "Stiel" }],
    optionen: [],
    personalisierung: null, hinweise: [LED, KEIN_SPIELZEUG],
  },
  {
    slug: "skelett-beweglich",
    name: "Bewegliches Skelett",
    kurz: "Ein kleines Skelett mit beweglichen Gelenken, ca. 19 cm groß. In Weiß, Violett oder Orange.",
    beschreibung:
      "Ein kleines Skelett zum Aufstellen, Hinsetzen oder Aufhängen, ca. 19 cm groß. Arme, Beine, Hals und Taille sind mit kleinen Kettengliedern verbunden und lassen sich bewegen, sodass du es in jede Pose setzen kannst. Es wird in einem Stück gedruckt, du musst nichts zusammenbauen. Am Kopf sitzt eine kleine Öse zum Aufhängen mit Schnur oder Faden (Schnur nicht dabei). Du wählst Weiß, Violett oder Orange; die Fotos zeigen die weiße Ausführung. Die Gelenke sind filigran, bitte bewege sie vorsichtig.",
    gruppe: "halloween", kategorien: ["halloween"], form: "geister", grundfarbe: "#f4f1ea",
    preisCent: 999, masse: "75 × 37 × 187", material: MATERIAL, optionen: [],
    kombinationen: FARBEN_SKELETT,
    personalisierung: null, hinweise: [KEIN_SPIELZEUG],
  },
  {
    slug: "geister-set",
    name: "Geister-Set groß (3 Geister)",
    kurz: "Drei Geister, groß genug für LED-Teelichter. Verschluss unten.",
    beschreibung:
      "Drei Geister, die mit einem LED-Teelicht von innen leuchten. Der Verschluss sitzt unten.",
    gruppe: "halloween", kategorien: ["halloween"], form: "geister", grundfarbe: "#f4f1ea",
    preisCent: 1190, masse: null, material: MATERIAL, optionen: [],
    personalisierung: null, hinweise: [LED, KEIN_SPIELZEUG],
  },
  {
    slug: "geister-set-klein",
    name: "Geister-Set klein (3 Geister)",
    kurz: "Drei kleine Geister als Deko, ohne Teelicht.",
    beschreibung:
      "Drei kleine Geister zum Hinstellen, dieselben wie im großen Set, nur kleiner. Es passt kein Teelicht hinein. Sie gibt es nur in der abgebildeten Ausführung in Weiß.",
    gruppe: "halloween", kategorien: ["halloween"], form: "geister", grundfarbe: "#f4f1ea",
    preisCent: 690, masse: null, material: MATERIAL, optionen: [], kombinationen: FARBEN_GEISTER_KLEIN,
    personalisierung: null, hinweise: [KEIN_SPIELZEUG],
  },
  {
    slug: "kuerbis-klein-set",
    name: "Mini-Kürbisse mit Gesicht (4er-Set)",
    kurz: "Vier lustige Deko-Kürbisse mit Gesicht.",
    beschreibung:
      "Vier lustige Deko-Kürbisse mit Gesicht zum Hinstellen, jeder mit anderem Gesichtsausdruck. Sie sind 50 mm hoch und 35 bis 60 mm breit, innen massiv, ohne Teelicht. Eine kleine Deko für Fensterbank, Tisch oder Regal. Es gibt sie nur in der abgebildeten Ausführung in Orange.",
    gruppe: "halloween", kategorien: ["halloween"], form: "laterne", grundfarbe: "#ff8a1f",
    preisCent: 990, masse: "60 × 60 × 50", material: MATERIAL, optionen: [], kombinationen: FARBEN_KUERBIS_KLEIN,
    personalisierung: null, hinweise: [KEIN_SPIELZEUG],
  },
  // Gruppe "allgemein": bleibt nach Halloween im Shop (Alex 18.10.), steht in der Übersicht bei den normalen Produkten, in der Halloween-Kollektion nur über die Kategorie
  {
    slug: "kuerbis-teelichthalter",
    name: "Kürbis-Teelichthalter, offen",
    kurz: "Der einfache Einstieg: LED-Teelicht von oben einsetzen.",
    beschreibung:
      "Ein offener Kürbis-Halter. Das LED-Teelicht kommt von oben hinein, fertig. Der einfachste und günstigste Weg zur Deko.",
    gruppe: "weihnachten", kategorien: ["weihnachten", "halloween", "sonstiges"], form: "teelicht", grundfarbe: "#ff8a1f",
    preisCent: 490, masse: null, material: MATERIAL, optionen: [],
    personalisierung: null, hinweise: [LED, KEIN_SPIELZEUG],
  },
  {
    slug: "halloween-untersetzer-set",
    name: "Halloween-Untersetzer-Set (3 Stück)",
    kurz: "Drei Untersetzer für die Tasse im Herbst, mit Halloween-Motiv.",
    beschreibung:
      "Drei Untersetzer mit Halloween-Motiv für die Tasse, 90 mm Durchmesser. Auch einzeln erhältlich.",
    gruppe: "halloween", kategorien: ["halloween", "untersetzer"], form: "untersetzer-kuerbis", grundfarbe: "#1c1c1c",
    preisCent: 1190, masse: null, material: MATERIAL, optionen: korbGruppe(90),
    kombinationen: FARBEN_NUR_SCHWARZ,
    personalisierung: null, hinweise: [HITZE, KEIN_SPIELZEUG],
  },
  {
    slug: "halloween-untersetzer-einzeln",
    name: "Halloween-Untersetzer einzeln",
    kurz: "Ein Untersetzer mit Halloween-Motiv, Motiv frei wählbar.",
    beschreibung:
      "Ein einzelner Untersetzer mit Halloween-Motiv, 90 mm Durchmesser. Wähle das Motiv. Du möchtest mehrere vom selben Motiv? Dann erhöhe die Menge.",
    gruppe: "halloween", kategorien: ["halloween", "untersetzer"], form: "untersetzer-kuerbis", grundfarbe: "#1c1c1c",
    preisCent: 590, masse: null, material: MATERIAL,
    optionen: [
      { id: "motiv", label: "Motiv", optionen: [{ id: "kuerbis", label: "Kürbis" }, { id: "geister", label: "Geister" }, { id: "spukhaus", label: "Spukhaus" }] },
      ...korbGruppe(30),
    ],
    kombinationen: FARBEN_NUR_SCHWARZ,
    personalisierung: null, hinweise: [HITZE, KEIN_SPIELZEUG],
  },
  {
    slug: "design-kuerbis",
    name: "Design-Kürbis",
    kurz: "Moderner Deko-Kürbis mit geschwungenen Lamellen in zwei Größen, Farbe für Kürbis und Strunk frei wählbar.",
    beschreibung:
      "Ein Kürbis als Herbstdeko: 18 geschwungene Lamellen laufen wie gedreht um den Körper, oben sitzt ein gebogener Strunk mit gebrochener Spitze. Der Kürbis steht sicher auf einer flachen Bodenfläche und passt auf Fensterbank, Sideboard oder Esstisch. Er ist ein reines Deko-Stück ohne Öffnung, ein Teelicht passt nicht hinein. Körper und Strunk werden getrennt gedruckt und von mir zusammengesteckt und verklebt. Die Oberfläche ist fein und leicht rau, die Lamellen sieht man auch im Streiflicht. Du wählst die Größe (Mittel ca. 11 cm, Klein ca. 6 cm hoch) und die Farbe für Kürbis und Strunk getrennt aus Olivgrün, Weiß und Lattebraun. Die Bilder zeigen Beispiele (Mittel in Latte mit weißem Strunk, Klein in Olivgrün mit Latte-Strunk).",
    gruppe: "weihnachten", kategorien: ["weihnachten", "sonstiges"], form: "laterne", grundfarbe: "#d9731a",
    preisCent: 490, masse: null, material: MATERIAL, // Preise (Alex/Karla 18.10.): klein 4,90, mittel 8,90 (Alex/Karla 04.11.2026, vorher 6,90/11,90); Maße stehen in den Größen-Optionen
    teile: [{ id: "koerper", label: "Kürbis", referenz: "#d3b7a7" }, { id: "strunk", label: "Strunk", referenz: "#f4f1ea" }], // Standard = Latte + weißer Strunk (wie das Beispielfoto)
    festeFarben: FARBEN_DESIGN_KUERBIS,
    optionen: [
      { id: "kuerbisgroesse", label: "Größe", optionen: [{ id: "klein", label: "Klein (55 × 57 mm)" }, { id: "mittel", label: "Mittel (110 × 115 mm)", aufpreisCent: 400 }] },
    ],
    personalisierung: null, hinweise: [KEIN_SPIELZEUG],
  },
  // ---- Weihnachten: echte Artikel mit Fotos, Preisen, Maßen und Gewichten (Alex 03./04.11.). ----
  {
    slug: "weihnachts-rentier",
    name: "Weihnachts-Rentier",
    kurz: "Schlankes Deko-Rentier mit feinen Rillen, einzeln oder als Paar.",
    beschreibung: "Ein Rentier als Weihnachtsdeko: Der Körper ist fein gerillt, der Kopf trägt ein filigranes Geweih. Es gibt zwei Ausführungen, eine mit gedrehten und eine mit geraden Rillen. Du wählst eine einzeln oder beide als Set. Reines Deko-Stück für Fensterbank, Sideboard oder Esstisch.",
    gruppe: "weihnachten", kategorien: ["weihnachten", "sonstiges"], unterkategorie: "tischdeko", form: "rund", grundfarbe: "#d9c3a0",
    preisCent: 390, masse: "35 × 37 × 100", material: MATERIAL,
    // Preise (Alex/Karla 04.11., Masse statt Marge): einzeln 3,90, Set 6,50 (= +2,60; Alex 05.11., vorher 5,90). Erste Option = Einzelpreis.
    optionen: [{ id: "ausfuehrung", label: "Ausführung", optionen: [{ id: "gedreht", label: "Rentier mit gedrehten Rillen" }, { id: "gerade", label: "Rentier mit geraden Rillen" }, { id: "set", label: "Set: beide Rentiere", aufpreisCent: 260 }] }],
    personalisierung: null, hinweise: [KEIN_SPIELZEUG],
  },
  {
    slug: "weihnachtsengel",
    name: "Weihnachtsengel",
    kurz: "Engel mit gerilltem Kleid und Flügeln in zwei Größen, einzeln oder als Set.",
    beschreibung: "Ein Engel als Weihnachtsdeko: schlichtes, fein gerilltes Kleid, runder Kopf und angesteckte Flügel. Es gibt ihn gross und klein. Du wählst einen davon oder beide als Set. Reines Deko-Stück zum Hinstellen.",
    gruppe: "weihnachten", kategorien: ["weihnachten", "sonstiges"], unterkategorie: "tischdeko", form: "rund", grundfarbe: "#e3cfae",
    preisCent: 490, masse: null, material: MATERIAL,
    // Preise (Alex/Karla 04.11.): klein 4,90 (Basis), gross 5,90 (+1,00), Set 7,90 (+3,00; einzeln zusammen 10,80); Alex/Karla 05.11.
    optionen: [{ id: "engelgroesse", label: "Größe", optionen: [{ id: "klein", label: "Kleiner Engel (ca. 105 mm hoch)" }, { id: "gross", label: "Großer Engel (ca. 125 mm hoch)", aufpreisCent: 100 }, { id: "set", label: "Set: klein und groß", aufpreisCent: 300 }] }],
    personalisierung: null, hinweise: [KEIN_SPIELZEUG],
  },
  {
    slug: "weihnachtskugel",
    name: "Weihnachtskugel",
    kurz: "Zweiteilige Kugel mit Stern- und Tannenbaum-Ausschnitten, für ein LED-Teelicht oder als Überraschungskugel.",
    beschreibung: "Eine Kugel mit Öse (Durchmesser ca. 90 mm), die sich in zwei Hälften öffnen lässt. Die Wand hat Ausschnitte in Stern- und Tannenbaumform: Mit einem LED-Teelicht leuchtet sie stimmungsvoll, ausserdem kann man sie mit kleinen Überraschungen befüllen. Für Baum, Tisch und Zuhause. LED-Teelicht und Schnur sind nicht dabei.",
    gruppe: "weihnachten", kategorien: ["weihnachten", "sonstiges"], unterkategorie: "baumschmuck", form: "rund", grundfarbe: "#e8d4a8",
    preisCent: 890, masse: "90 × 90 × 115", material: MATERIAL, // 8,90 ohne LED-Teelicht (Partnerlink auf der Produktseite); 2 Kugeln 15,90 (+7,00), Karla 05.11.
    optionen: [{ id: "sternanzahl", label: "Menge", optionen: [{ id: "eins", label: "1 Kugel" }, { id: "zwei", label: "Set: 2 Kugeln", aufpreisCent: 700 }] }],
    personalisierung: null, hinweise: [LED, KEIN_SPIELZEUG],
  },
  {
    slug: "weihnachtskugel-schneeflocke",
    name: "Weihnachtskugel Schneeflocke",
    kurz: "Netzkugel mit aufgesetzter Schneeflocke, zweiteilig zum Auseinandernehmen, als Baumschmuck oder kleines Geschenk.",
    beschreibung: "Eine Kugel aus feinem Gittergewebe (Durchmesser ca. 80 mm, mit Schraubkopf und Öse 110 mm hoch) mit einer Schneeflocke auf der Vorderseite. Die beiden Hälften werden mit dem Drehverschluss oben zusammengehalten und lassen sich auseinandernehmen: Man kann kleine Geschenke oder einen Geldschein hineinlegen. Kugel und Schneeflocke gibt es in Farben deiner Wahl, zum Beispiel Creme mit weisser Flocke oder Grün mit weisser Flocke. Das feine Netz ist filigran: bitte vorsichtig behandeln. Als Set gibt es 2 oder 3 Kugeln, dann alle in derselben Farbe. Schnur und Inhalt sind nicht dabei.",
    gruppe: "weihnachten", kategorien: ["weihnachten", "sonstiges"], unterkategorie: "baumschmuck", form: "rund", grundfarbe: "#d3c5a3",
    preisCent: 490, masse: "80 × 80 × 110", material: MATERIAL, // Masse von Alex 04.11. (Durchmesser 80, mit Schraubkopf 110)
    // Sets (Karla 05.11.): 1 Kugel 4,90 (Basis), 2 Kugeln 8,90 (+4,00), 3 Kugeln 12,90 (+8,00); im Set alle Kugeln in derselben Farbe
    optionen: [{ id: "kugelanzahl", label: "Menge", optionen: [{ id: "eins", label: "1 Kugel" }, { id: "zwei", label: "Set: 2 Kugeln", aufpreisCent: 400 }, { id: "drei", label: "Set: 3 Kugeln", aufpreisCent: 800 }] }],
    teile: [{ id: "kugel", label: "Kugel", referenz: "#d3c5a3" }, { id: "flocke", label: "Schneeflocke", referenz: "#ffffff" }], // Standard = Creme + weisse Flocke (wie das Beispielfoto)
    personalisierung: null, hinweise: [KEIN_SPIELZEUG],
  },
  {
    slug: "deko-schale",
    name: "Deko-Schale",
    kurz: "Ovale Schale mit geschwungenem Wellenrand, passt zu Kugel und Rentieren, auch ausserhalb von Weihnachten nutzbar.",
    beschreibung: "Eine flache, ovale Deko-Schale mit geschwungenem Wellenrand. Darauf kommen Weihnachtskugel und Rentiere gut zur Geltung (Deko auf dem Cover nicht enthalten), sie taugt aber auch das ganze Jahr als Ablage oder Tischdeko. Reines Deko-Stück, nicht für Speisen gedacht.",
    gruppe: "weihnachten", kategorien: ["weihnachten", "sonstiges"], unterkategorie: "tischdeko", form: "rund", grundfarbe: "#e3d3b3",
    preisCent: 690, masse: "200 × 101 × 14", material: MATERIAL, optionen: [],
    personalisierung: null, hinweise: [KEIN_SPIELZEUG],
  },
  {
    slug: "weihnachtsbaum",
    name: "Weihnachtsbaum",
    kurz: "Gerillter Deko-Weihnachtsbaum im nordischen Stil, in der Farbe deiner Wahl.",
    beschreibung: "Ein stilisierter Weihnachtsbaum aus vier Rundungen mit feiner Rillenstruktur und schlanker Spitze, im nordischen Stil. Es gibt ihn in einer Größe, du wählst die Farbe. Als Tisch- und Fensterdeko. Reines Deko-Stück.",
    gruppe: "weihnachten", kategorien: ["weihnachten", "sonstiges"], unterkategorie: "tischdeko", form: "rund", grundfarbe: "#c9d3a8",
    preisCent: 390, masse: "60 × 60 × 106", material: MATERIAL, // 3 Baeume 9,90 (+6,00), Karla 05.11.
    optionen: [{ id: "baumanzahl", label: "Menge", optionen: [{ id: "eins", label: "1 Baum" }, { id: "drei", label: "Set: 3 Bäume", aufpreisCent: 600 }] }],
    personalisierung: null, hinweise: [KEIN_SPIELZEUG],
  },
  {
    slug: "batteriebox-halter-3aa",
    name: "Lichterketten-Halterung für Batteriebox (3 × AA)",
    kurz: "Hält die Batteriebox deiner Lichterkette sauber an Gardinenstange oder Fenster. Ohne Kleben und Bohren.",
    beschreibung: "Nie wieder baumelnde Batteriebox: Die Halterung hängt die Batteriebox deiner Lichterkette ordentlich an die Gardinenstange oder ans Fenster. Batteriebox in die Tasche schieben, sie rastet ein, Halterung einhängen, Kabel in den kleinen Haken legen, fertig. Du wählst die Befestigung: Stangenclip für Gardinenstangen (Ø ca. 16 bis 17 mm) oder Fensterhaken für einen Fensterfalz von 19 oder 23 mm, auf Wunsch beides. Jede Halterung wird bei mir gedruckt, in der Farbe deiner Wahl. Im Lieferumfang: 1 Tasche für die Batteriebox, 1 oder 2 Befestigungen je nach Auswahl und 1 Kabelhaken. Lichterkette und Batterien sind nicht enthalten. Diese Ausführung passt für Batterieboxen mit 3 × AA bis ca. 76 × 51 × 18 mm (Innenmaß der Tasche). Bitte miss dein Batteriefach vor der Bestellung nach, die Maße unterscheiden sich je nach Hersteller um einen Millimeter.",
    gruppe: "allgemein", kategorien: ["sonstiges"], form: "set", grundfarbe: "#1c1c1c",
    preisCent: 549, masse: "88 × 64 × 23", material: MATERIAL, // 5,49 EUR wie auf Etsy (Alex 19.12.2026); Maße = Tasche aussen; Gewicht GESCHÄTZT bis gewogen (versand.ts)
    optionen: BATTERIEBOX_OPTIONEN,
    personalisierung: null, hinweise: BATTERIEBOX_HINWEISE,
  },
  {
    slug: "batteriebox-halter-2aa",
    name: "Lichterketten-Halterung für Batteriebox (2 × AA)",
    kurz: "Hält die schmale 2-AA-Batteriebox deiner Lichterkette an Gardinenstange oder Fenster. Ohne Kleben und Bohren.",
    beschreibung: "Nie wieder baumelnde Batteriebox: Die Halterung hängt die schmale Batteriebox deiner Lichterkette ordentlich an die Gardinenstange oder ans Fenster. Batteriebox in die Tasche schieben, sie rastet ein, Halterung einhängen, Kabel in den kleinen Haken legen, fertig. Du wählst die Befestigung: Stangenclip für Gardinenstangen (Ø ca. 16 bis 17 mm) oder Fensterhaken für einen Fensterfalz von 19 oder 23 mm, auf Wunsch beides. Jede Halterung wird bei mir gedruckt, in der Farbe deiner Wahl. Im Lieferumfang: 1 Tasche für die Batteriebox, 1 oder 2 Befestigungen je nach Auswahl und 1 Kabelhaken. Lichterkette und Batterien sind nicht enthalten. Diese Ausführung passt für Batterieboxen mit 2 × AA bis ca. 68 × 34 × 18 mm (Innenmaß der Tasche). Bitte miss dein Batteriefach vor der Bestellung nach, die Maße unterscheiden sich je nach Hersteller um einen Millimeter. Die Fotos zeigen die 3-AA-Ausführung, die 2-AA-Tasche ist schmaler.",
    gruppe: "allgemein", kategorien: ["sonstiges"], form: "set", grundfarbe: "#1c1c1c",
    preisCent: 549, masse: "79 × 47 × 23", material: MATERIAL, // 5,49 EUR wie auf Etsy; Maße aus dem STL, Gewicht GESCHÄTZT bis gewogen; 2-AA-Tasche vor Verkauf an echter Box nachmessen (Memory gardinenclip-lichterkette)
    optionen: BATTERIEBOX_OPTIONEN,
    personalisierung: null, hinweise: BATTERIEBOX_HINWEISE,
  },
  {
    slug: "sirup-halter-6er",
    name: "Halter für 6 Sirup-Fläschchen",
    kurz: "Stufenhalter für sechs kleine Sirup-Fläschchen (65 ml): übersichtlich, griffbereit, in der Farbe deiner Wahl.",
    beschreibung: "Sechs Fläschchen, ein fester Platz: Der Stufenhalter hält sechs kleine Sirup-Fläschchen mit 65 ml in zwei Reihen, die hintere Reihe steht höher, sodass du alle Sorten auf einen Blick siehst und gut greifst. Die Mulden sind oval (44,4 × 33,9 mm), die Fläschchen stehen sicher und kippen nicht um. Mit geripptem Rand, in der Farbe deiner Wahl. Fläschchen nicht enthalten.",
    gruppe: "allgemein", kategorien: ["sonstiges"], form: "set", grundfarbe: "#c2b29a",
    preisCent: 1490, masse: "161 × 88 × 54", material: MATERIAL, // 14,90 EUR wie auf Etsy (Alex 19.12.2026), 113 g laut Slicer; Markenname bewusst nicht genannt
    optionen: [],
    personalisierung: null, hinweise: ["Nur zur Aufbewahrung von verschlossenen Fläschchen gedacht, nicht für Lebensmittel direkt. Nicht für Kinder unter 3 Jahren geeignet.", "Prüfe vor der Bestellung, ob deine Fläschchen unten oval ca. 44 × 34 mm messen."],
  },
];

const KATEGORIEN_BASIS: { id: "alle" | Kategorie; label: string }[] = [
  { id: "alle", label: "Alle" },
  { id: "halloween", label: "Halloween" },
  { id: "weihnachten", label: "Weihnachten" },
  { id: "untersetzer", label: "Untersetzer" },
  { id: "sonstiges", label: "Sonstiges" },
];
/** Filter-Chips: der Chip einer Saison erscheint nur, solange sie aktiv ist. */
export function kategorienFuer(saison: SaisonId | null = aktiveSaison()) {
  return KATEGORIEN_BASIS.filter((k) => (k.id !== "halloween" && k.id !== "weihnachten") || k.id === saison);
}

/** Echte Live-Seite (Vercel-Production). Vorschau-Deployments und lokale Entwicklung zeigen Entwurfs-Produkte, Production nie. */
const liveUmgebung = (): boolean => typeof process !== "undefined" && process.env?.VERCEL_ENV === "production";

/** Sichtbare Produkte: Saisonartikel nur, solange ihre Saison aktiv ist; Entwürfe nie auf Production. */
export function sichtbareProdukte(): Produkt[] {
  const saison = aktiveSaison();
  return PRODUKTE.filter((p) => !(p.gruppe !== "allgemein" && p.gruppe !== saison) && !(p.entwurf && liveUmgebung()));
}

/** Artikelnummern (Produktidentifikation nach GPSR); stabil halten, nie umnummerieren. */
const ARTIKELNR: Record<string, string> = {
  "wochentags-untersetzer-set": "PD-001",
  "wochentags-untersetzer-einzeln": "PD-002",
  "stiftebecher-tasse": "PD-003",
  "spruch-untersetzer": "PD-004",
  "namensschild": "PD-005",
  "kuerbis-laterne": "PD-006",
  "skelett-beweglich": "PD-013",
  "geister-set": "PD-007",
  "geister-set-klein": "PD-008",
  "kuerbis-klein-set": "PD-009",
  "kuerbis-teelichthalter": "PD-010",
  "halloween-untersetzer-set": "PD-011",
  "halloween-untersetzer-einzeln": "PD-012",
  "design-kuerbis": "PD-014",
  "weihnachts-rentier": "PD-018",
  "weihnachtsengel": "PD-019",
  "weihnachtskugel": "PD-020",
  "deko-schale": "PD-021",
  "weihnachtsbaum": "PD-022",
  "weihnachtskugel-schneeflocke": "PD-023",
  "bubble-buchstabe": "PD-024",
  "wandbuchstaben": "PD-025",
  "batteriebox-halter-3aa": "PD-026",
  "batteriebox-halter-2aa": "PD-027",
  "sirup-halter-6er": "PD-028",
};
export function artikelnummer(slug: string): string | null { return ARTIKELNR[slug] ?? null; }
/** Teelichtfach (aus dem Modell gemessen): nur Artikel mit offenem Fach. */
export const TEELICHTFACH: Record<string, string> = { "kuerbis-teelichthalter": "Durchmesser ca. 42 mm, Tiefe ca. 20 mm" };

export function holeProdukt(slug: string): Produkt | undefined {
  return sichtbareProdukte().find((p) => p.slug === slug);
}

/** Live-Betrieb (PAYPAL_ENV=live). Nur serverseitig sinnvoll; im Browser immer false. */
export function istLiveBetrieb(): boolean {
  return typeof process !== "undefined" && process.env?.PAYPAL_ENV === "live";
}

export function istBestellbar(p: Produkt): boolean {
  if (p.nurAnfrage) return false;
  if (p.entwurf && liveUmgebung()) return false; // Entwurf: nur in Vorschau/lokal bestellbar (Sandbox-Test)
  return p.gruppe === "allgemein" || saisonModus(p.gruppe) === "sale";
}

/** Der vorbelegte Standardtext (mehrzeilig, mit "\n" verbunden) oder null, wenn der Artikel keinen hat. */
export function standardText(p: Produkt): string | null {
  const z = p.personalisierung?.zeilen;
  return z ? z.map((x) => x.standard).join("\n") : p.personalisierung?.standardText ?? null;
}

/**
 * Individuell gefertigt (Widerrufsausschluss) = Text vorhanden UND Text vom Standardtext abweichend (beim Untersetzer:
 * jeder eigene Text). Format (Fett/Kursiv) und Groessenstufe allein machen das Stueck NICHT individuell: das ist eine
 * Variantenwahl, der Widerruf bleibt. Kommt ein geaenderter Text dazu, ist es wegen des Textes individuell.
 * `optionen` bleibt als Parameter fuer bestehende Aufrufer, wird bewusst nicht ausgewertet.
 */
export function istIndividuell(p: Produkt, text: string | null | undefined, _optionen?: Record<string, unknown> | null): boolean {
  if (p.slug === WAND_SLUG) return !!_optionen?.wand; // Wandbuchstaben: immer nach Kundenangaben gefertigt
  const t = (text ?? "").trim();
  if (t === "" || !p.personalisierung) return false;
  return t !== standardText(p);
}

/** Abweichung vom Standardformat in `optionen` (fett_i/kursiv_i = "1" oder groesse != "m"). */
export function hatFormatwahl(optionen?: Record<string, unknown> | null): boolean {
  if (!optionen) return false;
  return Object.entries(optionen).some(([k, v]) => (/^(fett|kursiv)_\d$/.test(k) && v === "1") || (k === "groesse" && v !== "m"));
}

/** Einzelpreis in Cent inkl. Aufpreisen der gewaehlten Optionen (id je Gruppe). null = Preis folgt. Gilt fuer Server und Anzeige. */
export function einzelpreisCent(p: Produkt, optionen?: Record<string, unknown> | null): number | null {
  if (p.slug === WAND_SLUG) return wandAusOptionen(optionen?.wand)?.gesamtCent ?? null; // Preis aus der Konfiguration (Zeilen + Rabatt)
  if (p.preisCent == null) return null;
  let s = p.preisCent;
  for (const g of p.optionen) {
    const gewaehlt = optionen?.[g.id];
    s += g.optionen.find((o) => o.id === gewaehlt)?.aufpreisCent ?? 0;
  }
  return s;
}
