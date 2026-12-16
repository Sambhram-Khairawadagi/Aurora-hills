import Link from "next/link";
import { BuyerGuide } from "@/components/BuyerGuide";
import { guides, pageMetadata } from "@/lib/seo";

const description = "Compare 30×40, 30×50 and 40×60 ft villa plots at Aurora Hills in Dharwad. The three sizes offer 1,200, 1,500 and 2,400 square feet of land.";
export const metadata = pageMetadata(guides.sizes.path, "30×40 vs 30×50 vs 40×60 Plots in Dharwad | Aurora Hills", description);

const options = [
  { w: 30, d: 40, note: "Start with the position of the driveway, parking and stairs. Sketch these first to see how much space remains for your preferred rooms." },
  { w: 30, d: 50, note: "An extra 10 ft along the longer side adds 300 sq ft, or 25% more land than a 30×40. Check whether the additional depth suits a courtyard or rear garden." },
  { w: 40, d: 60, note: "Twice the area of a 30×40. Compare options for a wider home, outdoor seating or additional parking with the cost of buying and maintaining more land." },
];

export default function Sizes() {
  return (
    <BuyerGuide section="sizes" heading="Which plot size fits your plans?" description={description}
      photo="/images/gallery/oct-avenue-plantations-utilities.webp" alt="Road and planting alongside the plots at Aurora Hills" action="Check available plot sizes">
      <section>
        <h2 className="font-serif text-3xl">Three plots drawn to the same scale</h2>
        <div className="grid md:grid-cols-3 gap-5 mt-6">
          {options.map(({w,d,note}) => (
            <article className="bg-white rounded-2xl border border-emerald-900/15 p-6" key={d}>
              <div aria-hidden="true" className="flex items-end justify-center h-40 border-b border-emerald-900/30">
                <div className="bg-emerald-100 border-2 border-emerald-700 rounded-t-md" style={{width:w*2.5,height:d*2.5}} />
              </div>
              <h3 className="text-2xl mt-5 font-serif">{w} × {d} ft</h3>
              <p className="text-emerald-800 font-semibold mt-1">{(w*d).toLocaleString("en-IN")} sq ft</p>
              <p className="mt-3 leading-relaxed text-slate-700">{note}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="max-w-3xl">
        <h2 className="text-3xl font-serif">How much can you build?</h2>
        <p className="mt-4 leading-relaxed">Plot area measures the land. Ask an architect to check the site dimensions, road-facing edge, setbacks and applicable permissions before estimating floor area. Confirm the boundary markers and slope on site.</p>
        <Link className="mt-4 inline-block underline font-semibold" href="/#layout">See the township layout</Link>
      </section>
    </BuyerGuide>
  );
}
