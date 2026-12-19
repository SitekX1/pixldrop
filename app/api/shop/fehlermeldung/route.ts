import { NextResponse } from "next/server";
import { leseEnv } from "@/lib/shop/server/env";
import { erzeugeBenachrichtiger } from "@/lib/shop/server/benachrichtigung";
import { clientIp, ipHash, leseBegrenzt } from "@/lib/shop/server/spam";
import { geraetKurz, meldeBrowserFehler, pruefeMeldung } from "@/lib/shop/server/fehlermeldung";

export const runtime = "nodejs";

// POST /api/shop/fehlermeldung: Browser meldet einen Fehler aus dem Shop. Antwortet immer 204, damit nichts am Kunden haengt.
// Gespeichert wird nichts; es geht eine Telegram-Meldung an Alex (gebuendelt/gedrosselt, ohne Personendaten).
export async function POST(req: Request) {
  try {
    const herkunft = req.headers.get("origin");
    if (herkunft) {
      const host = req.headers.get("host") ?? "";
      if (new URL(herkunft).host !== host) return new NextResponse(null, { status: 204 });
    }
    const text = await leseBegrenzt(req, 2000);
    if (!text) return new NextResponse(null, { status: 204 });
    const m = pruefeMeldung(JSON.parse(text));
    if (!m) return new NextResponse(null, { status: 204 });
    const env = leseEnv();
    const absender = ipHash(clientIp(req.headers), env.ipSalt) ?? "unbekannt";
    await meldeBrowserFehler(erzeugeBenachrichtiger(env), m, absender, geraetKurz(req.headers.get("user-agent") ?? ""));
  } catch {
    /* nie einen Fehler zurueckgeben */
  }
  return new NextResponse(null, { status: 204 });
}
