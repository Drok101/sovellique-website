import type { Metadata } from "next";
import { SitePage, pageMetadata } from "@/lib/site-page";

export const dynamic = "force-static";

export function generateMetadata(): Metadata {
  return pageMetadata("resources/makeup-usage-tracker/index.html");
}

export default function Page() {
  return <SitePage file={"resources/makeup-usage-tracker/index.html"} />;
}
