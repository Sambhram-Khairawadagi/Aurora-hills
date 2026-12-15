import { Trees, Dumbbell, Users, UtilityPole } from "lucide-react";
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
      <div className="estate-wrap estate-pair">
        <div>
          <p className="eyebrow">Life at Aurora Hills</p>
          <h2>20+ planned amenities</h2>
          <p>
            See the developed roads, paved footpaths, power feeder pillars and water reservoir in person. Ask
            which planned facilities are ready and when the others will open.
          </p>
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
    </section>
  );
}
