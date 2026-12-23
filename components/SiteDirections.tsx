import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { SITE_DRIVES } from "@/lib/projectData";
import { projectMap } from "@/lib/seo";
import styles from "./SiteDirections.module.css";

export function DriveTimes() {
  return (
    <div className={styles.drives}>
      <ul aria-label="Estimated driving times to Aurora Hills">
        {SITE_DRIVES.map(({ name, origin, time }) => (
          <li key={name}>
            <a
              href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=15.4288385%2C74.9736749&travelmode=driving`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`From ${name}, about ${time} by car. Open route in Google Maps`}
            >
              <span>{name}</span>
              <strong>{time}</strong>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      <p>Estimated drive times vary with traffic and route.</p>
    </div>
  );
}

export function LandmarkMap() {
  return (
    <figure className={styles.map}>
      <a
        href={projectMap}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open The Aurora Hills at Sunset Viewpoint in Google Maps"
      >
        <picture>
          <source media="(max-width:760px)" srcSet="/images/aurora-landmarks-mobile.webp" />
          <Image
            src="/images/aurora-landmarks.webp"
            alt="Illustrated overview of nearby Dharwad landmarks"
            width={1448}
            height={1086}
            unoptimized
          />
        </picture>
        <span className={styles.university}>Karnatak University</span>
        <span className={styles.station}>Dharwad Station</span>
        <span className={styles.airport}>Hubballi Airport</span>
        <span className={styles.site}>
          The Aurora Hills
          <MapPin fill="#103a30" aria-hidden="true" />
        </span>
      </a>
      <figcaption>Illustrated map · Not to scale</figcaption>
    </figure>
  );
}
