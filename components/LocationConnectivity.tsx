import { projectMap } from "@/lib/seo";
import { DriveTimes, LandmarkMap } from "./SiteDirections";
import { Navigation } from "lucide-react";

export function LocationConnectivity({ onVisit }: { onVisit: () => void }) {
  return (
    <section className="estate-band" id="location">
      <div className="estate-wrap estate-pair">
        <div>
          <p className="eyebrow">04 / Location</p>
          <h2>Walk the site with us</h2>
          <p>Compare plots on the hillside, see the roads and review a written quote with an advisor.</p>
          <p>
            <a className="underline underline-offset-4" href="/aurora-hills-location">Directions to Kelgeri, Dharwad</a>
            {" · "}Free pickup by arrangement from Hubballi and Dharwad.
          </p>
          <DriveTimes />
          <div className="estate-links">
            <button className="estate-btn" onClick={onVisit}>
              Request a visit
            </button>
            <a href={projectMap} rel="noopener noreferrer" target="_blank">
              <Navigation size={17} /> Google Maps
            </a>
          </div>
        </div>
        <LandmarkMap />
      </div>
    </section>
  );
}
