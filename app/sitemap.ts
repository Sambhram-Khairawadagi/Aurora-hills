import type { MetadataRoute } from "next";
import { guides, origin } from "@/lib/seo";

// Update on meaningful revisions, not on every build.
export default function sitemap(): MetadataRoute.Sitemap {
  const revised = "2026-12-24";
  return [
    { url: origin + "/", lastModified: revised },
    { url: origin + "/plots-in-dharwad", lastModified: revised },
    ...Object.values(guides).map(({ path }) => ({
      url: origin + path,
      lastModified: path === guides.location.path ? revised : "2026-12-23",
    })),
    { url: origin + "/privacy-policy", lastModified: "2026-12-23" },
    { url: origin + "/terms-and-conditions", lastModified: "2026-12-23" },
  ];
}
