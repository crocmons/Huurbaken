import type { MetadataRoute } from "next";
import { SITE } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/nl/bedankt", "/en/thank-you"] }, sitemap: `${SITE}/sitemap.xml` };
}
