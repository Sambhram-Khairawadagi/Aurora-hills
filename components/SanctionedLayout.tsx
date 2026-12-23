"use client";

import Image from "next/image";
import { ArrowUpRight, Download, Maximize2 } from "lucide-react";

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
        <a
          className="layout-print"
          href="/images/aurora-layout-hd.jpg"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open the high-resolution layout in a new tab to zoom in on plot numbers"
        >
          <picture>
            <source media="(max-width:760px)" srcSet="/images/aurora-layout-mobile.webp" />
            <Image
              src="/images/aurora-layout.webp"
              width={1344}
              height={1728}
              unoptimized
              alt="Illustrated layout of The Aurora Hills with numbered plots, roads and green spaces"
            />
          </picture>
          <span>
            <Maximize2 size={16} /> View HD layout
          </span>
        </a>
        <figcaption>
          <span>Illustrated plan</span>
          <a className="brochure-link" href="/images/master-plan-2d.jpg" download="Aurora-Hills-Layout.jpg">
            <Download size={16} /> Download original
          </a>
        </figcaption>
      </figure>
    </section>
  );
}
