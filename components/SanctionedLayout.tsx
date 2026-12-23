"use client";

import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";

export function SanctionedLayout({
  onOpenEnquiry,
  onOpenBrochure,
}: {
  onOpenEnquiry: (source: string, requirement: string) => void;
  onOpenBrochure: () => void;
}) {
  return (
    <section className="estate-band estate-wrap plot-spread" id="layout">
      <div id="buyer-information">
        <div id="why-aurora" />
        <p className="eyebrow">01 / The layout</p>
        <h2>Villa plot sizes</h2>
        <p>Choose a size to request pricing and availability.</p>
        <div className="dimensions">
          {[
            [30, 40],
            [30, 50],
            [40, 60],
          ].map(([w, d]) => (
            <button key={d} onClick={() => onOpenEnquiry("Plot size", "Villa plot " + w + "x" + d + " ft")}>
              <span>
                {w} × {d} <small>ft</small>
              </span>
              <span>{(w * d).toLocaleString("en-IN")} sq ft</span>
              <ArrowUpRight size={20} />
            </button>
          ))}
        </div>
        <button className="brochure-link" onClick={onOpenBrochure}>
          <Download size={17} /> Project brochure
        </button>
      </div>
      <figure className="layout-sheet">
        <Image
          src="/images/master-plan-2d.jpg"
          width={1206}
          height={1456}
          sizes="(max-width:760px) 92vw, 380px"
          alt="Numbered plot layout of The Aurora Hills"
        />
        <figcaption>
          <a className="brochure-link" href="/images/master-plan-2d.jpg" download="Aurora-Hills-Layout.jpg">
            <Download size={17} /> Download layout
          </a>
        </figcaption>
      </figure>
    </section>
  );
}
