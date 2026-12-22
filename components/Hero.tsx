import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { HeroLeadCard } from "./HeroLeadCard";

export function Hero({ onOpenSiteVisit }: { onOpenSiteVisit: () => void }) {
  return (
    <section id="hero" className="estate-hero">
      <div className="hero-scene">
        <Image
          src="/images/aurora-hills-real-site-hero.webp"
          alt="Illustrated view of a landscaped avenue and hillside plots at sunset"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="estate-wrap hero-inner">
        <div className="hero-copy">
          <div className="eyebrow">Sai Smruti Developers presents</div>
          <h1>
            The Aurora Hills<span>Premium villa plots in Dharwad</span>
          </h1>
          <p className="flex gap-2 items-center">
            <MapPin size={18} /> Sunset Viewpoint, Dharwad
          </p>
          <p className="hero-price">
            From <strong>₹42 lakh</strong>
          </p>
          <p className="hero-note">Land only. Construction costs extra.</p>
          <div className="hero-links">
            <button onClick={onOpenSiteVisit}>
              Book a private site visit <ArrowRight size={17} />
            </button>
            <a href="#gallery">
              <Image src="/images/gallery/oct-panoramic-terraced-layout-vista.webp" width={40} height={28}
                className="h-7 w-10 rounded-md object-cover ring-1 ring-white/50" alt="" /> Site photos
            </a>
          </div>
        </div>
        <HeroLeadCard sourceTag="Hero Instant Card" />
      </div>
      <small className="hero-caption">Artist’s impression</small>
    </section>
  );
}
