import type { MetadataRoute } from "next";
import { absoluteUrl, contentRoutes } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return contentRoutes().map((route) => ({
    url: absoluteUrl(route),
  }));
}
