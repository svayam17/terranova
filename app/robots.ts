import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// One open rule for every crawler, search and AI alike.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${site.url}/sitemap.xml`
  };
}
