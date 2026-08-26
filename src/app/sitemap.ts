import type { MetadataRoute } from "next";
import { seoDefaults } from "@/data/siteContent";

const routes = [
  "",
  "/product",
  "/cart",
  "/checkout",
  "/privacy-policy",
  "/terms-and-conditions",
  "/shipping-policy",
  "/cancellation-and-refund-policy",
  "/disclaimer",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${seoDefaults.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.6,
  }));
}
