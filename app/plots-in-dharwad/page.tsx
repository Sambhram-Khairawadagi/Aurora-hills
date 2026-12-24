import Link from "next/link";
import { BuyerGuide } from "@/components/BuyerGuide";
import { PlotQuote } from "@/components/PlotQuote";
import { pageMetadata } from "@/lib/seo";

const description =
  "The Aurora Hills offers residential villa plots at Sunset Viewpoint, Kelgeri, Dharwad, in North Karnataka. Land prices start at ₹42 lakh, subject to availability. Villa construction is separate.";
export const metadata = pageMetadata(
  "/plots-in-dharwad",
  "Plots for Sale in Dharwad | Prices, Sizes & Buying Guide",
  "Compare 30×40, 30×50 and 40×60 ft villa plots at The Aurora Hills in Dharwad. Check land prices, learn what to inspect and plan a visit to Sunset Viewpoint.",
);

export default function PlotsInDharwadPage() {
  return (
    <BuyerGuide
      section="overview"
      heading="Plots for sale in Dharwad"
      description={description}
      photo="/images/gallery/oct-panoramic-hillside-plots.webp"
      alt="Terraced plots on the hillside at Aurora Hills, Dharwad"
    >
      <section>
        <h2>Choose a plot size</h2>
        <p className="mt-4">
          Select a size for current availability, facing and a written price breakdown. The starting price
          applies to the project and varies by plot.
        </p>
        <ul className="mt-5">
          {[
            [30, 40],
            [30, 50],
            [40, 60],
          ].map(([width, depth]) => (
            <li key={depth} className="guide-size">
              <span>
                {width} × {depth} ft
              </span>
              <span>{(width * depth).toLocaleString("en-IN")} sq ft</span>
              <PlotQuote width={width} depth={depth} />
            </li>
          ))}
        </ul>
      </section>
      <section className="guide-checks">
        <h2>What to check on the hillside</h2>
        <div className="grid md:grid-cols-2 gap-7 mt-6">
          <div>
            <h3>Walk the boundaries</h3>
            <p>
              Stand at the road edge and look towards the back of the plot. Notice the slope, afternoon shade
              and vehicle access. Match the markers to the layout and ask which amenities are ready to use.
            </p>
          </div>
          <div>
            <h3>Compare the full cost</h3>
            <p>
              Ask for registration, development and maintenance charges in writing. Set aside a separate
              construction budget. Review the title, layout approval and payment terms with your adviser
              before booking.
            </p>
          </div>
        </div>
        <nav className="flex flex-wrap gap-x-6 mt-4" aria-label="Explore the site">
          <Link href="/#gallery">Site photos</Link>
          <Link href="/#development">Films</Link>
          <Link href="/#layout">Layout plan</Link>
        </nav>
      </section>
      <section>
        <h2>Planning a visit from out of town?</h2>
        <p className="mt-4 max-w-3xl">
          If you’re travelling from Bengaluru or elsewhere in North Karnataka, shortlist plots before you
          leave. <Link href="/aurora-hills-location" className="underline">Check driving times and pickup options</Link> from Hubballi or Dharwad. The team will call to confirm
          your time and meeting point.
        </p>
        <Link href="/#site-visit" className="guide-action">
          Request a site visit
        </Link>
      </section>
    </BuyerGuide>
  );
}
