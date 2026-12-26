import type { MetadataRoute } from "next";
import { site } from "./content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // Update the date when the page content changes.
  return [{ url: `${site.url}/`, lastModified: "2026-12-25" }];
}
