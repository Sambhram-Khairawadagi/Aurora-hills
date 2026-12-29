import { ArrowUpRight, Trees, Dumbbell, Users, UtilityPole } from "lucide-react";
import Image from "next/image";
import { AMENITIES_DATA } from "@/lib/projectData";

const groups = [
  { name: "Wellness & nature", icon: Trees, categories: ["Wellness"] },
  { name: "Sports & recreation", icon: Dumbbell, categories: ["Sports"] },
  { name: "Family & community", icon: Users, categories: ["Family", "Community", "Leisure", "Convenience"] },
  { name: "Infrastructure & security", icon: UtilityPole, categories: ["Security & Infrastructure"] },
];

export function Amenities() {
  return (
    <section id="amenities" className="estate-band why-hills">
      <div className="estate-wrap">
        <figure className="park-concept">
          <picture>
            <source media="(max-width:760px)" srcSet="/images/aurora-walking-park-mobile.webp" />
            <Image
              src="/images/aurora-walking-park.webp"
              width={1620}
              height={772}
              unoptimized
              alt="Concept of a couple on a landscaped hillside walking path at sunset"
            />
          </picture>
          <figcaption>Planned walking park · Artist’s impression</figcaption>
        </figure>
        <div className="estate-pair">
          <div>
            <p className="eyebrow">03 / Township</p>
            <h2>Life beyond the plot</h2>
            <p>Picture a morning walk through the park or an evening on the tennis court.</p>
            <p className="mt-3">Explore 20+ planned amenities. Ask what’s ready when you visit.</p>
            <div className="tour-action">
              <a href="/explore-3d?view=clubhouse">See the proposed clubhouse in 3D <ArrowUpRight size={18} /></a>
            </div>
          </div>
          <div>
            {groups.map(({ name, icon: Icon, categories }) => (
              <details key={name}>
                <summary>
                  <Icon size={22} />
                  {name}
                </summary>
                <ul className="pl-9 pb-4 list-disc">
                  {AMENITIES_DATA.filter((item) => categories.includes(item.category)).map((item) => (
                    <li key={item.id}>{item.name}</li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
