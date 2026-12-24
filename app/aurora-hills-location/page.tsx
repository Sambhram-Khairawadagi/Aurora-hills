import { Navigation } from "lucide-react";
import { BuyerGuide } from "@/components/BuyerGuide";
import { DriveTimes, LandmarkMap } from "@/components/SiteDirections";
import { guides, pageMetadata, projectMap } from "@/lib/seo";

const description = "The Aurora Hills is at Sunset Viewpoint in Kelgeri, Dharwad, Karnataka. Plan a drive from Karnatak University, Dharwad Railway Station or Hubballi Airport.";
export const metadata = pageMetadata(guides.location.path, "Aurora Hills Location | Kelgeri, Dharwad Map & Site Visits", description);

export default function Location() {
  return (
    <BuyerGuide section="location" heading="Find Aurora Hills in Dharwad" description={description}
      photo="/images/gallery/oct-hilltop-approach-boulevard.webp" alt="Approach boulevard at Aurora Hills in Dharwad" action="Request a site visit">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <section>
          <h2 className="text-3xl font-serif">Directions to Sunset Viewpoint</h2>
          <p className="mt-4 leading-relaxed">Driving from Hubli (Hubballi)? Use the Sunset Viewpoint pin in Dharwad as your destination. Choose a landmark below for a route from that starting point.</p>
          <a className="inline-flex items-center gap-2 mt-5 bg-emerald-900 text-white font-semibold px-5 py-3 rounded-xl" href={projectMap} target="_blank" rel="noopener noreferrer">
            <Navigation size={18} aria-hidden="true" /> Open Google Maps
          </a>
          <DriveTimes />
        </section>
        <LandmarkMap />
      </div>
      <section className="max-w-3xl">
        <h2 className="text-3xl font-serif">Can I arrange pickup from Hubli?</h2>
        <p className="mt-4 leading-relaxed">Yes. Free pickup in Hubballi and Dharwad is available by arrangement. Wait for the team to confirm your pickup point and time before travelling.</p>
        <p className="mt-3 leading-relaxed">Before leaving, <a href="/#layout" className="underline">open the illustrated layout</a> and shortlist plot numbers. On site, ask the team to show the boundary markers, road access and slope for each one.</p>
      </section>
    </BuyerGuide>
  );
}
