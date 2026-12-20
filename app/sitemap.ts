import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/info";

const LAST_MODIFIED = "2026-12-19";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/creditos`, lastModified: LAST_MODIFIED, changeFrequency: "yearly", priority: 0.2 },
  ];
}
