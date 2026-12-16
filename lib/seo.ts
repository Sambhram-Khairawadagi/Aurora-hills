import type { Metadata } from "next";

export const origin = "https://www.theaurorahills.com";
export const projectMap = "https://maps.app.goo.gl/3EnF93gjmTueXy667";

export const guides = {
  prices: { path: "/plot-prices-in-dharwad", label: "Plot prices and costs" },
  sizes: { path: "/plot-sizes-in-dharwad", label: "Compare plot sizes" },
  location: { path: "/aurora-hills-location", label: "Location and directions" },
} as const;

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = origin + path;
  const images = ["/images/gallery/oct-main-boulevard-water-tank.webp"];
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", siteName: "The Aurora Hills", locale: "en_IN", images },
    twitter: { card: "summary_large_image", title, description, images }
  };
}

export function guideSchema(path: string, name: string, description: string) {
  const url = origin + path;
  const parent = origin + "/plots-in-dharwad";
  const trail = [{name: "Home", item: origin + "/"}];
  if (url !== parent) trail.push({name: "Dharwad buying guide", item: parent});
  trail.push({name, item: url});
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage", "@id": url + "#page", url, name, description,
        inLanguage: "en-IN", isPartOf: {"@id": origin + "/#website"},
        about: {"@id": origin + "/#place"}, breadcrumb: {"@id": url + "#breadcrumb"}
      },
      {
        "@type": "BreadcrumbList", "@id": url + "#breadcrumb",
        itemListElement: trail.map((entry, i) => ({"@type":"ListItem", position:i+1, ...entry}))
      }
    ]
  };
}
