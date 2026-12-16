import { BuyerGuide } from "@/components/BuyerGuide";
import { guides, pageMetadata } from "@/lib/seo";

const description = "Villa plots at Aurora Hills in Dharwad start at ₹42 lakh, subject to availability. This covers the plot only. Villa construction is separate.";
export const metadata = pageMetadata(guides.prices.path, "Aurora Hills Plot Prices in Dharwad | From ₹42 Lakh", description);

const items = [
  ["Plot price", "Ask for the plot number, dimensions, area and facing. Confirm whether the quoted price includes any corner or road-facing premium."],
  ["One-time charges", "Ask for a separate line for registration, stamp duty, documentation and applicable development or utility charges. Mark each as included or extra."],
  ["Payment dates", "Check the amount due at booking and each later instalment. Confirm which payments count towards the plot price before adding them together."],
  ["Ongoing costs", "Ask when maintenance begins, how often it is billed and whether a deposit is required. Keep your construction budget separate."],
];

export default function Prices() {
  return (
    <BuyerGuide section="prices" heading="What does ₹42 lakh include?" description={description}
      photo="/images/gallery/oct-demarcated-plot-marker-184.webp" alt="Individual plot marker on the Aurora Hills site in Dharwad" action="Request current plot prices">
      <section>
        <h2 className="text-3xl font-serif">How to read a plot quotation</h2>
        <p className="mt-4 max-w-3xl leading-relaxed">The starting price applies to the project. Ask which 30×40, 30×50 or 40×60 ft plots are available at your budget and request a dated quotation for each one.</p>
        <ol className="mt-7 grid gap-4 sm:grid-cols-2">
          {items.map(([title, detail], i) => (
            <li key={title} className="rounded-2xl bg-white border border-emerald-900/15 p-6">
              <h3 className="text-xl font-semibold"><span className="mr-3 text-emerald-700">0{i+1}</span>{title}</h3>
              <p className="mt-3 leading-relaxed text-slate-700">{detail}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="rounded-2xl bg-emerald-50 p-6">
        <h2 className="text-2xl font-serif">Compare two plots on the same basis</h2>
        <p className="mt-3 leading-relaxed">Divide the quoted plot price by the plot area in square feet. For a 30×50 ft plot, divide by 1,500. For a 40×60 ft plot, divide by 2,400. Use the same inclusions for both quotes.</p>
        <p className="mt-3 leading-relaxed">Then compare the total amount payable, including extras. A lower price per square foot can still mean a higher total purchase cost.</p>
      </section>
    </BuyerGuide>
  );
}
