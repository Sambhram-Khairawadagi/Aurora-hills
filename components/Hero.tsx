import Image from "next/image";
import { Box, MapPin, CalendarDays } from "lucide-react";
import { HeroLeadCard } from "./HeroLeadCard";

export function Hero({ onVisit }: { onVisit: () => void }) {
  return (
    <section id="hero">
      <div className="vista">
        <picture>
          <source media="(max-width: 760px)" srcSet="/images/aurora-avenue-mobile.webp" />
          <Image
            src="/images/aurora-avenue-dusk.webp"
            alt="Sunset illustration based on the main avenue at Aurora Hills"
            fill
            loading="eager"
            fetchPriority="high"
            unoptimized
            className="object-cover"
          />
        </picture>
        <div className="estate-wrap vista-content">
          <a href="#location" className="vista-location">
            <MapPin size={16} /> Sunset Viewpoint, Dharwad
          </a>
          <h1>
            <span className="sr-only">The Aurora Hills · Villa plots in Dharwad. </span>A hillside to{" "}
            <em>call home.</em>
          </h1>
          <p>
            Premium villa plots from <strong>₹42 lakh</strong> <span>Land only</span>
          </p>
          <div className="vista-links">
            <a href="/explore-3d">
              <Box size={18} /> Explore in 3D
            </a>
            <button onClick={onVisit} aria-haspopup="dialog">
              <span>
                <CalendarDays size={17} />
              </span>{" "}
              Plan a visit
            </button>
          </div>
        </div>
        <small>Artist’s impression</small>
      </div>
      <HeroLeadCard sourceTag="Hero Instant Card" />
    </section>
  );
}
