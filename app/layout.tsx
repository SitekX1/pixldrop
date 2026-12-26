import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PixlDrop — 3D-Druck-Shop",
  description:
    "Untersetzer, Deko und Individuelles aus dem 3D-Drucker. PixlDrop 3D-Druck-Shop.",
  metadataBase: new URL("https://pixldrop.de"),
  openGraph: {
    title: "PixlDrop — 3D-Druck-Shop",
    description:
      "Untersetzer, Deko und Individuelles aus dem 3D-Drucker.",
    url: "https://pixldrop.de",
    siteName: "PixlDrop",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    locale: "de_DE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PixlDrop — 3D-Druck-Shop",
    description:
      "Untersetzer, Deko und Individuelles aus dem 3D-Drucker.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
