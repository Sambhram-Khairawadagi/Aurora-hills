import { projectMap } from "@/lib/seo";
import Image from "next/image";
import { Navigation } from "lucide-react";
import { CONNECTIVITY_CATEGORIES as stops } from "@/lib/projectData";

export function LocationConnectivity({ onVisit }: { onVisit: () => void }) {
  return (
    <section className="estate-band" id="location">
      <div className="estate-wrap estate-pair">
        <div>
          <p className="eyebrow">04 / Location</p>
          <h2>Visit Sunset Viewpoint</h2>
          <p>Kelgeri, Dharwad · Free pickup from Hubballi and Dharwad.</p>
          <dl className="distances">
            {[stops.education[0], stops.transit[1], stops.transit[3]].map((stop) => (
              <div key={stop.name}>
                <dt>{stop.name.split(" (")[0]}</dt>
                <dd>{stop.distance.replace("~", "")}</dd>
              </div>
            ))}
          </dl>
          <p className="fine">Approximate distances.</p>
          <div className="estate-links">
            <button className="estate-btn" onClick={onVisit}>
              Book a site visit
            </button>
            <a href={projectMap} rel="noopener noreferrer" target="_blank">
              <Navigation size={17} /> Google Maps
            </a>
          </div>
        </div>
        <figure className="estate-photo">
          <Image
            src="/images/satellite-map.jpg"
            alt="Satellite view of the project area in Dharwad"
            fill
            sizes="(max-width:760px) 95vw,550px"
            className="object-contain"
          />
          <figcaption>Area overview</figcaption>
        </figure>
      </div>
    </section>
  );
}
