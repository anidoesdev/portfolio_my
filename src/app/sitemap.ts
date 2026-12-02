import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/* Both pages. Add a line here whenever a new page is added. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/freelance`, changeFrequency: "monthly", priority: 0.9 },
  ];
}
