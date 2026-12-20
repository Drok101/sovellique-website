import type { MetadataRoute } from "next";
import { absoluteUrl, contentRoutes, pageDateModified } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return contentRoutes().map((route) => {
    const lastModified = pageDateModified(route);
    return lastModified ? { url: absoluteUrl(route), lastModified } : { url: absoluteUrl(route) };
  });
}
