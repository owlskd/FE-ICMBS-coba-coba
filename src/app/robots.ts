import type { MetadataRoute } from "next";
import { buildSiteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/preview/"],
    },
    sitemap: buildSiteUrl("/sitemap.xml"),
    host: buildSiteUrl("/"),
  };
}
