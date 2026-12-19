import test from "node:test";
import assert from "node:assert/strict";
import { testEnv } from "./mocks";
import { bereinigeSeite, bereinigeText, geraetKurz, meldeBrowserFehler, pruefeMeldung, zuruecksetzenFuerTests } from "@/lib/shop/server/fehlermeldung";
import { pruefeGesundheit } from "@/lib/shop/server/gesundheit";

const notifier = () => { const t: string[] = []; return { t, n: { telegram: async (x: string) => { t.push(x); return true; } } }; };

test("Meldung: Seite ohne Token/Query, Text ohne Mail/Zahlen/URL", () => {
  assert.equal(bereinigeSeite("/3d-druck/freigabe/abc123token?x=1"), "/3d-druck/freigabe");
  assert.equal(bereinigeSeite("https://x.de/3d-druck"), "");
  const t = bereinigeText("Fehler bei max@mustermann.de Bestellung 12345678 auf https://x.de/a?b=c");
  assert.doesNotMatch(t, /max@|12345678|https/);
  assert.equal(pruefeMeldung({ art: "fehler", nachricht: "boom", seite: "/startseite" }), null); // nur Shop-Seiten
  assert.deepEqual(pruefeMeldung({ art: "x", nachricht: "boom", seite: "/3d-druck/warenkorb" }), { art: "fehler", nachricht: "boom", seite: "/3d-druck/warenkorb" });
});

test("Meldung: gleiche Meldung nur einmal, Bots und Erweiterungsrauschen ignoriert, je Absender gedrosselt", async () => {
  zuruecksetzenFuerTests();
  const { t, n } = notifier();
  const m = { art: "fehler" as const, nachricht: "TypeError: x is undefined", seite: "/3d-druck/bestellung" };
  assert.equal(await meldeBrowserFehler(n, m, "a", "iOS/Safari", 1000), "gesendet");
  assert.equal(await meldeBrowserFehler(n, m, "b", "iOS/Safari", 2000), "doppelt");
  assert.equal(await meldeBrowserFehler(n, { ...m, nachricht: "ResizeObserver loop" }, "c", "iOS/Safari", 3000), "ignoriert");
  assert.equal(await meldeBrowserFehler(n, { ...m, nachricht: "anderer" }, "d", "bot", 3000), "ignoriert");
  assert.equal(await meldeBrowserFehler(n, m, "e", "iOS/Safari", 1000 + 61 * 60_000), "gesendet");
  for (let i = 0; i < 5; i++) await meldeBrowserFehler(n, { ...m, nachricht: "n" + i }, "flut", "Android/Chrome", 5000 + i);
  assert.equal(await meldeBrowserFehler(n, { ...m, nachricht: "n99" }, "flut", "Android/Chrome", 6000), "gebremst");
  assert.match(t[0], /Browser-Fehler/);
  assert.match(t[0], /\/3d-druck\/bestellung · iOS\/Safari/);
  assert.equal(geraetKurz("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0) AppleWebKit Safari/604.1"), "iOS/Safari");
});

const fakeFetch = (antworten: Record<string, number | "netz">) => (async (url: unknown) => {
  const u = String(url);
  const key = Object.keys(antworten).find((k) => u.includes(k));
  const a = key ? antworten[key] : 200;
  if (a === "netz") throw new Error("netz");
  return { ok: a >= 200 && a < 300, status: a } as Response;
}) as unknown as typeof fetch;

const env = () => ({ ...testEnv(), dbUrl: "https://db.test", dbAnonKey: "k", paypalClientId: "id", paypalClientSecret: "s", siteUrl: "https://shop.test" });

test("Gesundheit: alles ok", async () => {
  const r = await pruefeGesundheit(env(), fakeFetch({}));
  assert.equal(r.ok, true);
  assert.deepEqual(r.fehler, []);
});

test("Gesundheit: DB, PayPal und Seite melden Fehler ohne Zugangsdaten im Text", async () => {
  const r = await pruefeGesundheit(env(), fakeFetch({ "db.test": 503, "oauth2/token": 401, "/3d-druck/warenkorb": 500 }));
  assert.equal(r.ok, false);
  assert.equal(r.fehler.length, 3);
  assert.ok(r.fehler.some((f) => /Datenbank.*503/.test(f)));
  assert.ok(r.fehler.some((f) => /PayPal.*401/.test(f)));
  assert.ok(r.fehler.some((f) => /warenkorb.*500/.test(f)));
  assert.doesNotMatch(r.fehler.join(" "), /\bid\b:|Basic/);
});

test("Gesundheit: Netzfehler und fehlende Zugangsdaten", async () => {
  const r = await pruefeGesundheit({ ...env(), paypalClientId: undefined }, fakeFetch({ "shop.test": "netz" }));
  assert.ok(r.fehler.some((f) => /PayPal: Zugangsdaten fehlen/.test(f)));
  assert.ok(r.fehler.some((f) => /nicht erreichbar/.test(f)));
});
