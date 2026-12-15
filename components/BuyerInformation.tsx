import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const sizes = [
  [30, 40],
  [30, 50],
  [40, 60],
];

export function BuyerInformation({
  onOpenEnquiry,
}: {
  onOpenEnquiry: (source: string, requirement: string) => void;
}) {
  return (
    <>
      <section className="estate-band why-hills" id="why-aurora">
        <div className="estate-wrap estate-pair">
          <div className="estate-photo">
            <Image
              src="/images/gallery/oct-panoramic-terraced-layout-vista.webp"
              fill
              sizes="(max-width: 760px) 95vw, 540px"
              alt="Terraced residential plots and roads in Dharwad"
            />
          </div>
          <div>
            <p className="eyebrow">Why Aurora Hills</p>
            <h2>A hillside plot for your future home</h2>
            <p>
              Walk the avenues at Sunset Viewpoint. Compare the slope, road access and outlook of each plot
              before choosing where to build.
            </p>
            <details>
              <summary>Planning a home</summary>
              <p>
                Bring your floor plan to the site visit. Check the frontage, setbacks and permitted
                construction with the team and your architect.
              </p>
            </details>
            <details>
              <summary>Buying for long-term ownership</summary>
              <p>
                Compare the price per square foot, registration costs, ongoing maintenance and payment
                schedule. Ask for an itemised quote and review the title documents before booking.
              </p>
            </details>
          </div>
        </div>
      </section>
      <section className="estate-band" id="buyer-information">
        <div className="estate-wrap">
          <p className="eyebrow">Plot sizes</p>
          <h2>Compare your options</h2>
          <p>Plots start at ₹42 lakh. Prices vary by size, facing and availability.</p>
          <div className="plot-grid">
            {sizes.map(([w, d]) => {
              const size = w + " × " + d + " ft";
              return (
                <button
                  key={size}
                  aria-label={"Get prices for " + size}
                  onClick={() => onOpenEnquiry("Plot size", "Villa plot " + w + "x" + d + " ft")}
                >
                  <svg width="68" height="80" viewBox="0 0 68 80" aria-hidden="true">
                    <rect
                      x={(68 - w) / 2}
                      y={66 - d}
                      width={w}
                      height={d}
                      stroke="currentColor"
                      fill="#dfe7dc"
                    />
                    <rect
                      x={(68 - w) / 2 + 4}
                      y={70 - d}
                      width={w - 8}
                      height={d - 8}
                      stroke="currentColor"
                      strokeDasharray="2 3"
                      fill="none"
                    />
                    <path d="M4 70H64M4 76H64" stroke="#b89a62" />
                  </svg>
                  <span>
                    <strong>{size}</strong>
                    {(w * d).toLocaleString("en-IN")} sq ft
                  </span>
                  <span className="plot-link">
                    Get prices <ArrowUpRight size={17} />
                  </span>
                </button>
              );
            })}
          </div>
          <p className="fine">
            Request available plot numbers and a written quotation covering registration, taxes, development
            fees and maintenance. Construction costs are separate.
          </p>
        </div>
      </section>
    </>
  );
}
