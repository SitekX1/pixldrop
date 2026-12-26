import "../3d-druck/shop.css";
import "../3d-druck/weihnachten.css";
import "../3d-druck/start.css";
import { fontVariablen } from "../3d-druck/fonts";

// Impressum und Datenschutz im Design des Shops (gleiche Schriften, Kopf, Fuß und Farben wie /3d-druck).
export default function RechtLayout({ children }: { children: React.ReactNode }) {
  return <div className={fontVariablen}>{children}</div>;
}
