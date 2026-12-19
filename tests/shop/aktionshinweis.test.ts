import test from "node:test";
import assert from "node:assert/strict";
import { aktionsHinweis } from "@/lib/shop/server/vorlagen";
import { PRODUKTE } from "@/lib/shop/produkte";

const weih = PRODUKTE.find((p) => p.gruppe === "weihnachten")!.name;
const norm = PRODUKTE.find((p) => p.gruppe !== "weihnachten")!.name;
const pos = (name: string) => [{ name, menge: 1, einzelpreis_cent: 441 }] as never;

test("Aktionshinweis nur bei Weihnachtsartikel im Aktionszeitraum", () => {
  assert.ok(aktionsHinweis({ positionen: pos(weih), erstellt_am: "2026-11-10T12:00:00+01:00" })?.includes("WEIHNACHTEN10"));
  assert.equal(aktionsHinweis({ positionen: pos(norm), erstellt_am: "2026-11-10T12:00:00+01:00" }), null);
  assert.equal(aktionsHinweis({ positionen: pos(weih), erstellt_am: "2026-12-01T12:00:00+01:00" }), null);
  assert.equal(aktionsHinweis({ positionen: pos(weih), erstellt_am: "2026-11-05T12:00:00+01:00" }), null);
});

import { pruefeAktionscode, laufendeAktion, aktionGiltFuer, rabattiereCent } from "@/lib/shop/aktion";
test("WINTER10: 10 % auf alle Artikel vom 19.12.2026 bis 31.01.2027", () => {
  assert.equal(pruefeAktionscode("winter10", new Date("2026-12-20T12:00:00+01:00")).ok, true);
  assert.equal(pruefeAktionscode(" Winter10 ", new Date("2027-01-31T23:00:00+01:00")).ok, true);
  const nach = pruefeAktionscode("WINTER10", new Date("2027-02-01T00:01:00+01:00"));
  assert.equal(nach.ok, false);
  assert.equal(laufendeAktion(new Date("2027-02-01T00:01:00+01:00")), null);
  const a = laufendeAktion(new Date("2027-01-15T12:00:00+01:00"))!;
  assert.equal(a.code, "WINTER10");
  assert.ok(aktionGiltFuer(a, "allgemein") && aktionGiltFuer(a, "weihnachten") && aktionGiltFuer(a, "halloween"));
  assert.equal(rabattiereCent(1490, a.prozent), 1341);
});
