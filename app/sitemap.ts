import type { MetadataRoute } from "next";
import { guides, origin } from "@/lib/seo";

// Update on meaningful revisions, not on every build.
export default function sitemap(): MetadataRoute.Sitemap {
  const revised = "2026-12-16";
  return [
    { url: origin + "/", lastModified: "2026-12-23" },
    { url: origin + "/plots-in-dharwad", lastModified: revised },
    ...Object.values(guides).map(({ path }) => ({
      url: origin + path,
      lastModified: path === guides.sizes.path || path === guides.location.path ? "2026-12-23" : revised,
    })),
    { url: origin + "/privacy-policy", lastModified: revised },
    { url: origin + "/terms-and-conditions", lastModified: revised },
  ];
}
