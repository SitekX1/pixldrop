import { NextResponse } from "next/server";
import { leseEnv } from "@/lib/shop/server/env";
import { erzeugeBenachrichtiger } from "@/lib/shop/server/benachrichtigung";
import { pruefeGesundheit } from "@/lib/shop/server/gesundheit";
import { gleichGeheim } from "@/lib/shop/server/spam";

export const runtime = "nodejs";
export const maxDuration = 60;

// GET /api/shop/cron/gesundheit (Vercel Cron, Header "Authorization: Bearer <CRON_SECRET>").
// Prueft Datenbank, PayPal-Zugang und die wichtigsten Seiten. Bei Fehlern: Telegram + Mail an Alex. Ohne Fehler bleibt es still
// (mit ?bericht=1 kommt auch eine Erfolgsmeldung, z. B. zum Testen).
export async function GET(request: Request) {
  const env = leseEnv();
  const kopf = request.headers.get("authorization") ?? "";
  if (!env.cronSecret || !gleichGeheim(kopf, `Bearer ${env.cronSecret}`)) {
    return NextResponse.json({ ok: false, error: "Nicht berechtigt" }, { status: 401 });
  }
  const r = await pruefeGesundheit(env);
  const notifier = erzeugeBenachrichtiger(env);
  const bericht = new URL(request.url).searchParams.get("bericht") === "1";
  if (!r.ok) {
    const text = "⚠ Shop-Check fehlgeschlagen:\n- " + r.fehler.join("\n- ");
    const t = await notifier.telegram(text);
    if (!t) await notifier.mailAlex("Shop-Check fehlgeschlagen", text);
  } else if (bericht) {
    await notifier.telegram("✅ Shop-Check ok (" + r.geprueft.join(", ") + ")");
  }
  return NextResponse.json({ ok: r.ok, fehler: r.fehler, geprueft: r.geprueft }, { status: r.ok ? 200 : 503, headers: { "Cache-Control": "no-store" } });
}
