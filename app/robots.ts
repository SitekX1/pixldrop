import type { MetadataRoute } from "next";
import { SHOP_SICHTBAR } from "@/lib/shop/config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", ...(SHOP_SICHTBAR ? {} : { disallow: ["/3d-druck"] }) },
    sitemap: "https://pixldrop.de/sitemap.xml",
  };
}
