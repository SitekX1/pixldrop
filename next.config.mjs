/** @type {import('next').NextConfig} */
const nextConfig = {
  // Verrät sonst unnötig den verwendeten Stack.
  poweredByHeader: false,
  // Kurze Links fuer Profile (Bio): zaehlen die Herkunft, ohne "?" im sichtbaren Link.
  // Profil-Links fuehren in die Gesamtuebersicht (Standardartikel zuerst, Weihnachts-Kollektion darunter und als Kachel).
  // Startseite = Shop (URL bleibt pixldrop.de, Inhalt von /3d-druck).
  async rewrites() {
    return { beforeFiles: [{ source: "/", destination: "/3d-druck" }], afterFiles: [], fallback: [] };
  },
  async redirects() {
    return [
      { source: "/tiktok", destination: "/3d-druck?quelle=tiktok", permanent: false },
      { source: "/insta", destination: "/3d-druck?quelle=instagram", permanent: false },
      { source: "/shop", destination: "/3d-druck?quelle=kurzlink", permanent: false },
      // Entfernte Bereiche (Spiel, Statistik, Grußvideo, alte Grußvideo-AGB) leiten zum Shop.
      { source: "/pixlgame/:path*", destination: "/", permanent: true },
      { source: "/stats", destination: "/", permanent: true },
      { source: "/gruss/:path*", destination: "/", permanent: true },
      { source: "/agb", destination: "/3d-druck/agb", permanent: true },
      { source: "/widerrufsrecht", destination: "/3d-druck/widerruf", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Verhindert, dass die Seite (v.a. das Bestellformular) in einem
          // fremden iframe eingebettet und für Clickjacking missbraucht wird.
          // Bewusst nur frame-ancestors statt einer vollständigen CSP —
          // eine strenge default-src/script-src-Policy würde die eingebetteten
          // Next.js' eigene Inline-Skripte brechen.
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
        ],
      },
      {
        source: "/3d-druck/angebot/:path*",
        headers: [
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Robots-Tag", value: "noindex" },
          { key: "Cache-Control", value: "no-store" },
        ],
      },
    ];
  },
};

export default nextConfig;
