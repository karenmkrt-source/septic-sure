import type { MetadataRoute } from "next";
import { seoDefaults } from "@/data/siteContent";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/order-confirmation", "/api/"],
      },
    ],
    sitemap: `${seoDefaults.siteUrl}/sitemap.xml`,
  };
}
