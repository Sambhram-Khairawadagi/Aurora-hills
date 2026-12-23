import { Navigation } from "lucide-react";
import { BuyerGuide } from "@/components/BuyerGuide";
import { DriveTimes, LandmarkMap } from "@/components/SiteDirections";
import { guides, pageMetadata, projectMap } from "@/lib/seo";

const description = "Aurora Hills is at Sunset Viewpoint, Kelgeri, Dharwad, Karnataka, near Karnatak University. Get directions and plan a guided visit from Hubli or Dharwad.";
export const metadata = pageMetadata(guides.location.path, "Aurora Hills Location | Kelgeri, Dharwad Map & Site Visits", description);

export default function Location() {
  return (
    <BuyerGuide section="location" heading="Find Aurora Hills in Dharwad" description={description}
      photo="/images/gallery/oct-hilltop-approach-boulevard.webp" alt="Approach boulevard at Aurora Hills in Dharwad" action="Request a site visit callback">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <section>
          <h2 className="text-3xl font-serif">Directions to Sunset Viewpoint</h2>
          <p className="mt-4 leading-relaxed">Choose a landmark for driving directions, or open the project pin to plan your own route.</p>
          <a className="inline-flex items-center gap-2 mt-5 bg-emerald-900 text-white font-semibold px-5 py-3 rounded-xl" href={projectMap} target="_blank" rel="noopener noreferrer">
            <Navigation size={18} aria-hidden="true" /> Open Google Maps
          </a>
          <DriveTimes />
        </section>
        <LandmarkMap />
      </div>
      <section className="max-w-3xl">
        <h2 className="text-3xl font-serif">Can I arrange pickup from Hubli?</h2>
        <p className="mt-4 leading-relaxed">Yes. Complimentary local pickup in Hubli and Dharwad is subject to confirmation. Request a callback and agree on a pickup point, date and time before travelling. A callback request alone does not reserve a visit.</p>
        <p className="mt-3 leading-relaxed">Bring your shortlisted plot numbers and ask to walk the boundaries. Compare access roads, ground levels and facilities you can see with the planned layout.</p>
      </section>
    </BuyerGuide>
  );
}
