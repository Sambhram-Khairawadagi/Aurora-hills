import { projectMap } from "@/lib/seo";
import Image from "next/image";
import { Navigation, QrCode } from "lucide-react";
import { CONNECTIVITY_CATEGORIES as stops } from "@/lib/projectData";

export function LocationConnectivity({ onOpenQR }: { onOpenQR: () => void }) {
  return (
    <section className="estate-band" id="location">
      <div className="estate-wrap estate-pair">
        <div>
          <p className="eyebrow">Location &amp; connectivity</p>
          <h2>Sunset Viewpoint, Dharwad</h2>
          <p>Near Karnatak University, with free site visit pickup from Dharwad and Hubballi (Hubli).</p>
          <dl className="distances">
            {[stops.education[0], stops.transit[1], stops.transit[3]].map((stop) => (
              <div key={stop.name}>
                <dt>{stop.name.split(" (")[0]}</dt>
                <dd>{stop.distance.replace("~", "")}</dd>
              </div>
            ))}
          </dl>
          <p className="fine">Distances are approximate. Check the route before travelling.</p>
          <div className="estate-links">
            <a
              className="estate-btn"
              href={projectMap}
              rel="noopener noreferrer"
              target="_blank"
            >
              <Navigation size={17} /> Google Maps
            </a>
            <button onClick={onOpenQR}>
              <QrCode size={17} /> Location QR
            </button>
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
