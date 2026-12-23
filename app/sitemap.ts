import type { MetadataRoute } from "next";
import { guides, origin } from "@/lib/seo";

// Update on meaningful revisions, not on every build.
export default function sitemap(): MetadataRoute.Sitemap {
  const revised = "2026-12-23";
  return [
    { url: origin + "/", lastModified: revised },
    { url: origin + "/plots-in-dharwad", lastModified: revised },
    ...Object.values(guides).map(({ path }) => ({
      url: origin + path,
      lastModified: revised,
    })),
    { url: origin + "/privacy-policy", lastModified: revised },
    { url: origin + "/terms-and-conditions", lastModified: revised },
  ];
}
